"use client";

import { useRef, useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";

const OPTIONS = [
  {
    id: "base",
    label: "Baseline",
    bar: "Baseline replay",
    axis: "Baseline",
    v: 100,
    tone: "stone",
    delta: "Replayed sessions = 100",
    dir: "flat",
    note: "Real agent sessions replayed against the starting prompt-cache policy. Every other policy is indexed to this run.",
  },
  {
    id: "1h",
    label: "1-hour cache +7%",
    bar: "1-hour TTL",
    axis: "1-hour TTL",
    v: 107,
    tone: "coral",
    delta: "+7% modelled spend",
    dir: "up",
    note: "A longer cache lifetime sounded cheaper. Replaying the same sessions showed modelled spend rose 7%, so it was reverted.",
  },
  {
    id: "5m",
    label: "5-min warming −18%",
    bar: "5-min warming",
    axis: "5-min warming",
    v: 82,
    tone: "lemon",
    delta: "−18% modelled spend",
    dir: "down",
    note: "5-minute cache warming at a 73% return rate, plus deferred context compaction, cut modelled LLM spend by 18%.",
  },
] as const;

/** LED scale: 24 cells of 5 index points each (0–120). */
const SEG = 24;
const UNIT = 5;
/** Step chart range. */
const LO = 70;
const HI = 115;
const yOf = (v: number) => ((HI - v) / (HI - LO)) * 100;
const STEP_PATH =
  "M0 " + yOf(100) + " H100 V" + yOf(107) + " H200 V" + yOf(82) + " H300";

/** Prompt-cache policies compared on replayed sessions, plus the memory eval. */
export function CacheReplayDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [selected, setSelected] = useState(2);
  const [evalOpen, setEvalOpen] = useState(variant === "full");
  const [replay, setReplay] = useState(0);
  const trace = useRef<SVGSVGElement>(null);
  const o = OPTIONS[selected];

  function replaySessions() {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    setReplay((r) => r + 1);
    trace.current?.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
      duration: 1100,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
    });
  }

  return (
    <div className="demo cache-demo" data-ui="cache-replay">
      <div className="demo-head">
        <span className="demo-kicker">Prompt-cache replay</span>
        <span className="demo-badge mono">indexed spend · baseline 100</span>
      </div>
      <div className="segmented" role="group" aria-label="Choose a cache policy">
        {OPTIONS.map((opt, i) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="cache-figure" aria-live="polite">
        <span className="cache-big">{o.v}</span>
        <span className="cache-delta" data-dir={o.dir}>
          {o.delta}
        </span>
      </div>
      <ul
        key={replay}
        className={"led-rows" + (replay ? " is-replay" : "")}
        aria-label="Indexed modelled spend by policy"
      >
        {OPTIONS.map((opt, row) => (
          <li
            key={opt.id}
            className="led-row"
            data-active={selected === row}
            data-tone={opt.tone}
            style={{ "--row": row } as CSSProperties}
          >
            <span className="led-name">{opt.bar}</span>
            <span className="led-cells" aria-hidden="true">
              {Array.from({ length: SEG }, (_, k) => {
                const f = Math.max(0, Math.min(1, opt.v / UNIT - k));
                return (
                  <span
                    key={k}
                    className="led"
                    data-on={f >= 1 ? "full" : f > 0 ? "part" : undefined}
                    style={{ "--k": k, "--f": f * 100 + "%" } as CSSProperties}
                  />
                );
              })}
            </span>
            <span className="led-num mono">{opt.v}</span>
          </li>
        ))}
      </ul>
      <div className="step-chart" aria-hidden="true">
        <div className="sc-plot">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none">
            {[80, 90, 100, 110].map((g) => (
              <line key={g} className={g === 100 ? "sc-grid sc-ref" : "sc-grid"} x1="0" x2="300" y1={yOf(g)} y2={yOf(g)} />
            ))}
            <line className="sc-grid" x1="100" x2="100" y1="0" y2="100" />
            <line className="sc-grid" x1="200" x2="200" y1="0" y2="100" />
          </svg>
          <svg ref={trace} viewBox="0 0 300 100" preserveAspectRatio="none">
            <path className="sc-line" d={STEP_PATH} />
            <path
              className="sc-sel"
              data-tone={o.tone}
              d={"M" + selected * 100 + " " + yOf(o.v) + " H" + (selected + 1) * 100}
            />
          </svg>
        </div>
        {OPTIONS.map((opt, i) => (
          <span
            key={opt.id}
            className="sc-val mono"
            data-active={selected === i}
            style={{ "--x": i, "--y": yOf(opt.v) } as CSSProperties}
          >
            {opt.v}
          </span>
        ))}
        <span className="sc-ref-label mono">baseline 100</span>
        <div className="sc-axis">
          {OPTIONS.map((opt) => (
            <span key={opt.id}>{opt.axis}</span>
          ))}
        </div>
      </div>
      <p className="cache-note">{o.note}</p>
      <div className="demo-controls">
        <button type="button" className="chip-btn" onClick={replaySessions}>
          <RotateCcw size={14} aria-hidden="true" />
          Replay
        </button>
        <button
          type="button"
          className="chip-btn eval-toggle"
          aria-expanded={evalOpen}
          aria-controls={"eval-" + variant}
          onClick={() => setEvalOpen((v) => !v)}
        >
          {evalOpen ? "Hide the memory eval" : "Show the memory eval"}
        </button>
      </div>
      <div id={"eval-" + variant} className="eval-panel" hidden={!evalOpen}>
        <strong>Hand-labelled eval on real tickets</strong>
        <div className="eval-bar" aria-hidden="true">
          <span className="noise mono">45.5% noise</span>
          <span className="rest" />
        </div>
        <p>
          The eval found 45.5% noise in ticket memory, so memory stays off by default.
        </p>
      </div>
    </div>
  );
}
