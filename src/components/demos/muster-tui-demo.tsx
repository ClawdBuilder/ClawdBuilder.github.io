"use client";

import { useState } from "react";
import { ShieldCheck, Terminal } from "lucide-react";

type RowStatus = "update" | "held" | "quiet" | "not_checked";

type EvidenceNode = {
  kind: "fact" | "version" | "stopped";
  label: string;
  source: string;
};

type MusterRow = {
  id: string;
  name: string;
  group: string;
  installed: string;
  latest: string;
  statusLabel: string;
  status: RowStatus;
  owner: string;
  path: string;
  evidence: EvidenceNode[];
  actionKey: string;
  actionVerb: string;
  actionPreview: string;
  gateTitle: string;
  gateCommand: string;
  gateNote: string;
  safetyRule: string;
  mechanism: string;
};

const ROWS: MusterRow[] = [
  {
    id: "codex",
    name: "Codex CLI",
    group: "agent · npm",
    installed: "0.166.0",
    latest: "0.173.0",
    statusLabel: "update",
    status: "update",
    owner: "npm",
    path: "~\\AppData\\Roaming\\npm\\codex.cmd",
    evidence: [
      { kind: "fact", label: "Identified via catalog + npm package.json", source: "not executed" },
      { kind: "version", label: "0.166.0 → 0.173.0", source: "registry.npmjs.org/@openai/codex" },
    ],
    actionKey: "u",
    actionVerb: "Update",
    actionPreview: "npm install -g @openai/codex@latest",
    gateTitle: "Confirm update before running",
    gateCommand: "\"C:\\Program Files\\nodejs\\npm.cmd\" install -g @openai/codex@latest",
    gateNote: "Muster shows the command before asking whether to run it.",
    safetyRule: "Preview the update",
    mechanism: "Muster reads the package record and asks before running npm.",
  },
  {
    id: "helm",
    name: "helm",
    group: "program · hand-copied",
    installed: "3.14.0",
    latest: "3.16.2",
    statusLabel: "update",
    status: "update",
    owner: "hand-copied",
    path: "~\\.local\\bin\\helm.exe",
    evidence: [
      { kind: "fact", label: "Matched catalog entry + binary signature", source: "verified before --version" },
      { kind: "version", label: "3.14.0 → 3.16.2", source: "github.com/helm/helm releases" },
    ],
    actionKey: "a",
    actionVerb: "Adopt",
    actionPreview: "winget install --id Helm.Helm --exact (or mise)",
    gateTitle: "Check the new copy first",
    gateCommand: "1. winget install --id Helm.Helm --exact  2. verify new binary starts  3. move old copy → restore/",
    gateNote: "Muster keeps the original until the new copy starts. Use muster restore to reverse the move.",
    safetyRule: "Keep the original",
    mechanism: "Verifies the manager-installed binary starts before moving the hand copy to restore/.",
  },
  {
    id: "fly",
    name: "fly",
    group: "program · held",
    installed: "7.11.0",
    latest: "7.12.0",
    statusLabel: "held",
    status: "held",
    owner: "itself",
    path: "~\\.local\\bin\\fly.exe",
    evidence: [
      { kind: "fact", label: "Held in holds.toml", source: "reason: matches Concourse server" },
      { kind: "version", label: "7.11.0 (latest 7.12.0 stays visible)", source: "ignored in attention count" },
    ],
    actionKey: "·",
    actionVerb: "Held",
    actionPreview: "update refused until muster unhold fly",
    gateTitle: "Version hold active",
    gateCommand: "muster unhold fly   # releases pin so updates can run",
    gateNote: "The newer version stays visible. The hold blocks updates until you release it.",
    safetyRule: "Respect version holds",
    mechanism: "The hold keeps the installed version aligned with the server.",
  },
  {
    id: "custom-cli",
    name: "custom-cli",
    group: "unknown · Go binary",
    installed: "v0.4.2",
    latest: "—",
    statusLabel: "—",
    status: "quiet",
    owner: "unknown",
    path: "~\\.local\\bin\\custom-cli.exe",
    evidence: [
      { kind: "fact", label: "Parsed embedded Go build info", source: "binary never executed" },
      { kind: "stopped", label: "Stopped before network", source: "unknown module path never sent" },
    ],
    actionKey: "x",
    actionVerb: "Remove",
    actionPreview: "move to restore folder (reversible)",
    gateTitle: "Move to the restore folder",
    gateCommand: "move ~\\.local\\bin\\custom-cli.exe → %LocalAppData%\\muster\\restore\\",
    gateNote: "Unidentified files are never run and their Go module paths never leave the machine.",
    safetyRule: "Read without launching",
    mechanism: "Muster reads the Go build metadata without running this file.",
  },
  {
    id: "internal-pkg",
    name: "internal-pkg",
    group: "program · private npm",
    installed: "2.1.0",
    latest: "—",
    statusLabel: "not checked",
    status: "not_checked",
    owner: "npm",
    path: "~\\AppData\\Roaming\\npm\\internal-pkg.cmd",
    evidence: [
      { kind: "fact", label: "package.json sets \"private\": true", source: "npm adapter" },
      { kind: "stopped", label: "Public registry lookup skipped", source: "private package" },
    ],
    actionKey: "·",
    actionVerb: "Blocked",
    actionPreview: "private package — public registry never queried",
    gateTitle: "Private package",
    gateCommand: "Skipped public lookup for a private package",
    gateNote: "This package is marked private. Muster skips the public version check.",
    safetyRule: "Respect registry settings",
    mechanism: "Muster checks the package’s privacy flag and registry settings before requesting a version.",
  },
];

const LAYOUTS = {
  Universal: {
    master: "~/.agents/skills/garden-check",
    claude: "Link to master",
    codex: "Reads directly",
    note: "Pi and OpenCode may also discover this shared folder, including after a future install.",
  },
  Selective: {
    master: "%LocalAppData%/muster/skills/garden-check",
    claude: "Link to master",
    codex: "Link to master",
    note: "Both personal folders link to Muster’s copy. OpenCode may also read Claude’s folder.",
  },
  Independent: {
    master: "Keep both personal folders",
    claude: "Own copy",
    codex: "Own copy",
    note: "Editing one copy leaves the other as it was. No migration is needed.",
  },
} as const;

type Layout = keyof typeof LAYOUTS;
type Variant = "folder" | "full";

function SkillDemo({ variant }: { variant: Variant }) {
  const [layout, setLayout] = useState<Layout>("Universal");
  const [applied, setApplied] = useState(false);
  const [diff, setDiff] = useState(false);
  const plan = LAYOUTS[layout];
  const independent = layout === "Independent";

  return (
    <div className="muster-skills">
      <div className="muster-skill-heading">
        <strong>garden-check</strong>
        <span>{applied ? "Windows · one master" : "Windows · two identical copies"}</span>
      </div>
      <div className="muster-choice" role="group" aria-label="Choose a Windows skill layout">
        {(Object.keys(LAYOUTS) as Layout[]).map((key) => (
          <button type="button" key={key} aria-pressed={key === layout}
            disabled={applied} onClick={() => setLayout(key)}>
            {key}
          </button>
        ))}
      </div>
      <div className="muster-plan" aria-live="polite">
        <div>
          <span>{independent ? "Independent" : applied ? "Simulated master" : "Proposed master"}</span>
          <code>{plan.master}</code>
        </div>
        <dl>
          <div><dt>Claude Code</dt><dd>{plan.claude}</dd></div>
          <div><dt>Codex</dt><dd>{plan.codex}</dd></div>
        </dl>
        <p>{applied ? "Both agents now read the same files in this example. Undo restores the two originals." : plan.note}</p>
      </div>
      <div className="muster-skill-actions">
        <button type="button" className="chip-btn" aria-expanded={diff} aria-controls={diff ? "skill-diff-" + variant : undefined}
          onClick={() => setDiff(!diff)}>
          {diff ? "Hide WSL edit" : "Compare WSL edit"}
        </button>
        {!independent && (
          <button type="button" className="chip-btn muster-apply" onClick={() => setApplied(!applied)}>
            {applied ? "Undo simulation" : "Simulate migration"}
          </button>
        )}
      </div>
      {diff && (
        <div className="muster-diff" id={"skill-diff-" + variant}>
          <strong>SKILL.md · line 5</strong>
          <p><span>Windows</span> Check the leaves.</p>
          <p><span>Ubuntu</span> Check the buds.</p>
          <small>The Ubuntu copy stays separate in every Windows layout.</small>
        </div>
      )}
    </div>
  );
}

export function MusterTuiDemo({ variant = "folder" }: { variant?: Variant }) {
  const [skills, setSkills] = useState(true);
  return (
    <div className="demo muster-demo" data-ui="" data-variant={variant}>
      <div className="muster-switch" role="group" aria-label="Muster demo">
        <button type="button" aria-pressed={skills} onClick={() => setSkills(true)}>Agent skills</button>
        <button type="button" aria-pressed={!skills} onClick={() => setSkills(false)}>CLI tools</button>
        <span>Browser simulation</span>
      </div>
      {skills ? <SkillDemo variant={variant} /> : <ToolDemo variant={variant} />}
      <p className="demo-note">
        {skills ? "Skill sharing is available in Muster 0.5.0. " : "These versions are examples. "}
        This demo uses invented files and runs no local commands.
      </p>
    </div>
  );
}

function ToolDemo({ variant }: { variant: Variant }) {
  const [selected, setSelected] = useState(0);
  const [gateOpen, setGateOpen] = useState(false);
  const row = ROWS[selected];
  const actionable = row.actionKey !== "·";

  return (
    <>
      <div className="muster-screen" role="region" aria-label="Muster terminal list">
        <div className="muster-bar mono" aria-hidden="true">
          <span className="muster-bar-brand">
            <Terminal size={13} strokeWidth={1.75} />
            muster
          </span>
          <span className="muster-bar-meta">Windows · {ROWS.length} tools</span>
        </div>

        <div className="muster-cols mono" aria-hidden="true">
          <span>NAME</span>
          <span>INSTALLED</span>
          <span>LATEST</span>
          <span>STATUS</span>
          <span>OWNER</span>
        </div>

        <div className="muster-list" role="group" aria-label="Choose a PATH entry to inspect">
          {ROWS.map((item, i) => {
            const active = selected === i;
            return (
              <button
                key={item.id}
                type="button"
                className="muster-row mono"
                aria-pressed={active}
                data-status={item.status}
                onClick={() => {
                  setSelected(i);
                  setGateOpen(false);
                }}
              >
                <span className="muster-name">
                  <span className="muster-mark" aria-hidden="true">
                    {active ? "■" : " "}
                  </span>
                  {item.name}
                </span>
                <span className="muster-ver">{item.installed}</span>
                <span className="muster-ver">{item.latest}</span>
                <span className="muster-status" data-status={item.status}>
                  {item.statusLabel}
                </span>
                <span className="muster-owner">{item.owner}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="muster-record" aria-live="polite">
        <div className="muster-record-head">
          <span className="muster-record-tab mono">{row.name}</span>
          <span className="muster-record-kind mono">{row.group}</span>
          <span className="muster-record-path mono">{row.path}</span>
        </div>

        <ul className="muster-evidence mono" aria-label="Evidence trail">
          {row.evidence.map((ev) => (
            <li key={ev.label} className="muster-ev" data-kind={ev.kind}>
              <span className="muster-ev-node" aria-hidden="true">
                {ev.kind === "fact" ? "○" : ev.kind === "version" ? "●" : "|"}
              </span>
              <span className="muster-ev-label">{ev.label}</span>
              <span className="muster-ev-src">[{ev.source}]</span>
            </li>
          ))}
        </ul>

        <div className="muster-action-row">
          <span className="muster-action mono">
            <strong>{row.actionKey}</strong>
            <span>{row.actionVerb}</span>
            <code>{row.actionPreview}</code>
          </span>
          <button
            type="button"
            className="chip-btn muster-gate-btn"
            aria-expanded={gateOpen}
            aria-controls={"muster-gate-" + variant}
            onClick={() => setGateOpen((v) => !v)}
          >
            <ShieldCheck size={14} aria-hidden="true" />
            {gateOpen ? "Hide details" : actionable ? "Preview action" : "Why blocked?"}
          </button>
        </div>

        <div
          id={"muster-gate-" + variant}
          className="muster-gate"
          hidden={!gateOpen}
        >
          <div className="muster-gate-head mono">
            <span>{row.gateTitle}</span>
            {actionable && <span className="muster-gate-keys">
              <strong>y</strong> confirm · <strong>n</strong> cancel
            </span>}
          </div>
          <pre className="muster-gate-cmd mono" tabIndex={0}>
            {row.gateCommand}
          </pre>
          <p className="muster-gate-note">{row.gateNote}</p>
        </div>
      </div>

      {variant === "full" ? (
        <table className="rules-table">
          <caption className="sr-only">Fail-closed safety rules behind each row</caption>
          <thead>
            <tr>
              <th scope="col">Entry</th>
              <th scope="col">Safety invariant</th>
              <th scope="col">Status</th>
              <th scope="col">Mechanism</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((item) => (
              <tr key={item.id}>
                <td className="mono">{item.name}</td>
                <td>{item.safetyRule}</td>
                <td>
                  <span className="muster-status mono" data-status={item.status}>
                    {item.statusLabel}
                  </span>
                </td>
                <td>{item.mechanism}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}

    </>
  );
}
