"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { RotateCcw } from "lucide-react";

type Mode = "before" | "after";
type SlotState = "free" | "leased" | "leaked" | "reaped";

const POOL_SIZE = 20;
const makeSlots = (fill: SlotState = "free"): SlotState[] => Array.from({ length: POOL_SIZE }, () => fill);

const MODES: { id: Mode; label: string }[] = [
  { id: "before", label: "Before · Broken accounting" },
  { id: "after", label: "After · Per-batch leases + reaper" },
];

/**
 * Interactive 20-thread JVM permit-pool simulator contrasting leaky permit
 * accounting (20→0 starvation, ~40-min stalls) against exact per-batch leases,
 * 60 s bounded parent waits, and automatic lease reaping (0 lost across ~3,950 prod batches).
 */
export function PermitLeaseDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [mode, setMode] = useState<Mode>("after");
  const [slots, setSlots] = useState<SlotState[]>(() => makeSlots("free"));
  const [batchesRun, setBatchesRun] = useState(0);
  const [lostCount, setLostCount] = useState(0);
  const [reapedCount, setReapedCount] = useState(0);
  const [restarts, setRestarts] = useState(0);
  const [statusLog, setStatusLog] = useState<string[]>([
    "Pool ready · 20/20 permits free. Compare Before (threads leak until JVM restart) vs. After (exact leases + reaper).",
  ]);
  const [busy, setBusy] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  function clearTimers() {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }

  useEffect(() => () => clearTimers(), []);

  function schedule(fn: () => void, ms: number) {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  }

  function resetPool(nextMode = mode) {
    clearTimers();
    setBusy(false);
    setSlots(makeSlots("free"));
    setBatchesRun(0);
    setLostCount(0);
    setReapedCount(0);
    setRestarts(0);
    setStatusLog([
      nextMode === "before"
        ? "Old service · 20/20 permits free. Watch slow batches and crashes leak threads until 0 remain and a restart is required."
        : "Fixed service · 20/20 permits free. Exact per-batch leases + 60 s waits + automatic lease reaper active.",
    ]);
  }

  function restartJvm() {
    clearTimers();
    setBusy(false);
    setSlots(makeSlots("free"));
    setLostCount(0);
    setRestarts((r) => r + 1);
    pushLog("JVM restarted manually — 20/20 permits cleared until the next leak drains the pool again.");
  }

  function switchMode(next: Mode) {
    setMode(next);
    resetPool(next);
  }

  function onTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = MODES.findIndex((m) => m.id === mode);
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") next = (idx + 1) % MODES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = MODES.length - 1;
    else return;
    e.preventDefault();
    switchMode(MODES[next].id);
    tabRefs.current[next]?.focus();
  }

  function pushLog(line: string) {
    setStatusLog((prev) => [...prev, line].slice(variant === "full" ? -6 : -3));
  }

  function runScenario(kind: "slow" | "crash" | "burst") {
    if (busy) return;
    const reduced = !window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const freeIndices = slots
      .map((s, i) => (s === "free" ? i : -1))
      .filter((i) => i >= 0);

    if (freeIndices.length === 0) {
      pushLog("0/20 permits free — batch blocked waiting for threads (~40-min stall in old service). Reset or switch mode.");
      return;
    }

    const takeCount =
      kind === "burst" ? freeIndices.length : Math.min(kind === "crash" ? 5 : 4, freeIndices.length);
    const taken = freeIndices.slice(0, takeCount);
    const nextBatch = batchesRun + 1;
    setBatchesRun(nextBatch);

    if (mode === "before") {
      // Old broken accounting: slow timeouts and crashes leak permits permanently
      const leakCount = kind === "burst" ? Math.min(8, taken.length) : Math.min(4, taken.length);
      const leaked = new Set(taken.slice(0, leakCount));

      if (reduced) {
        const finalSlots = slots.map((s, i) => (leaked.has(i) ? "leaked" : s));
        const remaining = finalSlots.filter((s) => s === "free").length;
        setSlots(finalSlots);
        setLostCount((c) => c + leaked.size);
        pushLog(
          remaining === 0
            ? `Batch #${nextBatch} leaked ${leaked.size} permits — pool starved (0/20 free; ~40-min block).`
            : `Batch #${nextBatch} leaked ${leaked.size} permits (${remaining}/20 left). Run again to watch starvation.`,
        );
        return;
      }

      setBusy(true);
      setSlots((prev) => prev.map((s, i) => (taken.includes(i) ? "leased" : s)));
      pushLog(
        kind === "crash"
          ? `Batch #${nextBatch} leased ${taken.length} permits · worker interrupted mid-batch...`
          : `Batch #${nextBatch} leased ${taken.length} permits · parent wait hits timeout...`,
      );
      schedule(() => {
        setSlots((prev) => {
          const next = prev.map((s, i) =>
            leaked.has(i) ? "leaked" : taken.includes(i) ? "free" : s,
          );
          const remaining = next.filter((s) => s === "free").length;
          pushLog(
            remaining === 0
              ? `Leaked ${leaked.size} permits — pool drained to 0/20 (batches stalled up to ~40 min).`
              : `Leaked ${leaked.size} permits — ${remaining}/20 left. Pool never recovers without JVM restart.`,
          );
          return next;
        });
        setLostCount((c) => c + leaked.size);
        setBusy(false);
      }, 480);
      return;
    }

    // After (fixed): exact per-batch leases + 60 s bounded wait + worker post-steps + lease reaper
    if (reduced) {
      if (kind === "crash") setReapedCount((c) => c + taken.length);
      pushLog(
        kind === "crash"
          ? `Batch #${nextBatch}: worker crashed on ${taken.length} permits · lease reaper reclaimed all → 20/20 free (0 lost).`
          : kind === "burst"
            ? `Batch #${nextBatch}: saturated 20/20 briefly · 60 s bounded waits + worker post-steps cleared cleanly → 20/20 free.`
            : `Batch #${nextBatch}: ${taken.length} exact leases held, worker finished billing/cache, released once → 20/20 free.`,
      );
      return;
    }

    setBusy(true);
    setSlots((prev) => prev.map((s, i) => (taken.includes(i) ? "leased" : s)));
    pushLog(
      kind === "crash"
        ? `Batch #${nextBatch} leased ${taken.length} permits · worker died before release...`
        : kind === "burst"
          ? `Burst #${nextBatch}: all 20/20 permits active · parent waits bounded to 60 s...`
          : `Batch #${nextBatch} leased ${taken.length} permits · worker completing billing & cache post-steps...`,
    );

    if (kind === "crash") {
      schedule(() => {
        setSlots((prev) => prev.map((s, i) => (taken.includes(i) ? "reaped" : s)));
        pushLog(`Lease reaper detected ${taken.length} orphaned leases → reclaiming automatically...`);
      }, 420);
      schedule(() => {
        setSlots(makeSlots("free"));
        setReapedCount((c) => c + taken.length);
        pushLog(`Reclaimed ${taken.length} permits cleanly · pool back to 20/20 steady (0 lost).`);
        setBusy(false);
      }, 880);
    } else {
      schedule(() => {
        setSlots(makeSlots("free"));
        pushLog(
          kind === "burst"
            ? `Burst drained cleanly · all workers terminated, exact leases released once → 20/20 steady.`
            : `Batch #${nextBatch} released ${taken.length} leases once after worker completion → 20/20 steady.`,
        );
        setBusy(false);
      }, 540);
    }
  }

  const freeCount = slots.filter((s) => s === "free").length;
  const leasedCount = slots.filter((s) => s === "leased").length;
  const leakedNow = slots.filter((s) => s === "leaked").length;

  return (
    <div className="demo permit-demo" data-ui="thread-permit-pool" data-variant={variant}>
      <div className="demo-head">
        <span className="demo-kicker">Zuora JVM thread-permit pool</span>
        <span
          className="demo-badge mono"
          data-warn={leakedNow > 0 ? "true" : undefined}
        >
          {freeCount}/20 free · {lostCount} lost
        </span>
      </div>

      <div
        className="permit-tablist"
        role="tablist"
        aria-label="Compare permit accounting before and after the fix"
        onKeyDown={onTabKeyDown}
      >
        {MODES.map((m, i) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={uid + "-pm-" + m.id}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => switchMode(m.id)}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <p className="demo-prompt">
        {mode === "before"
          ? "In the old service, leaked permits never came back — watch the pool hit 0/20 until you manually restart the JVM:"
          : "With exact per-batch leases + a lease reaper, slow batches, crashes and 20/20 bursts recover with zero restarts:"}
      </p>

      <div className="permit-grid-wrap">
        <div className="permit-grid" role="img" aria-label={`${freeCount} of 20 permits free, ${leasedCount} active, ${leakedNow} leaked`}>
          {slots.map((st, i) => (
            <span key={i} className="permit-cell mono" data-state={st}>
              <span>T{String(i + 1).padStart(2, "0")}</span>
              <small>
                {st === "free" ? "ok" : st === "leased" ? "run" : st === "reaped" ? "reap" : "stuck"}
              </small>
            </span>
          ))}
        </div>
        <ul className="permit-legend mono" aria-hidden="true">
          <li data-state="free">free ({freeCount})</li>
          <li data-state="leased">active lease ({leasedCount})</li>
          {mode === "before" ? (
            <li data-state="leaked">stuck / leaked ({leakedNow})</li>
          ) : (
            <li data-state="reaped">reaped by recovery ({reapedCount})</li>
          )}
        </ul>
      </div>

      {mode === "before" && freeCount === 0 ? (
        <div className="permit-alert" role="status">
          <span>
            <strong>0/20 threads left — batches stalled (~40 min).</strong> Lost permits never return; restarting the JVM was the only way to recover.
          </span>
          <button type="button" className="chip-btn chip-btn--accent" onClick={restartJvm}>
            <RotateCcw size={14} aria-hidden="true" />
            Restart JVM
          </button>
        </div>
      ) : null}

      <div className="demo-controls">
        <button type="button" className="chip-btn" disabled={busy || freeCount === 0} onClick={() => runScenario("slow")}>
          Run slow batch
        </button>
        <button type="button" className="chip-btn" disabled={busy || freeCount === 0} onClick={() => runScenario("crash")}>
          Crash a worker
        </button>
        <button
          type="button"
          className="chip-btn"
          disabled={busy || freeCount === 0}
          onClick={() => runScenario("burst")}
        >
          {mode === "before" ? "Drain pool (burst)" : "Burst 20/20 load"}
        </button>
        {mode === "before" && leakedNow > 0 && freeCount > 0 ? (
          <button
            type="button"
            className="chip-btn chip-btn--quiet"
            disabled={busy}
            onClick={restartJvm}
          >
            <RotateCcw size={14} aria-hidden="true" />
            Restart JVM{restarts > 0 ? ` (${restarts})` : ""}
          </button>
        ) : null}
        {mode === "after" && (batchesRun > 0 || reapedCount > 0) ? (
          <button
            type="button"
            className="chip-btn chip-btn--quiet"
            disabled={busy}
            onClick={() => resetPool()}
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
        ) : null}
      </div>

      <ol className="wf-log mono" aria-label="Permit pool log" aria-live="polite">
        {statusLog.map((line, i) => (
          <li key={i + line}>{line}</li>
        ))}
      </ol>

      <ul className="telemetry">
        <li>
          <strong>Prod observation</strong>
          <span>~3,950 batches · 8 servers · 12 days</span>
        </li>
        <li>
          <strong>Thread loss</strong>
          <span>0 stuck/lost · 20/20 steady</span>
        </li>
        <li>
          <strong>No-free-thread logs</strong>
          <span>105 (6.6 d) → 2 (12 d)</span>
        </li>
      </ul>

      <p className="demo-note">
        Simulated 20-thread pool. Production figures reflect Dec 11–23, 2026 thread management across 8 servers (log lines are distinct from failed batches).
      </p>
    </div>
  );
}
