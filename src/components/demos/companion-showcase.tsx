"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { companionTools } from "@/lib/content";

type PanelId = "changes" | "prs" | "files" | "usage";

const WH_PANELS: {
  id: PanelId;
  label: string;
  agent: string;
  branch: string;
  summary: string;
  rows: { left: string; right: string; tone?: "ok" | "warn" | "accent" }[];
}[] = [
  {
    id: "changes",
    label: "Changes",
    agent: "Claude Code · muster",
    branch: "feat/skill-undo  ↑1",
    summary: "Lists every checkout and linked worktree under your folder. Hidden panels stop polling completely.",
    rows: [
      { left: "src/skills/migrate.rs", right: "+48 −12", tone: "accent" },
      { left: "tests/skill_undo.rs", right: "+92 −0", tone: "ok" },
      { left: "Hidden panel Git polls", right: "45 → 0", tone: "ok" },
    ],
  },
  {
    id: "prs",
    label: "PR & CI",
    agent: "Codex · jig-next",
    branch: "Mine · batched gh reads",
    summary: "Shows saved results immediately, batches running checks every 30 s, and stays idle once checks settle.",
    rows: [
      { left: "#142 Passkey diff binding", right: "6/6 checks green", tone: "ok" },
      { left: "#139 MCP tool SHA-256 pin", right: "1 failing check", tone: "warn" },
      { left: "Mine PR list (Windows)", right: "2.78 s → 1.77 s", tone: "accent" },
    ],
  },
  {
    id: "files",
    label: "Files (PDF)",
    agent: "Antigravity · resume",
    branch: "Fit width · page 1/1",
    summary: "Preview local files and one-page PDFs right inside Herdr on Windows; Ctrl+click opens the default app.",
    rows: [
      { left: "Mriganka-Mondal-Resume-Applied-AI.pdf", right: "1 page · synced", tone: "ok" },
      { left: "scripts/build.mjs", right: "menu before run", tone: "accent" },
      { left: "Sidebar Git commands / min", right: "196 → 0", tone: "ok" },
    ],
  },
  {
    id: "usage",
    label: "Usage",
    agent: "4 agent providers",
    branch: "Sandglass + rate-limit backoff",
    summary: "Tracks remaining quota across Claude, Codex, Antigravity and OpenCode Go — with per-account cards.",
    rows: [
      { left: "Claude Code (session reading)", right: "42% used", tone: "accent" },
      { left: "Codex CLI", right: "19% used", tone: "ok" },
      { left: "Keep-awake toggle", right: "host stays awake", tone: "ok" },
    ],
  },
];

/** Compact interactive companion showcase for Wheelhouse and jig-bedrock. */
export function CompanionShowcase() {
  const [panel, setPanel] = useState<PanelId>("changes");
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wheelhouse = companionTools[0];
  const bedrock = companionTools[1];
  const active = WH_PANELS.find((p) => p.id === panel) ?? WH_PANELS[0];

  function onTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = WH_PANELS.findIndex((p) => p.id === panel);
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % WH_PANELS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + WH_PANELS.length) % WH_PANELS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = WH_PANELS.length - 1;
    else return;
    e.preventDefault();
    setPanel(WH_PANELS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="companion-wrap wrap" aria-label="More open-source tools">
      <div className="companion-head">
        <h3 className="companion-title">Also built &amp; open source</h3>
        <p className="companion-note">
          Two focused tools that pair with Jig and Muster — interactive workspace preview for Wheelhouse and measured AWS Bedrock cache proof.
        </p>
      </div>
      <div className="companion-grid">
        {/* Card 1: Wheelhouse */}
        <article className="companion-card" aria-labelledby="comp-wheelhouse">
          <div className="companion-top">
            <span className="companion-tag mono">{wheelhouse.tag}</span>
            <h4 id="comp-wheelhouse">{wheelhouse.name}</h4>
            <p className="companion-lead">{wheelhouse.headline}</p>
            <p className="companion-desc">{wheelhouse.summary}</p>
          </div>

          <div className="wh-preview" data-ui="wheelhouse-preview">
            <div
              className="wh-tablist"
              role="tablist"
              aria-label="Inspect Wheelhouse right panels"
              onKeyDown={onTabKeyDown}
            >
              {WH_PANELS.map((p, i) => {
                const selected = p.id === panel;
                return (
                  <button
                    key={p.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={uid + "-wh-" + p.id}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setPanel(p.id)}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
            <div role="tabpanel" aria-labelledby={uid + "-wh-" + active.id} className="wh-panel">
              <div className="wh-meta mono">
                <span>{active.agent}</span>
                <span>{active.branch}</span>
              </div>
              <p className="wh-summary">{active.summary}</p>
              <ul className="wh-rows mono">
                {active.rows.map((r) => (
                  <li key={r.left} data-tone={r.tone}>
                    <span>{r.left}</span>
                    <strong>{r.right}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="companion-metrics">
            {wheelhouse.metrics.map((m) => (
              <div key={m.k}>
                <dt className="mono">{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>

          <div className="companion-foot">
            <a className="text-link" href={wheelhouse.href} target="_blank" rel="noopener">
              {wheelhouse.cta}
              <ArrowUpRight className="arrow-ne" size={16} aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Card 2: jig-bedrock */}
        <article className="companion-card" aria-labelledby="comp-bedrock">
          <div className="companion-top">
            <span className="companion-tag mono">{bedrock.tag}</span>
            <h4 id="comp-bedrock">{bedrock.name}</h4>
            <p className="companion-lead">{bedrock.headline}</p>
            <p className="companion-desc">{bedrock.summary}</p>
          </div>

          <div className="jb-preview" data-ui="jig-bedrock-cache">
            <div className="jb-head mono">
              <span>Tokens written to cache after loading a tool</span>
              <span>Measured on AWS · ~34k prompt</span>
            </div>
            <div className="jb-bars">
              <div className="jb-bar-row">
                <div className="jb-bar-label">
                  <span>Pi built-in Bedrock</span>
                  <strong className="mono">34,463 tokens · $0.0099</strong>
                </div>
                <div className="jb-track" aria-hidden="true">
                  <span className="jb-fill jb-fill--old" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="jb-bar-row">
                <div className="jb-bar-label">
                  <span>jig-bedrock (cache kept)</span>
                  <strong className="mono jb-win">275 tokens · $0.0051</strong>
                </div>
                <div className="jb-track" aria-hidden="true">
                  <span className="jb-fill jb-fill--new" style={{ width: "3%" }} />
                </div>
              </div>
            </div>
            <p className="jb-caption">
              When a tool loads dynamically, built-in routing rewrote the full prompt prefix. jig-bedrock keeps the
              Messages cache intact, renews expired AWS SSO sign-ins automatically, and displays live session spend.
            </p>
          </div>

          <dl className="companion-metrics">
            {bedrock.metrics.map((m) => (
              <div key={m.k}>
                <dt className="mono">{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>

          <div className="companion-foot">
            <a className="text-link" href={bedrock.href} target="_blank" rel="noopener">
              {bedrock.cta}
              <ArrowUpRight className="arrow-ne" size={16} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
