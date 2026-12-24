"use client";

import { useId, useReducer, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { RotateCcw, ShieldCheck, Terminal } from "lucide-react";

type RowStatus = "update" | "current" | "held" | "quiet" | "not_checked" | "removed";
type Layout = "Universal" | "Selective" | "Independent";
type TabId = "tui" | "cli" | "skills";
type Variant = "folder" | "full";

type EvidenceNode = {
  kind: "fact" | "version" | "stopped";
  label: string;
  source: string;
};

type ToolItem = {
  id: string;
  name: string;
  kind: "agent" | "program" | "unknown";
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
  holdReason?: string;
};

type RestoreEntry = {
  name: string;
  from: string;
  backup: string;
  action: "adopted" | "removed";
};

type LogEntry = {
  id: number;
  cmd?: string;
  lines: string[];
  tone?: "ok" | "warn" | "muted";
};

type MachineState = {
  tools: ToolItem[];
  restore: RestoreEntry[];
  skillLayout: Layout;
  skillApplied: boolean;
  skillAppliedLayout: Layout | null;
  cliLog: LogEntry[];
  lastNotice: string;
  dirty: boolean;
};

const INITIAL_TOOLS: ToolItem[] = [
  {
    id: "gh",
    name: "gh (GitHub CLI)",
    kind: "program",
    group: "program · winget",
    installed: "2.106.1",
    latest: "2.108.0",
    statusLabel: "update",
    status: "update",
    owner: "winget",
    path: "C:\\Program Files\\GitHub CLI\\gh.exe",
    evidence: [
      { kind: "fact", label: "Matched winget package GitHub.cli", source: "winget catalog" },
      { kind: "version", label: "2.106.1 → 2.108.0", source: "winget available upgrade" },
    ],
    actionKey: "u",
    actionVerb: "Update",
    actionPreview: "winget upgrade --id GitHub.cli --exact",
    gateTitle: "Review winget update",
    gateCommand: "winget upgrade --id GitHub.cli --exact",
    gateNote: "Muster checks what winget actually offers and shows the exact command before running.",
    safetyRule: "Preview the update",
    mechanism: "Reads winget ownership and asks for keyboard confirmation before running.",
  },
  {
    id: "codex",
    name: "codex",
    kind: "agent",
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
    gateTitle: "Review npm global update",
    gateCommand: "\"C:\\Program Files\\nodejs\\npm.cmd\" install -g @openai/codex@latest",
    gateNote: "Shows the exact global npm install command and waits for y/n before modifying PATH.",
    safetyRule: "Follow package owner",
    mechanism: "Uses npm ownership from package.json rather than guessing an updater.",
  },
  {
    id: "helm",
    name: "helm",
    kind: "program",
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
    actionPreview: "winget install --id Helm.Helm --exact (then archive old copy)",
    gateTitle: "Adopt hand-copied binary safely",
    gateCommand: "1. winget install --id Helm.Helm --exact\n2. verify new helm starts\n3. move ~\\.local\\bin\\helm.exe → restore/",
    gateNote: "Keeps the original until the managed copy starts cleanly. Run muster restore to reverse.",
    safetyRule: "Verify before moving",
    mechanism: "Confirms the new manager binary runs before moving the manual copy to restore/.",
  },
  {
    id: "fly",
    name: "fly",
    kind: "program",
    group: "program · held",
    installed: "7.11.0",
    latest: "7.12.0",
    statusLabel: "held",
    status: "held",
    owner: "itself",
    path: "~\\.local\\bin\\fly.exe",
    holdReason: "Matches Concourse server",
    evidence: [
      { kind: "fact", label: "Held in holds.toml (reason: Matches Concourse server)", source: "local hold" },
      { kind: "version", label: "7.11.0 (7.12.0 stays visible, ignored in attention count)", source: "hold active" },
    ],
    actionKey: "h",
    actionVerb: "Unhold",
    actionPreview: "muster unhold fly   # releases pin so updates can run",
    gateTitle: "Version hold active — update refused",
    gateCommand: "muster unhold fly",
    gateNote: "Updates stay blocked until you release the hold. Press h (or confirm below) to unhold fly.",
    safetyRule: "Respect version holds",
    mechanism: "Keeps pinned server-matched binaries locked while keeping newer releases visible.",
  },
  {
    id: "custom-cli",
    name: "custom-cli",
    kind: "unknown",
    group: "unknown · Go binary",
    installed: "v0.4.2",
    latest: "—",
    statusLabel: "—",
    status: "quiet",
    owner: "unknown",
    path: "~\\.local\\bin\\custom-cli.exe",
    evidence: [
      { kind: "fact", label: "Parsed embedded Go build info directly from disk", source: "never executed" },
      { kind: "stopped", label: "Stopped before network", source: "unknown Go module never sent" },
    ],
    actionKey: "x",
    actionVerb: "Remove",
    actionPreview: "move ~\\.local\\bin\\custom-cli.exe → restore/ (reversible)",
    gateTitle: "Move unidentified binary to restore/",
    gateCommand: "move ~\\.local\\bin\\custom-cli.exe → %LocalAppData%\\muster\\restore\\custom-cli.exe",
    gateNote: "Unidentified files are never launched and their module paths never leave your machine.",
    safetyRule: "Read without launching",
    mechanism: "Parses Go build metadata passively from bytes on disk; zero untrusted executions.",
  },
  {
    id: "internal-pkg",
    name: "internal-pkg",
    kind: "program",
    group: "program · private npm",
    installed: "2.1.0",
    latest: "—",
    statusLabel: "not checked",
    status: "not_checked",
    owner: "npm",
    path: "~\\AppData\\Roaming\\npm\\internal-pkg.cmd",
    evidence: [
      { kind: "fact", label: "package.json sets \"private\": true", source: "npm adapter" },
      { kind: "stopped", label: "Public registry lookup skipped", source: "privacy guard" },
    ],
    actionKey: "·",
    actionVerb: "Blocked",
    actionPreview: "private package — public registry never queried",
    gateTitle: "Private package protected",
    gateCommand: "# No network call allowed for private npm packages",
    gateNote: "Muster checks privacy flags and registry settings first so internal package names never leak.",
    safetyRule: "Keep private names local",
    mechanism: "Skips public npm/PyPI lookups for private packages and internal registries.",
  },
];

const LAYOUTS = {
  Universal: {
    master: "~/.agents/skills/pr-checklist",
    claude: "Link to master",
    codex: "Reads directly",
    note: "Convenient shared location — Pi and OpenCode may also auto-discover this folder.",
  },
  Selective: {
    master: "%LocalAppData%/muster/skills/pr-checklist",
    claude: "Link to master",
    codex: "Link to master",
    note: "Links only the personal folders you select. OpenCode may still read Claude’s folder.",
  },
  Independent: {
    master: "Keep both personal folders separate",
    claude: "Own copy",
    codex: "Own copy",
    note: "Editing one agent’s copy leaves the other untouched. No migration needed.",
  },
} as const;

function makeInitialState(): MachineState {
  return {
    tools: INITIAL_TOOLS.map((t) => ({ ...t, evidence: t.evidence.map((e) => ({ ...e })) })),
    restore: [],
    skillLayout: "Universal",
    skillApplied: false,
    skillAppliedLayout: null,
    cliLog: [
      {
        id: 1,
        lines: [
          "Muster 0.5.0 simulated workstation (Windows 11 + Ubuntu WSL).",
          "Try a quick command below, or type `muster list --kind agents`, `muster update gh`, `muster unhold fly`, or `help`.",
        ],
        tone: "muted",
      },
    ],
    lastNotice: "",
    dirty: false,
  };
}

type Action =
  | { type: "UPDATE_TOOL"; id: string; source: "tui" | "cli" }
  | { type: "ADOPT_TOOL"; id: string; source: "tui" | "cli" }
  | { type: "TOGGLE_HOLD"; id: string; hold: boolean; source: "tui" | "cli" }
  | { type: "REMOVE_TOOL"; id: string; source: "tui" | "cli" }
  | { type: "RESTORE_ALL"; source: "tui" | "cli" }
  | { type: "SET_LAYOUT"; layout: Layout }
  | { type: "CENTRALIZE_SKILL"; layout: Layout; source: "tui" | "cli" }
  | { type: "UNDO_SKILL"; source: "tui" | "cli" }
  | { type: "LOG"; cmd?: string; lines: string[]; tone?: "ok" | "warn" | "muted" }
  | { type: "CLEAR_LOG" }
  | { type: "RESET" };

function appendLog(state: MachineState, entry: Omit<LogEntry, "id">): LogEntry[] {
  const nextId = (state.cliLog[state.cliLog.length - 1]?.id ?? 0) + 1;
  return [...state.cliLog, { id: nextId, ...entry }].slice(-14);
}

function reducer(state: MachineState, action: Action): MachineState {
  switch (action.type) {
    case "RESET":
      return makeInitialState();

    case "CLEAR_LOG":
      return {
        ...state,
        cliLog: [{ id: 1, lines: ["Terminal cleared. Type `help` for available Muster commands."], tone: "muted" }],
      };

    case "LOG":
      return { ...state, cliLog: appendLog(state, action) };

    case "SET_LAYOUT":
      return { ...state, skillLayout: action.layout };

    case "UPDATE_TOOL": {
      const target = state.tools.find((t) => t.id === action.id);
      if (!target) return state;
      if (target.status === "held") {
        const msg = `Refused: ${target.id} is held (${target.holdReason ?? "pinned"}). Run \`muster unhold ${target.id}\` first.`;
        return {
          ...state,
          lastNotice: msg,
          cliLog:
            action.source === "cli"
              ? appendLog(state, { cmd: `muster update ${target.id}`, lines: [msg], tone: "warn" })
              : state.cliLog,
        };
      }
      if (target.status !== "update") {
        const msg = `${target.id} is already up to date (${target.installed}).`;
        return {
          ...state,
          lastNotice: msg,
          cliLog:
            action.source === "cli"
              ? appendLog(state, { cmd: `muster update ${target.id}`, lines: [msg], tone: "muted" })
              : state.cliLog,
        };
      }
      const prevVer = target.installed;
      const nextVer = target.latest;
      const tools = state.tools.map((t) =>
        t.id !== target.id
          ? t
          : {
              ...t,
              installed: nextVer,
              status: "current" as const,
              statusLabel: "current",
              actionKey: "·",
              actionVerb: "Current",
              actionPreview: `up to date (${nextVer})`,
              gateTitle: `${t.name} is up to date`,
              gateCommand: `# Already at ${nextVer}`,
              gateNote: `Updated from ${prevVer} to ${nextVer} via ${t.owner}.`,
              evidence: [
                t.evidence[0],
                { kind: "version" as const, label: `${nextVer} (updated from ${prevVer})`, source: `${t.owner} verified` },
              ],
            },
      );
      const notice = `Updated ${target.id}: ${prevVer} → ${nextVer} via ${target.owner}.`;
      return {
        ...state,
        tools,
        dirty: true,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? `muster update ${target.id}` : `[TUI u → y] ${target.actionPreview}`,
          lines: [`Running: ${target.actionPreview}`, `✓ ${notice}`],
          tone: "ok",
        }),
      };
    }

    case "ADOPT_TOOL": {
      const target = state.tools.find((t) => t.id === action.id);
      if (!target || target.owner !== "hand-copied") return state;
      const prevVer = target.installed;
      const nextVer = target.latest;
      const tools = state.tools.map((t) =>
        t.id !== target.id
          ? t
          : {
              ...t,
              group: "program · winget",
              owner: "winget",
              installed: nextVer,
              path: "C:\\Program Files\\Helm\\helm.exe",
              status: "current" as const,
              statusLabel: "current",
              actionKey: "·",
              actionVerb: "Adopted",
              actionPreview: `managed by winget (${nextVer}) · old binary saved in restore/`,
              gateTitle: "Adopted by winget",
              gateCommand: "muster restore   # recovers previous ~\\.local\\bin\\helm.exe",
              gateNote: "Verified new winget binary started cleanly before archiving your manual copy to restore/.",
              evidence: [
                { kind: "fact" as const, label: "Adopted into winget (Helm.Helm)", source: "verified startup" },
                { kind: "version" as const, label: `${nextVer} (previous ${prevVer} saved in restore/)`, source: "reversible" },
              ],
            },
      );
      const restore = [
        ...state.restore,
        { name: "helm.exe", from: "~\\.local\\bin\\helm.exe", backup: "%LocalAppData%\\muster\\restore\\helm.exe", action: "adopted" as const },
      ];
      const notice = `Adopted helm via winget (${prevVer} → ${nextVer}). Old binary moved to restore/.`;
      return {
        ...state,
        tools,
        restore,
        dirty: true,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? "muster adopt helm" : "[TUI a → y] adopt helm via winget",
          lines: [
            "1. winget install --id Helm.Helm --exact  [ok]",
            "2. verified new helm binary starts        [ok]",
            "3. moved ~\\.local\\bin\\helm.exe → restore/",
            "✓ Adoption complete. Run `muster restore` to undo.",
          ],
          tone: "ok",
        }),
      };
    }

    case "TOGGLE_HOLD": {
      const target = state.tools.find((t) => t.id === action.id);
      if (!target) return state;
      const tools = state.tools.map((t) => {
        if (t.id !== target.id) return t;
        if (action.hold) {
          return {
            ...t,
            group: "program · held",
            status: "held" as const,
            statusLabel: "held",
            actionKey: "h",
            actionVerb: "Unhold",
            actionPreview: `muster unhold ${t.id}   # releases pin so updates can run`,
            gateTitle: "Version hold active — update refused",
            gateCommand: `muster unhold ${t.id}`,
            gateNote: "Updates stay blocked until you release the hold.",
            evidence: [
              { kind: "fact" as const, label: "Held in holds.toml (reason: Matches Concourse server)", source: "local hold" },
              { kind: "version" as const, label: `${t.installed} (${t.latest} stays visible, ignored in attention count)`, source: "hold active" },
            ],
          };
        }
        const needsUpdate = t.latest !== "—" && t.installed !== t.latest;
        return {
          ...t,
          group: "program · self-updater",
          status: needsUpdate ? ("update" as const) : ("current" as const),
          statusLabel: needsUpdate ? "update" : "current",
          actionKey: needsUpdate ? "u" : "·",
          actionVerb: needsUpdate ? "Update" : "Current",
          actionPreview: needsUpdate ? `fly sync -t main  (${t.installed} → ${t.latest})` : `up to date (${t.installed})`,
          gateTitle: needsUpdate ? "Hold released — ready to update" : "Hold released",
          gateCommand: needsUpdate ? "fly sync -t main" : `# ${t.id} is current`,
          gateNote: "Hold removed from holds.toml. You can now preview and confirm the update.",
          evidence: [
            { kind: "fact" as const, label: "Hold released from holds.toml", source: "local config" },
            { kind: "version" as const, label: `${t.installed} → ${t.latest}`, source: "Concourse target release" },
          ],
        };
      });
      const notice = action.hold
        ? `Held ${target.id} at ${target.installed}. Updates are blocked.`
        : `Released hold on ${target.id}. Update ${target.installed} → ${target.latest} is now unlocked.`;
      return {
        ...state,
        tools,
        dirty: true,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? `muster ${action.hold ? "hold" : "unhold"} ${target.id}` : `[TUI h] ${action.hold ? "hold" : "unhold"} ${target.id}`,
          lines: [`✓ ${notice}`],
          tone: "ok",
        }),
      };
    }

    case "REMOVE_TOOL": {
      const target = state.tools.find((t) => t.id === action.id);
      if (!target || target.status === "removed") return state;
      const tools = state.tools.map((t) =>
        t.id !== target.id
          ? t
          : {
              ...t,
              status: "removed" as const,
              statusLabel: "in restore/",
              actionKey: "r",
              actionVerb: "Restore",
              actionPreview: "muster restore   # moves file back to ~\\.local\\bin",
              gateTitle: "Saved in restore folder",
              gateCommand: "muster restore",
              gateNote: "Moved aside reversibly without executing the file. Run restore to put it back.",
            },
      );
      const restore = [
        ...state.restore,
        {
          name: `${target.id}.exe`,
          from: target.path,
          backup: `%LocalAppData%\\muster\\restore\\${target.id}.exe`,
          action: "removed" as const,
        },
      ];
      const notice = `Moved ${target.id} to restore/ (never executed). Run \`muster restore\` to undo.`;
      return {
        ...state,
        tools,
        restore,
        dirty: true,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? `muster remove ${target.id}` : `[TUI x → y] move ${target.id} to restore/`,
          lines: [`✓ ${notice}`],
          tone: "ok",
        }),
      };
    }

    case "RESTORE_ALL": {
      if (!state.restore.length) {
        return {
          ...state,
          lastNotice: "Restore folder is empty — nothing to recover.",
          cliLog: appendLog(state, {
            cmd: action.source === "cli" ? "muster restore" : "[TUI r] restore",
            lines: ["No files waiting in %LocalAppData%\\muster\\restore\\."],
            tone: "muted",
          }),
        };
      }
      const restoredNames = state.restore.map((r) => r.name);
      const tools = state.tools.map((t) => {
        const orig = INITIAL_TOOLS.find((o) => o.id === t.id);
        if (!orig) return t;
        if (restoredNames.includes(`${t.id}.exe`)) {
          return { ...orig, evidence: orig.evidence.map((e) => ({ ...e })) };
        }
        return t;
      });
      const notice = `Restored ${restoredNames.join(", ")} from restore/ back to original PATH locations.`;
      return {
        ...state,
        tools,
        restore: [],
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? "muster restore" : "[TUI r] muster restore",
          lines: state.restore.map((r) => `↩ Restored ${r.name} → ${r.from}`),
          tone: "ok",
        }),
      };
    }

    case "CENTRALIZE_SKILL": {
      if (action.layout === "Independent") return state;
      const notice = `Centralized pr-checklist (${action.layout}) → ${LAYOUTS[action.layout].master}. Ubuntu WSL copy left separate.`;
      return {
        ...state,
        skillLayout: action.layout,
        skillApplied: true,
        skillAppliedLayout: action.layout,
        dirty: true,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? `muster skills centralize pr-checklist` : `[Skills] centralize pr-checklist (${action.layout})`,
          lines: [
            `master: ${LAYOUTS[action.layout].master}`,
            `Claude Code: ${LAYOUTS[action.layout].claude} · Codex: ${LAYOUTS[action.layout].codex}`,
            "Ubuntu WSL: unchanged (local edit preserved)",
            "✓ Journal written. Run `muster skills undo` to restore both originals.",
          ],
          tone: "ok",
        }),
      };
    }

    case "UNDO_SKILL": {
      if (!state.skillApplied) return state;
      const notice = "Undid pr-checklist migration. Restored both original Windows copies from journal.";
      return {
        ...state,
        skillApplied: false,
        skillAppliedLayout: null,
        lastNotice: notice,
        cliLog: appendLog(state, {
          cmd: action.source === "cli" ? "muster skills undo" : "[Skills] undo migration",
          lines: ["Verified master unchanged since migration.", "↩ Restored Claude Code and Codex original skill folders."],
          tone: "ok",
        }),
      };
    }

    default:
      return state;
  }
}

const QUICK_COMMANDS = [
  "muster list --kind agents",
  "muster update gh",
  "muster unhold fly",
  "muster adopt helm",
  "muster skills show pr-checklist",
  "muster skills centralize pr-checklist --dry-run",
  "muster restore",
] as const;

const TABS: { id: TabId; label: string }[] = [
  { id: "tui", label: "CLI tools (TUI)" },
  { id: "cli", label: "Terminal (CLI)" },
  { id: "skills", label: "Agent skills (v0.5.0)" },
];

export function MusterTuiDemo({ variant = "folder" }: { variant?: Variant }) {
  const [tab, setTab] = useState<TabId>("tui");
  const [state, dispatch] = useReducer(reducer, undefined, makeInitialState);
  const [selectedId, setSelectedId] = useState("gh");
  const [attentionOnly, setAttentionOnly] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [diffOpen, setDiffOpen] = useState(false);
  const [cmdInput, setCmdInput] = useState("");
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cliLogRef = useRef<HTMLDivElement>(null);

  const visibleTools = attentionOnly
    ? state.tools.filter((t) => t.status === "update" || t.status === "not_checked")
    : state.tools;
  const activeTool =
    visibleTools.find((t) => t.id === selectedId) ?? visibleTools[0] ?? state.tools[0];

  function selectTab(next: TabId) {
    setTab(next);
  }

  function onTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = TABS.findIndex((t) => t.id === tab);
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TABS.length - 1;
    else return;
    e.preventDefault();
    setTab(TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  }

  function confirmToolAction(tool: ToolItem) {
    if (tool.status === "update" && tool.actionKey === "u") {
      dispatch({ type: "UPDATE_TOOL", id: tool.id, source: "tui" });
      setGateOpen(false);
    } else if (tool.status === "update" && tool.actionKey === "a") {
      dispatch({ type: "ADOPT_TOOL", id: tool.id, source: "tui" });
      setGateOpen(false);
    } else if (tool.status === "held") {
      dispatch({ type: "TOGGLE_HOLD", id: tool.id, hold: false, source: "tui" });
      setGateOpen(false);
    } else if (tool.actionKey === "x" && tool.status !== "removed") {
      dispatch({ type: "REMOVE_TOOL", id: tool.id, source: "tui" });
      setGateOpen(false);
    } else if (tool.status === "removed") {
      dispatch({ type: "RESTORE_ALL", source: "tui" });
      setGateOpen(false);
    }
  }

  function onTuiKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowDown" || e.key === "j") {
      e.preventDefault();
      const idx = visibleTools.findIndex((t) => t.id === activeTool.id);
      const next = visibleTools[(idx + 1) % visibleTools.length];
      if (next) {
        setSelectedId(next.id);
        setGateOpen(false);
      }
    } else if (e.key === "ArrowUp" || e.key === "k") {
      e.preventDefault();
      const idx = visibleTools.findIndex((t) => t.id === activeTool.id);
      const next = visibleTools[(idx - 1 + visibleTools.length) % visibleTools.length];
      if (next) {
        setSelectedId(next.id);
        setGateOpen(false);
      }
    } else if (e.key === "!") {
      e.preventDefault();
      setAttentionOnly((v) => !v);
    } else if (e.key === "h" && activeTool.id === "fly") {
      e.preventDefault();
      dispatch({ type: "TOGGLE_HOLD", id: "fly", hold: activeTool.status !== "held", source: "tui" });
      setGateOpen(false);
    } else if ((e.key === "u" || e.key === "a" || e.key === "x") && activeTool.actionKey !== "·") {
      e.preventDefault();
      setGateOpen(true);
    } else if (e.key === "y" && gateOpen) {
      e.preventDefault();
      confirmToolAction(activeTool);
    } else if (e.key === "n" && gateOpen) {
      e.preventDefault();
      setGateOpen(false);
    } else if (e.key === "r" && state.restore.length > 0) {
      e.preventDefault();
      dispatch({ type: "RESTORE_ALL", source: "tui" });
    }
  }

  function runCliCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const normalized = trimmed.replace(/^\$\s*/, "");
    const parts = normalized.split(/\s+/);
    const cmd = parts[0] === "muster" ? parts.slice(1) : parts;
    const head = (cmd[0] || "").toLowerCase();

    if (head === "clear") {
      dispatch({ type: "CLEAR_LOG" });
      return;
    }
    if (head === "reset") {
      dispatch({ type: "RESET" });
      return;
    }
    if (head === "help" || head === "--help" || head === "-h") {
      dispatch({
        type: "LOG",
        cmd: normalized,
        lines: [
          "Supported sandbox commands (shares live state with the TUI & Skills tabs):",
          "  muster list [--kind agents|skills]",
          "  muster update <gh|codex|fly>",
          "  muster adopt helm",
          "  muster hold fly  |  muster unhold fly",
          "  muster remove custom-cli  |  muster restore",
          "  muster skills show pr-checklist",
          "  muster skills centralize pr-checklist [--dry-run]",
          "  muster skills undo  |  reset  |  clear",
        ],
        tone: "muted",
      });
      return;
    }

    if (head === "list") {
      const kindIdx = cmd.indexOf("--kind");
      const kind = kindIdx >= 0 ? cmd[kindIdx + 1] : undefined;
      if (kind === "skills") {
        dispatch({
          type: "LOG",
          cmd: normalized,
          lines: [
            "SKILL          WINDOWS                    WSL (Ubuntu)",
            `pr-checklist   ${state.skillApplied ? `centralized (${state.skillAppliedLayout})` : "2 identical copies"}        1 edited copy (line 5 differs)`,
          ],
          tone: "ok",
        });
        return;
      }
      const rows = kind === "agents" ? state.tools.filter((t) => t.kind === "agent") : state.tools;
      dispatch({
        type: "LOG",
        cmd: normalized,
        lines: [
          "NAME             INSTALLED  LATEST   STATUS       OWNER",
          ...rows.map(
            (t) =>
              `${t.id.padEnd(16)} ${t.installed.padEnd(10)} ${t.latest.padEnd(8)} ${t.statusLabel.padEnd(12)} ${t.owner}`,
          ),
        ],
        tone: "ok",
      });
      return;
    }

    if (head === "update") {
      const targetId = (cmd[1] || "").toLowerCase();
      const found = state.tools.find((t) => t.id === targetId);
      if (!found) {
        dispatch({
          type: "LOG",
          cmd: normalized,
          lines: [`Unknown tool "${targetId || "(missing)"}". Try: muster update gh | codex | fly`],
          tone: "warn",
        });
        return;
      }
      if (found.owner === "hand-copied") {
        dispatch({
          type: "LOG",
          cmd: normalized,
          lines: [`${found.id} is hand-copied (~\\.local\\bin\\helm.exe). Run \`muster adopt helm\` to manage it via winget.`],
          tone: "warn",
        });
        return;
      }
      if (found.owner === "unknown" || found.status === "not_checked") {
        dispatch({
          type: "LOG",
          cmd: normalized,
          lines: [`Refused: ${found.id} (${found.safetyRule}). ${found.gateNote}`],
          tone: "warn",
        });
        return;
      }
      dispatch({ type: "UPDATE_TOOL", id: found.id, source: "cli" });
      return;
    }

    if (head === "adopt") {
      const targetId = (cmd[1] || "").toLowerCase();
      if (targetId === "helm") {
        const helm = state.tools.find((t) => t.id === "helm");
        if (helm?.owner === "winget") {
          dispatch({ type: "LOG", cmd: normalized, lines: ["helm is already adopted by winget."], tone: "muted" });
        } else {
          dispatch({ type: "ADOPT_TOOL", id: "helm", source: "cli" });
        }
        return;
      }
      dispatch({ type: "LOG", cmd: normalized, lines: ["Only hand-copied `helm` can be adopted here. Try `muster adopt helm`."], tone: "warn" });
      return;
    }

    if (head === "hold" || head === "unhold") {
      const targetId = (cmd[1] || "").toLowerCase();
      if (targetId === "fly") {
        dispatch({ type: "TOGGLE_HOLD", id: "fly", hold: head === "hold", source: "cli" });
        return;
      }
      dispatch({ type: "LOG", cmd: normalized, lines: [`Try \`muster ${head} fly\`.`], tone: "warn" });
      return;
    }

    if (head === "remove") {
      const targetId = (cmd[1] || "").toLowerCase();
      if (targetId === "custom-cli") {
        dispatch({ type: "REMOVE_TOOL", id: "custom-cli", source: "cli" });
        return;
      }
      dispatch({ type: "LOG", cmd: normalized, lines: ["Try `muster remove custom-cli` to move the unknown binary to restore/."], tone: "warn" });
      return;
    }

    if (head === "restore") {
      dispatch({ type: "RESTORE_ALL", source: "cli" });
      return;
    }

    if (head === "skills") {
      const sub = (cmd[1] || "").toLowerCase();
      if (sub === "show") {
        dispatch({
          type: "LOG",
          cmd: normalized,
          lines: [
            "pr-checklist · Windows + Ubuntu WSL comparison",
            `  Windows (Claude Code & Codex): ${state.skillApplied ? `centralized (${state.skillAppliedLayout})` : "2 identical copies"}`,
            "  SKILL.md line 5 (Windows): Run unit tests before pushing.",
            "  SKILL.md line 5 (Ubuntu):  Run unit + integration tests before pushing.",
            "  Note: Windows layouts never overwrite Ubuntu WSL edits.",
          ],
          tone: "ok",
        });
        return;
      }
      if (sub === "centralize") {
        const dryRun = cmd.includes("--dry-run");
        const layout = state.skillLayout === "Independent" ? "Universal" : state.skillLayout;
        if (dryRun) {
          dispatch({
            type: "LOG",
            cmd: normalized,
            lines: [
              `Dry run (${layout}): nothing was changed.`,
              `  master: ${LAYOUTS[layout].master}`,
              `  Claude Code: ${LAYOUTS[layout].claude} · Codex: ${LAYOUTS[layout].codex}`,
              "  Ubuntu WSL: untouched (separate filesystem boundary)",
              "Run without --dry-run to apply in this sandbox.",
            ],
            tone: "muted",
          });
        } else {
          dispatch({ type: "CENTRALIZE_SKILL", layout, source: "cli" });
        }
        return;
      }
      if (sub === "undo") {
        if (!state.skillApplied) {
          dispatch({ type: "LOG", cmd: normalized, lines: ["No active skill migration to undo."], tone: "muted" });
        } else {
          dispatch({ type: "UNDO_SKILL", source: "cli" });
        }
        return;
      }
    }

    dispatch({
      type: "LOG",
      cmd: normalized,
      lines: [`Unrecognized command "${normalized}". Type \`help\` or click one of the preset commands above.`],
      tone: "warn",
    });
  }

  function handleCliSubmit(e: FormEvent) {
    e.preventDefault();
    runCliCommand(cmdInput);
    setCmdInput("");
    requestAnimationFrame(() => {
      if (cliLogRef.current) cliLogRef.current.scrollTop = cliLogRef.current.scrollHeight;
    });
  }

  const actionable = activeTool.actionKey !== "·";
  const plan = LAYOUTS[state.skillLayout];
  const independent = state.skillLayout === "Independent";

  return (
    <div className="demo muster-demo" data-ui="muster-playground" data-variant={variant}>
      <div className="muster-switch-bar">
        <div
          className="muster-tablist"
          role="tablist"
          aria-label="Muster interactive sandbox views"
          onKeyDown={onTabKeyDown}
        >
          {TABS.map((t, i) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={uid + "-tab-" + t.id}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => selectTab(t.id)}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        {state.dirty ? (
          <button
            type="button"
            className="chip-btn chip-btn--quiet muster-reset-btn"
            onClick={() => {
              dispatch({ type: "RESET" });
              setSelectedId("gh");
              setAttentionOnly(false);
              setGateOpen(false);
            }}
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset machine
          </button>
        ) : (
          <span className="muster-sim-tag mono">Shared sandbox state</span>
        )}
      </div>

      {/* Tab 1: Interactive TUI (default) */}
      <div
        role="tabpanel"
        aria-labelledby={uid + "-tab-tui"}
        hidden={tab !== "tui"}
        className="muster-panel"
      >
        <div className="muster-panel-in">
          <div className="muster-challenge">
            <p className="demo-prompt">
              One tool below refuses to update (<code>fly</code>) and one can’t be executed (<code>custom-cli</code>).
              Click rows or use <kbd>↑</kbd>/<kbd>↓</kbd>, <kbd>u</kbd>, <kbd>a</kbd>, <kbd>h</kbd>, <kbd>!</kbd> when focused.
            </p>
            <div className="muster-toolbar">
              <button
                type="button"
                className="chip-btn muster-gate-btn"
                aria-pressed={attentionOnly}
                onClick={() => setAttentionOnly((v) => !v)}
              >
                ! {attentionOnly ? "Showing attention only" : "Attention only"}
              </button>
              {state.restore.length > 0 ? (
                <button
                  type="button"
                  className="chip-btn muster-gate-btn"
                  onClick={() => dispatch({ type: "RESTORE_ALL", source: "tui" })}
                >
                  r Restore ({state.restore.length})
                </button>
              ) : null}
            </div>
          </div>

          <div
            className="muster-screen"
            role="region"
            aria-label="Muster interactive terminal inventory"
            tabIndex={0}
            onKeyDown={onTuiKeyDown}
          >
            <div className="muster-bar mono" aria-hidden="true">
              <span className="muster-bar-brand">
                <Terminal size={13} strokeWidth={1.75} />
                muster
              </span>
              <span className="muster-bar-meta">
                Windows · {visibleTools.length}/{state.tools.length} tools
                {state.restore.length ? ` · ${state.restore.length} in restore/` : ""}
              </span>
            </div>

            <div className="muster-cols mono" aria-hidden="true">
              <span>NAME</span>
              <span>INSTALLED</span>
              <span>LATEST</span>
              <span>STATUS</span>
              <span>OWNER</span>
            </div>

            <div className="muster-list" role="group" aria-label="Choose a PATH entry to inspect">
              {visibleTools.map((item) => {
                const active = activeTool.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="muster-row mono"
                    aria-pressed={active}
                    data-status={item.status}
                    onClick={() => {
                      setSelectedId(item.id);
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
              <span className="muster-record-tab mono">{activeTool.name}</span>
              <span className="muster-record-kind mono">{activeTool.group}</span>
              <span className="muster-record-path mono">{activeTool.path}</span>
            </div>

            <ul className="muster-evidence mono" aria-label="Evidence trail">
              {activeTool.evidence.map((ev) => (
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
                <strong>{activeTool.actionKey}</strong>
                <span>{activeTool.actionVerb}</span>
                <code>{activeTool.actionPreview}</code>
              </span>
              <button
                type="button"
                className="chip-btn muster-gate-btn"
                aria-expanded={gateOpen}
                onClick={() => setGateOpen((v) => !v)}
              >
                <ShieldCheck size={14} aria-hidden="true" />
                {gateOpen ? "Hide details" : actionable ? "Preview action" : "Why blocked?"}
              </button>
            </div>

            <div className="muster-gate" hidden={!gateOpen}>
              <div className="muster-gate-head mono">
                <span>{activeTool.gateTitle}</span>
                {actionable ? (
                  <span className="muster-gate-keys">
                    <strong>y</strong> confirm · <strong>n</strong> cancel
                  </span>
                ) : null}
              </div>
              <pre className="muster-gate-cmd mono" tabIndex={0}>
                {activeTool.gateCommand}
              </pre>
              <p className="muster-gate-note">{activeTool.gateNote}</p>
              {actionable ? (
                <div className="muster-gate-buttons">
                  <button
                    type="button"
                    className="chip-btn chip-btn--accent muster-gate-btn"
                    onClick={() => confirmToolAction(activeTool)}
                  >
                    y · Confirm {activeTool.actionVerb.toLowerCase()}
                  </button>
                  <button
                    type="button"
                    className="chip-btn muster-gate-btn"
                    onClick={() => setGateOpen(false)}
                  >
                    n · Cancel
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {state.lastNotice ? (
            <p className="muster-notice mono" role="status">
              {state.lastNotice}
            </p>
          ) : null}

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
                {state.tools.map((item) => (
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
        </div>
      </div>

      {/* Tab 2: Live simulated CLI terminal sharing state with the TUI */}
      <div
        role="tabpanel"
        aria-labelledby={uid + "-tab-cli"}
        hidden={tab !== "cli"}
        className="muster-panel"
      >
        <div className="muster-panel-in">
          <p className="demo-prompt">
            Click a command or type your own — actions here update the TUI and Skills tabs live:
          </p>
          <div className="pill-row muster-cmd-chips" role="group" aria-label="Preset Muster CLI commands">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="pill mono"
                onClick={() => {
                  runCliCommand(cmd);
                  requestAnimationFrame(() => {
                    if (cliLogRef.current) cliLogRef.current.scrollTop = cliLogRef.current.scrollHeight;
                  });
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
          <div className="muster-terminal">
            <div className="muster-bar mono" aria-hidden="true">
              <span className="muster-bar-brand">
                <Terminal size={13} strokeWidth={1.75} />
                pwsh · muster CLI sandbox
              </span>
              <span className="muster-bar-meta">client-side · zero server cost</span>
            </div>
            <div
              ref={cliLogRef}
              className="muster-cli-log mono"
              role="log"
              aria-live="polite"
              data-lenis-prevent
            >
              {state.cliLog.map((entry) => (
                <div key={entry.id} className="muster-cli-entry" data-tone={entry.tone}>
                  {entry.cmd ? <div className="muster-cli-cmd">$ {entry.cmd}</div> : null}
                  {entry.lines.map((line, idx) => (
                    <div key={idx} className="muster-cli-line">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <form className="muster-cli-form mono" onSubmit={handleCliSubmit}>
              <label htmlFor={uid + "-cli-in"} className="sr-only">
                Run a Muster CLI command
              </label>
              <span className="muster-cli-prompt" aria-hidden="true">
                $
              </span>
              <input
                id={uid + "-cli-in"}
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder="muster update gh (or type help)"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="chip-btn muster-gate-btn">
                Run
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Tab 3: Agent skills comparison & centralization (v0.5.0) */}
      <div
        role="tabpanel"
        aria-labelledby={uid + "-tab-skills"}
        hidden={tab !== "skills"}
        className="muster-panel"
      >
        <div className="muster-panel-in muster-skills">
          <p className="demo-prompt">
            Compare the same AI coding skill across Claude Code, Codex and Ubuntu WSL before choosing how to share it:
          </p>
          <div className="muster-skill-heading">
            <strong>pr-checklist</strong>
            <span>
              {state.skillApplied
                ? `Windows · centralized (${state.skillAppliedLayout})`
                : "Windows · two identical copies"}
            </span>
          </div>
          <div className="muster-choice" role="group" aria-label="Choose a Windows skill layout">
            {(Object.keys(LAYOUTS) as Layout[]).map((key) => (
              <button
                type="button"
                key={key}
                aria-pressed={key === state.skillLayout}
                disabled={state.skillApplied}
                onClick={() => dispatch({ type: "SET_LAYOUT", layout: key })}
              >
                {key}
              </button>
            ))}
          </div>
          <div className="muster-plan" aria-live="polite">
            <div>
              <span>
                {independent
                  ? "Independent"
                  : state.skillApplied
                    ? "Simulated master"
                    : "Proposed master"}
              </span>
              <code>{plan.master}</code>
            </div>
            <dl>
              <div>
                <dt>Claude Code</dt>
                <dd>{plan.claude}</dd>
              </div>
              <div>
                <dt>Codex</dt>
                <dd>{plan.codex}</dd>
              </div>
            </dl>
            <p>
              {state.skillApplied
                ? "Both Windows agents now read one shared master. Undo restores the two originals from the journal."
                : plan.note}
            </p>
          </div>
          <div className="muster-skill-actions">
            <button
              type="button"
              className="chip-btn"
              aria-expanded={diffOpen}
              onClick={() => setDiffOpen((v) => !v)}
            >
              {diffOpen ? "Hide WSL diff" : "Compare WSL edit"}
            </button>
            {!independent ? (
              <button
                type="button"
                className="chip-btn muster-apply"
                onClick={() =>
                  state.skillApplied
                    ? dispatch({ type: "UNDO_SKILL", source: "tui" })
                    : dispatch({ type: "CENTRALIZE_SKILL", layout: state.skillLayout, source: "tui" })
                }
              >
                {state.skillApplied ? "Undo migration" : "Simulate centralization"}
              </button>
            ) : null}
          </div>
          {diffOpen ? (
            <div className="muster-diff">
              <strong>SKILL.md · line 5</strong>
              <p>
                <span>Windows</span> Run unit tests before pushing.
              </p>
              <p>
                <span>Ubuntu</span> Run unit + integration tests before pushing.
              </p>
              <small>The Ubuntu WSL copy stays separate under every Windows layout unless you edit it inside WSL.</small>
            </div>
          ) : null}
        </div>
      </div>

      <p className="demo-note">
        Interactive browser simulation of Muster 0.5.0 using fictional files and versions — runs locally in your browser with no external commands.
      </p>
    </div>
  );
}
