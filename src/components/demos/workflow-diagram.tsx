"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";

type StepState = "idle" | "active" | "done" | "timeout" | "crashed";
type Rail = "requeue" | "dlq" | "cron" | "port";
type Frame = { steps: StepState[]; rails: Rail[]; log?: string };
type Run = "happy" | "timeout" | "crash";

const RAILS: { id: Rail; label: string }[] = [
  { id: "requeue", label: "SQS delayed requeue + visibility heartbeat" },
  { id: "port", label: "Number porting · HMAC-signed, parallel" },
  { id: "cron", label: "Kubernetes CronJob stale-job recovery" },
  { id: "dlq", label: "Dead-letter queue for poison messages" },
];

const N = 7;
const fill = (done: number, rest: StepState = "idle"): StepState[] =>
  Array.from({ length: N }, (_, i) => (i < done ? "done" : rest));

function script(run: Run): Frame[] {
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
    frames.push({ steps: fill(N), rails: [], log: "Complete · v7 · every step ran exactly once" });
  } else if (run === "timeout") {
    advance(0, 2);
    const hung = fill(2);
    hung[2] = "active";
    frames.push({ steps: hung, rails: ["port"] });
    const t = fill(2);
    t[2] = "timeout";
    frames.push({ steps: t, rails: ["requeue"], log: "S3 hits watchdog timeout · heartbeat stops" });
    frames.push({ steps: t, rails: ["requeue"], log: "Message requeued on SQS with a delay" });
    frames.push({ steps: hung, rails: ["requeue"], log: "Redelivered · S3 checks its own status first" });
    frames.push({ steps: fill(3), rails: [], log: "S3 done once · version v3 · no duplicate side effect" });
    advance(3, N);
    frames.push({ steps: fill(N), rails: [], log: "Complete · v7 · recovered from the timeout" });
  } else {
    advance(0, 4);
    const c = fill(4);
    c[4] = "crashed";
    frames.push({ steps: c, rails: [], log: "Pod lost during S5 · job left in progress at v4" });
    frames.push({ steps: c, rails: ["cron"], log: "CronJob finds the stale job · optimistic lock re-read" });
    const r = fill(4);
    r[4] = "active";
    frames.push({ steps: r, rails: ["cron"], log: "Resumed at S5 on another pod" });
    frames.push({ steps: fill(5), rails: [], log: "S5 done · version v5" });
    advance(5, N);
    frames.push({ steps: fill(N), rails: [], log: "Complete · v7 · no manual intervention" });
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

const INITIAL = settle(script("happy"));

/** Simplified 7-step cancellation state machine with three replayable runs. */
export function WorkflowDiagram({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [state, setState] = useState(INITIAL);
  const [running, setRunning] = useState<Run | null>(null);
  const [lastRun, setLastRun] = useState<Run>("happy");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function play(run: Run) {
    clearTimeout(timer.current);
    const frames = script(run);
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
      if (i < frames.length) timer.current = setTimeout(step, f.log ? 260 : 200);
      else setRunning(null);
    };
    step();
  }

  const version = state.steps.filter((s) => s === "done").length;
  const reached = state.steps.reduce((last, st, i) => (st === "idle" ? last : i), -1);
  const progress = Math.max(0, version - 1) / (N - 1);
  const arc = state.rails.includes("requeue")
    ? { at: 2, label: "SQS delayed requeue" }
    : state.rails.includes("cron")
      ? { at: 4, label: "CronJob resume" }
      : null;
  const visibleLog = variant === "full" ? state.log : state.log.slice(-4);
  const buttons: { run: Run; label: string }[] = [
    { run: "happy", label: "Run happy path" },
    { run: "timeout", label: "Inject timeout at step 3" },
    { run: "crash", label: "Crash a pod at step 5" },
  ];

  return (
    <div className="demo wf-demo" data-ui="cancellation-state-machine">
      <div className="demo-head">
        <span className="demo-kicker">Cancellation state machine</span>
        <span className="demo-badge mono">job v{version} · optimistic lock</span>
      </div>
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
          {state.steps.map((st, i) => (
            <li key={i} className="wf-step" data-state={st}>
              <span className="wf-n mono">S{i + 1}</span>
              <span className="wf-v mono">
                {st === "done" ? "v" + (i + 1) : st === "timeout" ? "t/o" : st === "crashed" ? "lost" : st === "active" ? "…" : "—"}
              </span>
              <span className="sr-only">{st}</span>
            </li>
          ))}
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
        Simplified view of a client production system: step names and internals are omitted.
      </p>
    </div>
  );
}
