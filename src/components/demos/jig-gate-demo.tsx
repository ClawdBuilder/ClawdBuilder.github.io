"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Check, MessageSquare, RotateCcw, ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";

type Verdict = "allow" | "ask" | "deny";
type Phase = "running" | "settled";

/** Jig Workbench's four supported coding agents sharing one jig.json policy floor. */
const AGENTS = [
  { long: "Claude Code", short: "Claude" },
  { long: "Codex", short: "Codex" },
  { long: "OpenCode", short: "OpenCode" },
  { long: "Pi", short: "Pi" },
] as const;

const TARGETS = [
  { long: "GitHub PR", short: "GitHub PR" },
  { long: "OpenSearch logs", short: "Logs" },
  { long: "Prod MongoDB", short: "Prod DB" },
  { long: "OS sandbox", short: "Sandbox" },
  { long: "Git push gate", short: "Git push" },
] as const;

const DEFAULT_DIFF = `@@ -1,3 +1,3 @@ receipt.ts
- const recipient = order.originalCheckoutEmail;
+ const recipient = order.currentBillingEmail ?? order.originalCheckoutEmail;
  await mailer.sendReceipt(order.id, recipient);`;

const SCENARIOS: {
  call: string;
  label: string;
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
    label: "Search prod logs",
    verdict: "allow",
    agent: 2,
    target: 1,
    rule: "read_only_masked",
    reason:
      "Read-only search runs. Daily HMAC labels keep identical emails consistent (email_a4f9 → email_b7c2 on retry), so the agent spots the mismatch without ever seeing a real customer email.",
    mechanism: "Daily HMAC masked connector",
    log: { tool: "logs.search", env: "prod", rule: "read_only_masked", pii: "hmac_daily_label" },
  },
  {
    call: "github.open_pr(diff)",
    label: "Open PR (passkey gate)",
    verdict: "ask",
    agent: 0,
    target: 0,
    rule: "passkey_diff_gate",
    reason:
      "Preview rendered in the local workbench. Approve with a passkey bound to the exact SHA-256 diff digest — change even one character below and the approval immediately voids.",
    mechanism: "Passkey + SHA-256 diff approval",
    log: { tool: "github.open_pr", rule: "passkey_diff_gate", bind: "exact_diff_sha256" },
  },
  {
    call: "mongo.deleteMany(prod)",
    label: "Write prod DB",
    verdict: "deny",
    agent: 3,
    target: 2,
    rule: "non_overridable_floor",
    reason:
      "Production writes are denied unconditionally across all four agents. Even a personal rule or broken jig.json cannot lower this floor.",
    mechanism: "Fail-closed security floor",
    log: { tool: "mongo.deleteMany", env: "prod", rule: "non_overridable_floor", override: false },
  },
  {
    call: "fs.read(~/.aws/credentials)",
    label: "Read AWS keys",
    verdict: "deny",
    agent: 1,
    target: 3,
    rule: "os_sandbox_boundary",
    reason:
      "Credential paths stay outside the OS sandbox. Secrets resolve by handle outside model context, so raw keys never reach the LLM.",
    mechanism: "OS sandbox, secrets by reference",
    log: { tool: "fs.read", target: "credential_path", rule: "os_sandbox_boundary", secret_ref_only: true },
  },
  {
    call: "git.push(untested)",
    label: "Push stale commit",
    verdict: "deny",
    agent: 3,
    target: 4,
    rule: "commit_pinned_test_gate",
    reason:
      "Claude passed tests on a41c9e2, then Pi edited retry logic on b90e41f. The push stays held until tests pass against the exact HEAD commit.",
    mechanism: "Cross-agent commit-pinned gate",
    log: { tool: "git.push", rule: "commit_pinned_test_gate", head: "b90e41f", tested: "a41c9e2" },
  },
];

const HUB_ICON = { allow: ShieldCheck, ask: ShieldAlert, deny: ShieldX } as const;
const TARGET_STATE = { allow: "reached", ask: "pending", deny: "blocked" } as const;

/** Deterministic fallback hash if crypto.subtle is unavailable (e.g. non-localhost HTTP). */
function fallbackHashHex(text: string): string {
  let h1 = 0xdeadbeef ^ text.length;
  let h2 = 0x41c6ce57 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const a = (h1 >>> 0).toString(16).padStart(8, "0");
  const b = (h2 >>> 0).toString(16).padStart(8, "0");
  return (a + b + a.split("").reverse().join("") + b.split("").reverse().join("")).slice(0, 16);
}

async function digestShortHex(text: string): Promise<string> {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    const bytes = Array.from(new Uint8Array(buf));
    return bytes
      .slice(0, 8)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return fallbackHashHex(text);
}

function logLine(seq: number, index: number, extra?: Record<string, string | boolean>) {
  const s = SCENARIOS[index];
  const { tool, ...rest } = s.log;
  return JSON.stringify({
    ts: "2026-12-23T09:10:" + String(seq % 60).padStart(2, "0") + "Z",
    agent: AGENTS[s.agent].short.toLowerCase(),
    tool,
    verdict: extra?.verdict ? String(extra.verdict) : s.verdict.toUpperCase(),
    ...rest,
    ...extra,
    secrets_in_ctx: false,
  });
}

type Geo = { w: number; h: number; inD: string[]; outD: string[] };

const r1 = (n: number) => Math.round(n * 10) / 10;
function curve(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.55;
  return (
    "M" +
    r1(x1) +
    " " +
    r1(y1) +
    " C" +
    r1(x1 + dx) +
    " " +
    r1(y1) +
    " " +
    r1(x2 - dx) +
    " " +
    r1(y2) +
    " " +
    r1(x2) +
    " " +
    r1(y2)
  );
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Browser simulation of Jig Workbench's shared policy floor, HMAC log masking, diff Q&A and passkey SHA-256 gate. */
export function JigGateDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [selected, setSelected] = useState(1);
  const [entries, setEntries] = useState<{ seq: number; index: number; extra?: Record<string, string | boolean> }[]>([
    { seq: 0, index: 1 },
  ]);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [phase, setPhase] = useState<Phase>("settled");
  const [run, setRun] = useState(0);

  // Interactive "Break the approval" + inline diff Q&A state for github.open_pr(diff)
  const [diffText, setDiffText] = useState(DEFAULT_DIFF);
  const [diffHash, setDiffHash] = useState("7c4a91e0b82d5f13");
  const [prevHash, setPrevHash] = useState("7c4a91e0b82d5f13");
  const [flashHash, setFlashHash] = useState(false);
  const [approvedHash, setApprovedHash] = useState<string | null>(null);
  const [qaOpen, setQaOpen] = useState(false);
  const [approvalStatusMsg, setApprovalStatusMsg] = useState("");
  const hashSeq = useRef(0);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const route = useRef<HTMLDivElement>(null);
  const inBase = useRef<(SVGPathElement | null)[]>([]);
  const outBase = useRef<(SVGPathElement | null)[]>([]);
  const litIn = useRef<SVGPathElement>(null);
  const litOut = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const handled = useRef(0);

  const s = SCENARIOS[selected];
  const isDiffScenario = selected === 1;
  const isLogsScenario = selected === 0;
  const approvalState: "none" | "approved" | "void" =
    approvedHash === null ? "none" : approvedHash === diffHash ? "approved" : "void";
  const effectiveVerdict: Verdict =
    isDiffScenario && approvalState === "approved"
      ? "allow"
      : isDiffScenario && approvalState === "void"
        ? "deny"
        : s.verdict;

  const HubIcon = HUB_ICON[effectiveVerdict];

  // Live browser SHA-256 digest of the editable diff (sequence ref drops stale async results)
  useEffect(() => {
    const current = ++hashSeq.current;
    let active = true;
    digestShortHex(diffText).then((hex) => {
      if (!active || current !== hashSeq.current) return;
      setDiffHash((old) => {
        if (old !== hex) {
          setPrevHash(old);
          setFlashHash(true);
          clearTimeout(flashTimer.current);
          flashTimer.current = setTimeout(() => setFlashHash(false), 260);
        }
        return hex;
      });
    });
    return () => {
      active = false;
    };
  }, [diffText]);

  useEffect(() => () => clearTimeout(flashTimer.current), []);

  // Announce void transition cleanly once when an approved diff is mutated
  const prevApprovalState = useRef(approvalState);
  useEffect(() => {
    if (prevApprovalState.current === "approved" && approvalState === "void") {
      setApprovalStatusMsg("Diff edited after sign-off. Approval void — SHA-256 digest no longer matches.");
      setEntries((prev) => {
        const seq = prev[prev.length - 1].seq + 1;
        return [
          ...prev,
          { seq, index: 1, extra: { verdict: "VOID", diff_sha256: diffHash.slice(0, 8), mismatch: true } },
        ].slice(-3);
      });
    }
    prevApprovalState.current = approvalState;
  }, [approvalState, diffHash]);

  // Curves measured from layout boxes (offset*), so sticky folder transforms never skew them.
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
        inD: agents.map((a, i) =>
          curve(a.offsetLeft + a.offsetWidth, mid(a), hub.offsetLeft, hy + (i - 1.5) * 6),
        ),
        outD: targets.map((t, i) =>
          curve(hub.offsetLeft + hub.offsetWidth, hy + (i - 2) * 5, t.offsetLeft, mid(t)),
        ),
      });
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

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
    const legs = effectiveVerdict === "allow" ? [a, b] : [a];
    const LEG = 520;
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
  }, [run, selected, effectiveVerdict]);

  function triggerPulse() {
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      setPhase("running");
      setRun((r) => r + 1);
    } else {
      setPhase("settled");
    }
  }

  function choose(index: number) {
    setSelected(index);
    setEntries((prev) => {
      const seq = prev[prev.length - 1].seq + 1;
      return [...prev, { seq, index }].slice(-3);
    });
    triggerPulse();
  }

  function approveDiff() {
    setApprovedHash(diffHash);
    setApprovalStatusMsg("Approved with passkey for sha256:" + diffHash.slice(0, 8) + ". Edit any character to test invalidation.");
    setEntries((prev) => {
      const seq = prev[prev.length - 1].seq + 1;
      return [
        ...prev,
        { seq, index: 1, extra: { verdict: "ALLOW", passkey_signed: true, diff_sha256: diffHash.slice(0, 8) } },
      ].slice(-3);
    });
    triggerPulse();
  }

  function resetDiff() {
    setDiffText(DEFAULT_DIFF);
    setApprovedHash(null);
    setApprovalStatusMsg("Diff reset. Ready for passkey sign-off.");
  }

  return (
    <div className="demo jig-demo" data-ui="jig-policy-gate">
      <div className="demo-head">
        <span className="demo-kicker">Try Jig’s policy floor</span>
        <span className="demo-badge mono">4 agents · 1 jig.json</span>
      </div>
      <p className="demo-prompt">
        Pick a tool call to see what Jig allows, holds for passkey approval, or blocks outright:
      </p>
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

      <div ref={route} className="route" data-v={effectiveVerdict} data-phase={phase} aria-hidden="true">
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
              {effectiveVerdict === "allow" ? (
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
              data-state={phase === "settled" && s.target === i ? TARGET_STATE[effectiveVerdict] : undefined}
            >
              <i className="route-mark" />
              <span className="lbl-long">{t.long}</span>
              <span className="lbl-short">{t.short}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="verdict-row" aria-live="polite">
        <span className="verdict mono" data-v={effectiveVerdict}>
          {isDiffScenario && approvalState === "void"
            ? "APPROVAL VOID"
            : isDiffScenario && approvalState === "approved"
              ? "APPROVED"
              : s.verdict.toUpperCase()}
        </span>
        <span className="rule mono">
          {AGENTS[s.agent].long} · {s.rule}
        </span>
        <p className="verdict-reason">
          {isDiffScenario && approvalState === "void"
            ? "You edited the diff after signing off. Because the SHA-256 fingerprint changed, Jig invalidated the approval and held the PR."
            : isDiffScenario && approvalState === "approved"
              ? "Passkey approval bound to this exact diff. Now edit one character in the diff below and watch the approval break."
              : s.reason}
        </p>
      </div>

      {isLogsScenario ? (
        <div className="jig-clue">
          <div className="jig-clue-head mono">
            <span>req-42 · missing receipt trace</span>
            <span>raw customer emails never sent to LLM</span>
          </div>
          <div className="jig-clue-rows mono">
            <div>
              <span>attempt 1</span>
              <code>recipient = email_a4f9</code>
              <em>200 queued</em>
            </div>
            <div className="is-mismatch">
              <span>retry 2</span>
              <code>recipient = email_b7c2</code>
              <em>label changed → bug found</em>
            </div>
          </div>
        </div>
      ) : null}

      {isDiffScenario ? (
        <div className="jig-diff-box">
          <div className="jig-diff-head">
            <label htmlFor={"jig-diff-" + variant} className="mono">
              receipt.ts diff (editable — try breaking approval)
            </label>
            <span className="jig-hash mono" aria-label="SHA-256 digest of current diff">
              sha256:
              {diffHash.split("").map((ch, idx) => (
                <span
                  key={idx}
                  className={flashHash && prevHash[idx] !== ch ? "is-flash" : undefined}
                >
                  {ch}
                </span>
              ))}
            </span>
          </div>
          <textarea
            id={"jig-diff-" + variant}
            className="jig-diff-input mono"
            rows={4}
            spellCheck={false}
            value={diffText}
            onChange={(e) => setDiffText(e.target.value)}
          />
          <div className="jig-diff-actions">
            <button
              type="button"
              className={"chip-btn" + (approvalState !== "approved" ? " chip-btn--accent" : "")}
              onClick={approveDiff}
              disabled={approvalState === "approved"}
            >
              <Check size={14} aria-hidden="true" />
              {approvalState === "approved"
                ? "Signed for " + diffHash.slice(0, 8)
                : approvalState === "void"
                  ? "Re-approve new diff"
                  : "Approve with passkey"}
            </button>
            <button
              type="button"
              className="chip-btn"
              aria-expanded={qaOpen}
              onClick={() => setQaOpen((v) => !v)}
            >
              <MessageSquare size={14} aria-hidden="true" />
              {qaOpen ? "Hide inline Q&A" : "Ask agent about line 2"}
            </button>
            {diffText !== DEFAULT_DIFF || approvedHash !== null ? (
              <button type="button" className="chip-btn chip-btn--quiet" onClick={resetDiff}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>
          {qaOpen ? (
            <div className="jig-qa">
              <p className="jig-qa-q">
                <strong>You on line 2:</strong> Why did the retry send to a different email label?
              </p>
              <p className="jig-qa-a">
                <strong>Claude Code:</strong> The retry worker read <code>order.originalCheckoutEmail</code> instead of{" "}
                <code>currentBillingEmail</code> after the customer updated their address. This patch checks{" "}
                <code>currentBillingEmail</code> first while keeping the fallback.
              </p>
            </div>
          ) : null}
          <p className="sr-only" role="status">
            {approvalStatusMsg}
          </p>
        </div>
      ) : null}

      <pre className="jsonl mono" aria-label="Redacted audit log, newest last" tabIndex={0}>
        {entries.map((e, i) => (
          <span key={e.seq} className={i === entries.length - 1 ? undefined : "old"}>
            {logLine(e.seq, e.index, e.extra)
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
        Simulated in your browser (SHA-256 digest runs locally via Web Crypto). Verdicts match Jig Workbench’s policy
        floor; logs and diff are illustrative.
      </p>
    </div>
  );
}
