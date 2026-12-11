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
    gateNote: "Shows the exact full-path command and waits for y / n. Never elevates with admin or sudo.",
    safetyRule: "Confirm every mutation",
    mechanism: "Manager adapter reads package.json; updates run through npm only after y/n confirmation.",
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
    gateTitle: "Adopt safely with rollback",
    gateCommand: "1. winget install --id Helm.Helm --exact  2. verify new binary starts  3. move old copy → restore/",
    gateNote: "If the manager fails or the new copy does not start, the hand copy stays untouched; muster restore undoes the move.",
    safetyRule: "Reversible adoption & removal",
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
    gateNote: "Held rows stay plain text and quiet so server-pinned tools never create alert fatigue.",
    safetyRule: "Quiet normal & held states",
    mechanism: "Server-pinned binaries stay visible with their latest release while blocking accidental updates.",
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
    gateTitle: "Move aside instead of deleting",
    gateCommand: "move ~\\.local\\bin\\custom-cli.exe → %LocalAppData%\\muster\\restore\\",
    gateNote: "Unidentified files are never run and their Go module paths never leave the machine.",
    safetyRule: "Zero untrusted execution",
    mechanism: "Reads Go build metadata passively from bytes on disk; never executes unidentified binaries.",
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
      { kind: "stopped", label: "Public registry lookup skipped", source: "no private names leave machine" },
    ],
    actionKey: "·",
    actionVerb: "Blocked",
    actionPreview: "private package — public registry never queried",
    gateTitle: "Network privacy boundary",
    gateCommand: "Skipped GET https://registry.npmjs.org/internal-pkg  (\"private\": true)",
    gateNote: "Private npm package names and unknown Go module paths are never sent to public registries.",
    safetyRule: "Zero private-name leakage",
    mechanism: "Skips public lookups for \"private\": true packages and queries scoped private registries only.",
  },
];

/** Interactive browser trace of Muster's PATH roll-call TUI and fail-closed safety gates. */
export function MusterTuiDemo({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [selected, setSelected] = useState(0);
  const [gateOpen, setGateOpen] = useState(variant === "full");
  const row = ROWS[selected];

  return (
    <div className="demo muster-demo" data-ui="muster-roll-call" data-variant={variant}>
      <div className="demo-head">
        <span className="demo-kicker">Live roll-call inspector</span>
        <span className="demo-badge mono">0 untrusted execs · read-only</span>
      </div>

      <div className="muster-screen" role="region" aria-label="Muster terminal list">
        <div className="muster-bar mono" aria-hidden="true">
          <span className="muster-bar-brand">
            <Terminal size={13} strokeWidth={1.75} />
            muster
          </span>
          <span className="muster-bar-meta">windows · 5 rows · 3 need attention</span>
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
                onClick={() => setSelected(i)}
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
            {gateOpen ? "Hide confirm gate" : "Inspect confirm gate"}
          </button>
        </div>

        <div
          id={"muster-gate-" + variant}
          className="muster-gate"
          hidden={!gateOpen}
        >
          <div className="muster-gate-head mono">
            <span>{row.gateTitle}</span>
            <span className="muster-gate-keys">
              <strong>y</strong> confirm · <strong>n</strong> cancel
            </span>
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

      <p className="demo-note">
        Simulated in your browser from Muster&rsquo;s fixture scenarios and Jig-workbench palette: normal and held states stay plain, amber marks rows that need a decision, and dashed borders mark waiting gates.
      </p>
    </div>
  );
}
