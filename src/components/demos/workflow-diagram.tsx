"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";

type StepState = "idle" | "active" | "done" | "timeout" | "crashed";
type Rail = "requeue" | "dlq" | "cron" | "port";
type Frame = { steps: StepState[]; rails: Rail[]; log?: string };
type Run = "happy" | "timeout" | "crash";

const STEP_ROLES = [
  "Intake & idempotency key",
  "Lock account version",
  "External carrier sync",
  "Parallel number porting",
  "Billing handoff",
  "Service teardown",
  "Verify & close job",
] as const;

const RAILS: { id: Rail; label: string }[] = [
  { id: "requeue", label: "SQS delayed requeue + visibility heartbeat" },
  { id: "port", label: "Number porting · HMAC-signed, parallel" },
  { id: "cron", label: "Kubernetes CronJob stale-job recovery" },
  { id: "dlq", label: "Dead-letter queue for poison messages" },
];

const N = 7;
const fill = (done: number, rest: StepState = "idle"): StepState[] =>
  Array.from({ length: N }, (_, i) => (i < done ? "done" : rest));

function script(run: Run, faultIndex: number): Frame[] {
  const at = Math.max(1, Math.min(N - 2, faultIndex));
  const label = "S" + (at + 1);
  const frames: Frame[] = [{ steps: fill(0), rails: [], log: "Job created · v0 · idempotency key stored" }];
  const advance = (from: number, to: number) => {
    for (let i = from; i < to; i++) {
      const active = fill(i);
      active[i] = "active";
      const rails: Rail[] = i >= 2 && i <= 4 ? ["port"] : [];
      frames.push({ steps: active, rails });
      frames.push({ steps: fill(i + 1), rails, log: "S" + (i + 1) + " done · version v" + (i + 1) });
    }
  };
  if (run === "happy") {
    advance(0, N);
    frames.push({ steps: fill(N), rails: [], log: "Complete · v7 · every step ran once · SQS deleted after success" });
  } else if (run === "timeout") {
    advance(0, at);
    const hung = fill(at);
    hung[at] = "active";
    frames.push({ steps: hung, rails: at >= 2 && at <= 4 ? ["port"] : [] });
    const t = fill(at);
    t[at] = "timeout";
    frames.push({ steps: t, rails: ["requeue"], log: `${label} hits watchdog timeout · SQS keeps message (not deleted)` });
    frames.push({ steps: t, rails: ["requeue"], log: "Requeued on AWS SQS with a delay — worker thread freed" });
    frames.push({ steps: hung, rails: ["requeue"], log: `Redelivered · ${label} checks its persisted status first` });
    frames.push({ steps: fill(at + 1), rails: [], log: `${label} done once · v${at + 1} · S1–S${at} skipped (no duplicates)` });
    advance(at + 1, N);
    frames.push({ steps: fill(N), rails: [], log: `Complete · v7 · recovered cleanly from ${label} timeout` });
  } else {
    advance(0, at);
    const c = fill(at);
    c[at] = "crashed";
    frames.push({ steps: c, rails: [], log: `Pod lost during ${label} · job persisted at v${at}` });
    frames.push({ steps: c, rails: ["cron"], log: "Kubernetes CronJob spots stale job · optimistic lock re-read" });
    const r = fill(at);
    r[at] = "active";
    frames.push({ steps: r, rails: ["cron"], log: `Resumed directly at ${label} on a healthy pod` });
    frames.push({ steps: fill(at + 1), rails: [], log: `${label} done · v${at + 1} · earlier steps untouched` });
    advance(at + 1, N);
    frames.push({ steps: fill(N), rails: [], log: `Complete · v7 · zero manual intervention after ${label} crash` });
  }
  return frames;
}

function settle(frames: Frame[]) {
  return {
    steps: frames[frames.length - 1].steps,
    rails: frames[frames.length - 1].rails,
    log: frames.flatMap((f) => (f.log ? [f.log] : [])),
  };
}

const INITIAL = settle(script("happy", 2));

/** Simplified 7-step cancellation state machine: click any step S2–S6 to inject a timeout or pod crash. */
export function WorkflowDiagram({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [state, setState] = useState(INITIAL);
  const [running, setRunning] = useState<Run | null>(null);
  const [lastRun, setLastRun] = useState<Run>("happy");
  const [targetStep, setTargetStep] = useState(2); // 0-indexed (default S3)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function play(run: Run, stepIdx = targetStep) {
    clearTimeout(timer.current);
    const frames = script(run, stepIdx);
    setLastRun(run);
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      setState(settle(frames));
      setRunning(null);
      return;
    }
    setRunning(run);
    let i = 0;
    const log: string[] = [];
    const step = () => {
      const f = frames[i];
      if (f.log) log.push(f.log);
      setState({ steps: f.steps, rails: f.rails, log: [...log] });
      i += 1;
      if (i < frames.length) timer.current = setTimeout(step, f.log ? 250 : 185);
      else setRunning(null);
    };
    step();
  }

  const version = state.steps.filter((s) => s === "done").length;
  const reached = state.steps.reduce((last, st, i) => (st === "idle" ? last : i), -1);
  const progress = Math.max(0, version - 1) / (N - 1);
  const faultAt = Math.max(1, Math.min(N - 2, targetStep));
  const arc = state.rails.includes("requeue")
    ? { at: faultAt, label: "SQS delayed requeue" }
    : state.rails.includes("cron")
      ? { at: faultAt, label: "CronJob resume" }
      : null;
  const visibleLog = variant === "full" ? state.log : state.log.slice(-4);
  const stepNum = faultAt + 1;
  const buttons: { run: Run; label: string }[] = [
    { run: "happy", label: "Happy path" },
    { run: "timeout", label: `Timeout at S${stepNum}` },
    { run: "crash", label: `Crash pod at S${stepNum}` },
  ];

  return (
    <div className="demo wf-demo" data-ui="cancellation-state-machine">
      <div className="demo-head">
        <span className="demo-kicker">Cancellation state machine</span>
        <span className="demo-badge mono">job v{version} · optimistic lock</span>
      </div>
      <p className="demo-prompt">
        Click any step <strong>S2–S6</strong> to choose where to break the job — completed steps never repeat.
        <span className="wf-selected-role mono">
          {" "}Selected: S{stepNum} ({STEP_ROLES[faultAt]})
        </span>
      </p>
      <div className="wf-rail-wrap" style={{ "--prog": progress } as CSSProperties}>
        {arc ? (
          <span className="wf-arc" style={{ "--at": arc.at } as CSSProperties} aria-hidden="true">
            <span className="wf-arc-label mono">{arc.label}</span>
            <svg viewBox="0 0 44 26">
              <path className="wf-arc-loop" d="M34 26 C 34 2, 10 2, 10 24" />
              <path className="wf-arc-head" d="M6 19 L10 25 L14 19" />
            </svg>
          </span>
        ) : null}
        <ol className="wf-steps" aria-label="Seven idempotent steps">
          {state.steps.map((st, i) => {
            const selectable = i >= 1 && i <= N - 2;
            const isTarget = selectable && i === faultAt;
            return (
              <li
                key={i}
                className="wf-step"
                data-state={st}
                data-target={isTarget ? "true" : undefined}
              >
                {selectable ? (
                  <button
                    type="button"
                    className="wf-step-btn"
                    aria-pressed={isTarget}
                    aria-label={`Select step S${i + 1} (${STEP_ROLES[i]}) as failure target`}
                    disabled={running !== null}
                    onClick={() => setTargetStep(i)}
                  >
                    <span className="wf-n mono">S{i + 1}</span>
                    <span className="wf-v mono">
                      {st === "done"
                        ? "v" + (i + 1)
                        : st === "timeout"
                          ? "t/o"
                          : st === "crashed"
                            ? "lost"
                            : st === "active"
                              ? "…"
                              : "—"}
                    </span>
                  </button>
                ) : (
                  <div className="wf-step-static">
                    <span className="wf-n mono">S{i + 1}</span>
                    <span className="wf-v mono">
                      {st === "done" ? "v" + (i + 1) : st === "active" ? "…" : "—"}
                    </span>
                  </div>
                )}
                <span className="sr-only">{st}</span>
              </li>
            );
          })}
        </ol>
        <div className="wf-trace" aria-hidden="true">
          <span className="wf-trace-fill" />
          {state.steps.map((st, i) => (
            <span
              key={i}
              className="wf-tick"
              data-state={st}
              data-head={i === reached && st !== "done" ? "true" : undefined}
              style={{ "--x": i } as CSSProperties}
            />
          ))}
        </div>
      </div>
      <div className="wf-rails">
        {RAILS.map((r) => (
          <span key={r.id} className="wf-rail" data-on={state.rails.includes(r.id)}>
            {r.label}
          </span>
        ))}
      </div>
      <div className="demo-controls">
        {buttons.map((b) => (
          <button
            key={b.run}
            type="button"
            className="chip-btn"
            aria-pressed={lastRun === b.run}
            disabled={running !== null}
            onClick={() => play(b.run)}
          >
            {b.label}
          </button>
        ))}
        <button
          type="button"
          className="chip-btn chip-btn--quiet"
          disabled={running !== null}
          onClick={() => play(lastRun)}
        >
          <RotateCcw size={14} aria-hidden="true" />
          Replay
        </button>
      </div>
      <ol className="wf-log mono" aria-label="Run log">
        {visibleLog.map((line, i) => (
          <li key={i + line}>{line}</li>
        ))}
      </ol>
      <p className="sr-only" role="status">
        {running ? "Running" : "Finished: " + (state.log[state.log.length - 1] || "")}
      </p>
      <p className="demo-note">
        Simplified illustration of a confidential Vonage production workflow; internal step names are omitted.
      </p>
    </div>
  );
}
