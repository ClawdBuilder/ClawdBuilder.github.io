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
    note: "Real AWS Bedrock ticket sessions replayed against the starting prompt-cache policy. Every other policy is indexed to this baseline.",
  },
  {
    id: "1h",
    label: "1-hour TTL +7%",
    bar: "1-hour TTL",
    axis: "1-hour TTL",
    v: 107,
    tone: "coral",
    delta: "+7% modelled spend",
    dir: "up",
    note: "Counterintuitive result: 1-hour cache writes cost more per token. Because 73% of turns came back within 5 minutes anyway, paying for a 1-hour TTL raised spend by 7% — so I reverted it.",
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
    note: "Keeping the 5-minute cache warm (matching the 73% five-minute return rate) and deferring context compaction cut modelled LLM spend by 18%.",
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

/** Prompt-cache policies compared on replayed sessions, with a guess-first hook and the memory eval. */
export function CacheReplayDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [selected, setSelected] = useState(2);
  const [guess, setGuess] = useState<"1h" | "5m" | null>(null);
  const [evalOpen, setEvalOpen] = useState(variant === "full");
  const [replay, setReplay] = useState(0);
  const trace = useRef<SVGSVGElement>(null);
  const o = OPTIONS[selected];

  function replaySessions() {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    setReplay((r) => r + 1);
    trace.current?.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
      duration: 1000,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
    });
  }

  function makeBet(choice: "1h" | "5m") {
    setGuess(choice);
    setSelected(choice === "1h" ? 1 : 2);
    replaySessions();
  }

  return (
    <div className="demo cache-demo" data-ui="cache-replay">
      <div className="demo-head">
        <span className="demo-kicker">Prompt-cache session replay</span>
        <span className="demo-badge mono">indexed spend · baseline 100</span>
      </div>

      <div className="cache-bet" role="region" aria-label="Test your intuition">
        <p className="demo-prompt">
          <strong>Test your intuition:</strong> would a 1-hour prompt cache save more money than 5-minute warming?
        </p>
        <div className="cache-bet-btns">
          <button
            type="button"
            className="chip-btn"
            aria-pressed={guess === "1h"}
            onClick={() => makeBet("1h")}
          >
            Bet on 1-hour cache
          </button>
          <button
            type="button"
            className="chip-btn"
            aria-pressed={guess === "5m"}
            onClick={() => makeBet("5m")}
          >
            Bet on 5-min warming
          </button>
        </div>
        {guess ? (
          <p className="cache-bet-verdict" role="status">
            {guess === "1h"
              ? "Surprising, right? Replay showed 1-hour caching actually raised spend +7% because most turns returned inside 5 minutes."
              : "Spot on — with a 73% five-minute return rate, warming the 5-minute cache + deferring compaction cut modelled spend 18%."}
          </p>
        ) : null}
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
              <line
                key={g}
                className={g === 100 ? "sc-grid sc-ref" : "sc-grid"}
                x1="0"
                x2="300"
                y1={yOf(g)}
                y2={yOf(g)}
              />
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
          {evalOpen ? "Hide memory eval" : "Inspect 45.5% noise eval"}
        </button>
      </div>
      <div id={"eval-" + variant} className="eval-panel" hidden={!evalOpen}>
        <strong>Hand-labelled eval on real support tickets</strong>
        <div className="eval-bar" aria-hidden="true">
          <span className="noise mono">45.5% noise</span>
          <span className="rest" />
        </div>
        <p>
          Almost every AI agent guide adds past-ticket memory automatically. Hand-labelling real retrievals showed 45.5%
          was irrelevant noise — so I keep ticket memory off by default.
        </p>
      </div>
    </div>
  );
}
