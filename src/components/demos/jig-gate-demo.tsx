"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";

type Verdict = "allow" | "ask" | "deny";
type Phase = "running" | "settled";

/** Jig's built-in Claude Code adapter, any MCP gateway client, and a pluggable custom adapter. */
const AGENTS = [
  { long: "Claude Code", short: "Claude Code" },
  { long: "MCP Client", short: "MCP Client" },
  { long: "Custom Adapter", short: "Custom" },
] as const;
const TARGETS = [
  { long: "GitHub PR", short: "GitHub PR" },
  { long: "OpenSearch logs", short: "Logs" },
  { long: "Prod MongoDB", short: "Prod DB" },
  { long: "OS sandbox", short: "Sandbox" },
  { long: "Git push gate", short: "Git push" },
] as const;

const SCENARIOS: {
  call: string;
  verdict: Verdict;
  agent: number;
  target: number;
  rule: string;
  reason: string;
  mechanism: string;
  log: Record<string, string | boolean>;
}[] = [
  {
    call: "logs.search(prod)",
    verdict: "allow",
    agent: 1,
    target: 1,
    rule: "read_only_masked",
    reason: "Read-only query runs. PII fields are pseudonymized before they enter model context; no secrets exposed.",
    mechanism: "Masked connector, read-only",
    log: { tool: "logs.search", env: "prod", rule: "read_only_masked", pii: "pseudonymized" },
  },
  {
    call: "github.open_pr(diff)",
    verdict: "ask",
    agent: 0,
    target: 0,
    rule: "signed_diff_gate",
    reason: "Preview rendered in the browser. Needs a signed approval bound to sha256:9f4c…e81a.",
    mechanism: "SHA-256 fingerprinted diff approval",
    log: { tool: "github.open_pr", rule: "signed_diff_gate", diff_sha256: "9f4c…e81a" },
  },
  {
    call: "mongo.deleteMany(prod)",
    verdict: "deny",
    agent: 2,
    target: 2,
    rule: "non_overridable_floor",
    reason: "Production write blocked unconditionally. Broken policy configs drop to read-only, never wider.",
    mechanism: "Fail-closed security floor",
    log: { tool: "mongo.deleteMany", env: "prod", rule: "non_overridable_floor", override: false },
  },
  {
    call: "fs.read(~/.aws/credentials)",
    verdict: "deny",
    agent: 0,
    target: 3,
    rule: "os_sandbox_boundary",
    reason: "Credential path denied by the OS sandbox. Secrets resolve by reference only.",
    mechanism: "OS sandbox, secrets by reference",
    log: { tool: "fs.read", target: "credential_path", rule: "os_sandbox_boundary", secret_ref_only: true },
  },
  {
    call: "git.push(untested)",
    verdict: "deny",
    agent: 2,
    target: 4,
    rule: "commit_pinned_test_gate",
    reason: "Push blocked until the test suite passes against the exact HEAD commit.",
    mechanism: "Commit-pinned test gate",
    log: { tool: "git.push", rule: "commit_pinned_test_gate", head: "a41c9e2", tests: "not_run" },
  },
];

const HUB_ICON = { allow: ShieldCheck, ask: ShieldAlert, deny: ShieldX } as const;
const TARGET_STATE = { allow: "reached", ask: "pending", deny: "blocked" } as const;

function logLine(seq: number, index: number) {
  const s = SCENARIOS[index];
  const { tool, ...rest } = s.log;
  return JSON.stringify({
    ts: "2026-12-01T06:10:" + String(seq % 60).padStart(2, "0") + "Z",
    tool,
    verdict: s.verdict.toUpperCase(),
    ...rest,
    secrets_in_ctx: false,
  });
}

type Geo = { w: number; h: number; inD: string[]; outD: string[] };

const r1 = (n: number) => Math.round(n * 10) / 10;
function curve(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.55;
  return (
    "M" + r1(x1) + " " + r1(y1) +
    " C" + r1(x1 + dx) + " " + r1(y1) + " " + r1(x2 - dx) + " " + r1(y2) + " " + r1(x2) + " " + r1(y2)
  );
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Browser simulation of Jig's policy floor: five tool calls routed through one hub. */
export function JigGateDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [selected, setSelected] = useState(1);
  const [entries, setEntries] = useState([{ seq: 0, index: 1 }]);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [phase, setPhase] = useState<Phase>("settled");
  const [run, setRun] = useState(0);
  const route = useRef<HTMLDivElement>(null);
  const inBase = useRef<(SVGPathElement | null)[]>([]);
  const outBase = useRef<(SVGPathElement | null)[]>([]);
  const litIn = useRef<SVGPathElement>(null);
  const litOut = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const handled = useRef(0);
  const s = SCENARIOS[selected];
  const HubIcon = HUB_ICON[s.verdict];

  // Curves are measured from layout boxes (offset*), so folder transforms never skew them.
  useEffect(() => {
    const root = route.current;
    if (!root) return;
    const mid = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2;
    const ro = new ResizeObserver(() => {
      const hub = root.querySelector<HTMLElement>(".route-hub");
      if (!hub) return;
      const hy = mid(hub);
      const agents = Array.from(root.querySelectorAll<HTMLElement>(".route-agent"));
      const targets = Array.from(root.querySelectorAll<HTMLElement>(".route-target"));
      setGeo({
        w: root.clientWidth,
        h: root.clientHeight,
        inD: agents.map((a, i) => curve(a.offsetLeft + a.offsetWidth, mid(a), hub.offsetLeft, hy + (i - 1) * 6)),
        outD: targets.map((t, i) =>
          curve(hub.offsetLeft + hub.offsetWidth, hy + (i - 2) * 5, t.offsetLeft, mid(t)),
        ),
      });
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // One run: the signal travels agent → floor, and on ALLOW on to the target.
  useEffect(() => {
    if (run === 0 || run === handled.current) return;
    handled.current = run;
    const sc = SCENARIOS[selected];
    const a = inBase.current[sc.agent];
    const b = outBase.current[sc.target];
    const lit = [litIn.current, litOut.current];
    const d = dot.current;
    let frame = 0;
    if (!a || !b || !lit[0] || !lit[1] || !d) {
      frame = requestAnimationFrame(() => setPhase("settled"));
      return () => cancelAnimationFrame(frame);
    }
    const legs = sc.verdict === "allow" ? [a, b] : [a];
    const LEG = 560;
    let start = 0;
    lit.forEach((el) => el?.style.setProperty("stroke-dashoffset", "1"));
    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(legs.length, (now - start) / LEG);
      const leg = Math.min(legs.length - 1, Math.floor(t));
      const e = easeInOut(Math.min(1, t - leg));
      lit.forEach((el, j) => {
        const v = j < leg ? 0 : j === leg ? 1 - e : 1;
        el?.style.setProperty("stroke-dashoffset", String(v));
      });
      const p = legs[leg].getPointAtLength(e * legs[leg].getTotalLength());
      d.setAttribute("cx", String(p.x));
      d.setAttribute("cy", String(p.y));
      if (t < legs.length) {
        frame = requestAnimationFrame(tick);
      } else {
        lit.forEach((el) => el?.style.removeProperty("stroke-dashoffset"));
        setPhase("settled");
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lit.forEach((el) => el?.style.removeProperty("stroke-dashoffset"));
    };
  }, [run, selected]);

  function choose(index: number) {
    setSelected(index);
    setEntries((prev) => {
      const seq = prev[prev.length - 1].seq + 1;
      return [...prev, { seq, index }].slice(-3);
    });
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      setPhase("running");
      setRun((r) => r + 1);
    } else {
      setPhase("settled");
    }
  }

  return (
    <div className="demo jig-demo" data-ui="jig-policy-gate">
      <div className="demo-head">
        <span className="demo-kicker">Live policy evaluator</span>
        <span className="demo-badge mono">fail-closed floor active</span>
      </div>
      <div className="pill-row" role="group" aria-label="Choose a tool call to evaluate">
        {SCENARIOS.map((sc, i) => (
          <button
            key={sc.call}
            type="button"
            className="pill mono"
            aria-pressed={selected === i}
            onClick={() => choose(i)}
          >
            {sc.call}
          </button>
        ))}
      </div>
      <div ref={route} className="route" data-v={s.verdict} data-phase={phase} aria-hidden="true">
        <svg
          className="route-svg"
          viewBox={"0 0 " + (geo?.w || 1) + " " + (geo?.h || 1)}
          preserveAspectRatio="none"
        >
          {geo?.inD.map((d, i) => (
            <path
              key={"in" + i}
              ref={(el) => {
                inBase.current[i] = el;
              }}
              className="route-base"
              d={d}
            />
          ))}
          {geo?.outD.map((d, i) => (
            <path
              key={"out" + i}
              ref={(el) => {
                outBase.current[i] = el;
              }}
              className="route-base"
              d={d}
            />
          ))}
          {geo ? (
            <>
              <path ref={litIn} className="route-lit route-lit--in" d={geo.inD[s.agent]} pathLength={1} />
              <path ref={litOut} className="route-lit route-lit--out" d={geo.outD[s.target]} pathLength={1} />
              <path className="route-flow" d={geo.inD[s.agent]} pathLength={1} />
              {s.verdict === "allow" ? (
                <path className="route-flow" d={geo.outD[s.target]} pathLength={1} />
              ) : null}
              <circle ref={dot} className="route-dot" r="4.5" cx="-20" cy="-20" />
            </>
          ) : null}
        </svg>
        <ul className="route-col route-agents">
          {AGENTS.map((a, i) => (
            <li key={a.long} className="route-node route-agent mono" data-on={s.agent === i}>
              <span className="lbl-long">{a.long}</span>
              <span className="lbl-short">{a.short}</span>
            </li>
          ))}
        </ul>
        <div className="route-hub">
          <HubIcon size={18} strokeWidth={1.75} />
          <span className="mono">JIG</span>
          <small className="mono">Policy floor</small>
        </div>
        <ul className="route-col route-targets">
          {TARGETS.map((t, i) => (
            <li
              key={t.long}
              className="route-node route-target mono"
              data-state={phase === "settled" && s.target === i ? TARGET_STATE[s.verdict] : undefined}
            >
              <i className="route-mark" />
              <span className="lbl-long">{t.long}</span>
              <span className="lbl-short">{t.short}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="verdict-row" aria-live="polite">
        <span className="verdict mono" data-v={s.verdict}>
          {s.verdict.toUpperCase()}
        </span>
        <span className="rule mono">{s.rule}</span>
        <p className="verdict-reason">{s.reason}</p>
      </div>
      <pre className="jsonl mono" aria-label="Redacted audit log, newest last" tabIndex={0}>
        {entries.map((e, i) => (
          <span key={e.seq} className={i === entries.length - 1 ? undefined : "old"}>
            {logLine(e.seq, e.index)
              .split(",")
              .map((part, j, all) => (
                <Fragment key={j}>
                  {part}
                  {j < all.length - 1 ? (
                    <>
                      ,<wbr />
                    </>
                  ) : null}
                </Fragment>
              ))}
            {"\n"}
          </span>
        ))}
      </pre>
      {variant === "full" ? (
        <table className="rules-table">
          <caption className="sr-only">Policy rules behind each verdict</caption>
          <thead>
            <tr>
              <th scope="col">Tool call</th>
              <th scope="col">Rule</th>
              <th scope="col">Verdict</th>
              <th scope="col">Mechanism</th>
            </tr>
          </thead>
          <tbody>
            {SCENARIOS.map((sc) => (
              <tr key={sc.call}>
                <td className="mono">{sc.call}</td>
                <td className="mono">{sc.rule}</td>
                <td>
                  <span className="verdict mono" data-v={sc.verdict}>
                    {sc.verdict.toUpperCase()}
                  </span>
                </td>
                <td>{sc.mechanism}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      <p className="demo-note">
        Simulated in your browser. Verdicts follow Jig&rsquo;s policy floor; routes, hashes, commit IDs and timestamps are illustrative.
      </p>
    </div>
  );
}
