// Single source of truth for every word on the site.
// Every claim traces to resume/resume.json or a public ClawdBuilder repository.
// Run: node ../scout/claims-check.mjs src/lib/content.ts

export type RoleTrack = "all" | "backend" | "ai" | "fde";

export const person = {
  name: "Mriganka Mondal",
  role: "Software Engineer",
  email: "mriganka.mondal.dev@gmail.com",
  mailto:
    "mailto:mriganka.mondal.dev@gmail.com?subject=Engineering%20Role%20%E2%80%94%20Mriganka%20Mondal",
  phone: "+91 75969 43998",
  phoneHref: "tel:+917596943998",
  github: "https://github.com/ClawdBuilder",
  githubLabel: "github.com/ClawdBuilder",
  githubReposLine: "jig-next · muster · herdr-wheelhouse · jig-bedrock",
  linkedin: "https://www.linkedin.com/in/dev-mriganka/",
  linkedinLabel: "linkedin.com/in/dev-mriganka",
  location: "Kolkata, India",
  availability: "Open to relocation & remote",
  employer: "Noduco Software (Client: Vonage) · Feb 2023 – Present",
  education:
    "BBA, Amrita Vishwa Vidyapeetham (2024) · Diploma in Computer Science, Central Calcutta Polytechnic (2021)",
  resumes: {
    backend: "/Mriganka-Mondal-Resume-Backend-SWE.pdf",
    appliedAi: "/Mriganka-Mondal-Resume-Applied-AI.pdf",
    fde: "/Mriganka-Mondal-Resume-FDE.pdf",
  },
};

export const resumeOptions: {
  id: Exclude<RoleTrack, "all">;
  label: string;
  shortLabel: string;
  href: string;
}[] = [
  {
    id: "backend",
    label: "Backend SWE",
    shortLabel: "Backend PDF",
    href: person.resumes.backend,
  },
  {
    id: "ai",
    label: "Applied AI",
    shortLabel: "Applied AI PDF",
    href: person.resumes.appliedAi,
  },
  {
    id: "fde",
    label: "Forward Deployed",
    shortLabel: "FDE PDF",
    href: person.resumes.fde,
  },
];

export const site = {
  title: "Mriganka Mondal — Backend Distributed Systems & Applied AI",
  description:
    "Software engineer with nearly four years building reliable Java/Spring Boot microservices for Vonage, plus open-source tools like Jig Workbench (safe tool access for coding agents) and Muster (CLI and agent-skill manager).",
  defaultOrigin: "https://clawdbuilder.github.io",
};

export const hero = {
  lines: ["BUILD FAST.", "FAIL CLOSED."] as const,
  coordinates: [
    "Backend systems · AI guardrails",
    "Nearly 4 yrs · Java, TypeScript, Python, Rust",
  ] as const,
  summary:
    "I build reliable backend systems and practical guardrails for AI coding agents. Nearly four years building telecom billing, provisioning and integration services for Vonage — plus open-source tools like Jig and Muster.",
};

export type DemoKind = "jig" | "workflow" | "permits" | "catalog" | "cache" | "muster";

export type CaseStudy = {
  slug: "jig" | "event-workflows" | "thread-leases" | "catalog-scale" | "bedrock-agent" | "muster";
  category: "open-source" | "production";
  tab: string;
  strip: string;
  year: string;
  title: string;
  heading: string;
  whatItIs: string;
  problemSummary: string;
  solutionSummary: string;
  resultSummary: string;
  copy: string;
  tldr: {
    what: string;
    scope: string;
    outcome: string;
  };
  stack: string[];
  demo: DemoKind;
  lede: string;
  context: string;
  problem: string[];
  architecture: { title: string; text: string }[];
  tradeoffs: { title: string; text: string }[];
  impact: { figure: string; text: string }[];
  links: { label: string; href: string; note: string }[];
};

export const systems: CaseStudy[] = [
  {
    slug: "jig",
    category: "open-source",
    tab: "Jig Workbench",
    strip: "Open source · Try on GitHub",
    year: "2026",
    title: "Jig Workbench: Safe Tool Access for AI Coding Agents",
    heading: "Let coding agents investigate real bugs — without clicking “Allow all”.",
    whatItIs: "A local safety gate, MCP gateway and ticket review workbench for Claude Code, Codex, OpenCode and Pi.",
    problemSummary:
      "Agents need logs, Jira, MongoDB and git to debug real tickets — but one bad command can write to production or leak customer data and API keys into model context.",
    solutionSummary:
      "Every agent shares one jig.json rule set: reads run with daily masked labels (so agents spot email mismatches without seeing addresses), changes need a passkey-signed diff approval, and production writes stay blocked.",
    resultSummary:
      "Supports 4 coding agents out of the box · 3 teammates use parts of Jig at work · MIT open source.",
    copy: "I designed and shipped Jig Workbench so coding agents can investigate production issues and draft fixes safely without raw credentials or unrestricted write access. Claude Code, Codex, OpenCode and Pi share one policy config, masked connectors, an inline diff Q&A workbench and passkey-signed diff approvals.",
    tldr: {
      what: "Shared safety gate, MCP gateway and ticket review UI for 4 AI coding agents.",
      scope: "Open source (MIT) · TypeScript monorepo (jig-next, evolved from jig v1).",
      outcome: "3 teammates use parts at work · 0 raw secrets in model context · prod writes blocked.",
    },
    stack: ["TypeScript", "Node.js", "MCP", "OS Sandbox", "WebAuthn", "OpenTelemetry"],
    demo: "jig",
    lede: "A local workbench and MCP gateway that lets Claude Code, Codex, OpenCode and Pi investigate real tickets while keeping production writes blocked and secrets out of model context.",
    context: "Open source (MIT) · Personal project · 2026",
    problem: [
      "A customer paid, but the receipt never arrived. To help debug that ticket, a coding agent needs to read production logs, inspect Jira and check code — the same tools a backend engineer uses. Clicking “Allow all” risks a destructive production write or pulling local credentials straight into model context.",
      "Blindly replacing every email with [redacted] breaks debugging too: if the recipient changed on retry, the clue disappears. And configuring permissions separately inside Claude Code, Codex, OpenCode and Pi guarantees rules drift between tools.",
    ],
    architecture: [
      {
        title: "One shared policy across four coding agents",
        text: "I separated a stateless policy engine from a stateful runtime and MCP gateway (protocol → policy → runtime → gateway). Claude Code, Codex, OpenCode and Pi read one jig.json rule file instead of maintaining separate permission setups.",
      },
      {
        title: "Daily HMAC masking that preserves debugging clues",
        text: "Connectors for OpenSearch, Elasticsearch, Loki, Jira, MongoDB, GitHub, GitLab and HTTP APIs (Postman, Bruno, OpenAPI and .http collections) swap sensitive fields like emails for consistent daily HMAC labels. An agent sees email_a4f9 change to email_b7c2 on retry without ever seeing a real customer address.",
      },
      {
        title: "Fail-closed OS sandbox and secrets by reference",
        text: "Agent shells run inside Linux and macOS sandboxes with credential paths blocked. Secrets resolve by reference outside model context, production writes are denied unconditionally, and a broken config drops to read-only.",
      },
      {
        title: "Ticket workbench, inline diff Q&A and passkey approvals",
        text: "The local browser dashboard groups runs, approvals and test results by ticket. Reviewers can click a changed line in a diff to ask the waiting agent a question right beside the code, then sign off with a passkey bound to the exact SHA-256 diff digest.",
      },
      {
        title: "Pinned MCP tools and cross-agent commit gates",
        text: "Approved upstream MCP tool definitions are pinned with SHA-256 — if a server changes a tool definition, Jig hides its tools until the pin matches again. Commit-pinned workflow gates hold a git push if another agent changed code after tests ran, and decision audit logs export to OpenTelemetry without leaking payloads.",
      },
    ],
    tradeoffs: [
      {
        title: "Unknown always means deny or read-only",
        text: "If jig.json fails to validate, Jig falls back to read-only rather than permissive defaults. I traded convenience for a safety floor that cannot quietly disappear.",
      },
      {
        title: "Approvals bind to bytes, not intent",
        text: "A passkey approval covers one exact SHA-256 diff digest. Changing a single character voids the approval and requires a fresh review — eliminating bait-and-switch edits.",
      },
      {
        title: "Local honest records over fake central visibility",
        text: "Teams can extend one shared base jig.json across laptops, while each machine keeps its own local activity log. Audit records capture what was decided and why — never search terms or raw payloads.",
      },
      {
        title: "Secrets by handle, never by value",
        text: "The model only sees a named reference. Enterprise services reuse existing sessions through an authentication relay without handing raw tokens to the agent.",
      },
    ],
    impact: [
      { figure: "4", text: "coding agents governed by one shared config: Claude Code, Codex, OpenCode and Pi." },
      { figure: "3", text: "teammates use parts of Jig in their daily engineering work." },
      { figure: "0", text: "keys in model context: secrets resolve by reference outside the sandbox." },
    ],
    links: [
      {
        label: "jig-next (Jig Workbench)",
        href: "https://github.com/ClawdBuilder/jig-next",
        note: "Multi-agent policy engine, MCP gateway, connectors and local ticket review UI.",
      },
      {
        label: "jig-bedrock",
        href: "https://github.com/ClawdBuilder/jig-bedrock",
        note: "AWS Bedrock provider for Pi: preserves prompt cache after tool loads (275 vs. 34,463 tokens), repairs expired SSO and tracks spend.",
      },
      {
        label: "jig (v1 for Pi)",
        href: "https://github.com/ClawdBuilder/jig",
        note: "The original 15-plugin safety layer for Pi that evolved into Jig Workbench.",
      },
    ],
  },
  {
    slug: "muster",
    category: "open-source",
    tab: "Muster",
    strip: "Open source · Try on GitHub",
    year: "2026",
    title: "Muster: CLI Tool Updater & Agent Skill Manager",
    heading: "One terminal view for every CLI tool, package manager and agent skill on your machine.",
    whatItIs: "A single-binary Rust CLI and terminal UI for Windows, Linux and WSL.",
    problemSummary:
      "You installed Codex with npm, downloaded Helm by hand, and copied AI agent skills into three folders. Months later, which command updates each tool — and which copy of a skill did you edit?",
    solutionSummary:
      "Muster reads PATH and 7 package managers without running untrusted binaries, previews every update or adoption command before acting, and compares agent skill folders across Claude Code, Codex and WSL before sharing one copy.",
    resultSummary:
      "7 package managers + winget · 0 untrusted binaries executed · Reversible skill sync & restore in v0.5.0.",
    copy: "I built Muster in Rust so I never have to guess what installed a command on PATH or which agent skill folder holds my latest edit. It inventories tools across seven managers plus winget, previews exact update commands, skips private packages, and compares or centralizes agent skills across Windows and WSL with full undo.",
    tldr: {
      what: "Single-binary Rust CLI & Ratatui TUI to audit PATH tools, preview updates and sync AI agent skills.",
      scope: "Open source (MIT) · Windows, Linux & WSL · v0.5.0 released.",
      outcome: "7 manager formats + winget · 0 untrusted files run · Reversible adoption & skill undo.",
    },
    stack: ["Rust", "Ratatui", "Windows", "Linux", "WSL"],
    demo: "muster",
    lede: "Find what installed every CLI tool on PATH, preview safe updates without running unknown binaries, and compare or share agent skills across Claude Code, Codex and WSL.",
    context: "Open source (MIT) · Personal project · v0.5.0 · 2026",
    problem: [
      "Developer machines accumulate tools from everywhere: Codex via npm, GitHub CLI via winget, Helm downloaded by hand, Rust tools via Cargo, and runtimes via nvm or mise. Months later, running the wrong updater breaks installs or updates a shadowed copy that PATH never executes.",
      "AI agent skills create a second copy problem: Claude Code, Codex, OpenCode and WSL each keep their own skill folders. Two folders can look identical while a single edited script or instruction makes one copy worth keeping.",
    ],
    architecture: [
      {
        title: "Ownership from records, never guesswork",
        text: "Muster reads installation metadata from mise, npm, uv tool, Cargo, SDKMAN, nvm, rustup and Windows winget. It keeps a program’s identity separate from whichever manager owns it, and reads embedded Go build info directly from disk without executing unknown files.",
      },
      {
        title: "Whole-folder skill comparison across OS boundaries",
        text: "In v0.5.0, Muster groups linked folders and compares independent copies file by file — scripts and templates as well as SKILL.md. It separates line-ending noise from real text edits and lets Windows inspect the default WSL distro with --wsl.",
      },
      {
        title: "One shared planner for CLI and TUI, with journaled recovery",
        text: "Both the interactive Ratatui screen and the scriptable CLI run through the same planner. Before moving files, adopting a manual binary or centralizing a skill, Muster previews the exact plan, records directory identities, saves originals to a restore folder and writes a recovery journal.",
      },
      {
        title: "Fault-injected tests on simulated and real filesystems",
        text: "Virtual Windows and Linux machine fixtures let me inject failures mid-migration and verify rollback. Native tests exercise real symlinks, junctions and directory swaps, while screen tests ensure hidden confirmations never accept stray keypresses.",
      },
    ],
    tradeoffs: [
      {
        title: "Never execute unidentified files or leak private names",
        text: "A filename match alone is never enough to run --version. Unknown binaries stay read-only, and private npm packages or local uv tools never trigger public registry lookups.",
      },
      {
        title: "Three explicit skill layouts instead of silent syncing",
        text: "Choose Universal (~/.agents/skills), Selective (linked through Muster’s data folder), or Independent copies. The preview warns which other agents can read each folder before you confirm.",
      },
      {
        title: "Respect holds and keep WSL edits local",
        text: "Version holds keep tools like Concourse fly pinned to a server while still displaying newer releases. Windows can diff against Ubuntu WSL, but each OS applies its own changes so local edits are never overwritten silently.",
      },
      {
        title: "Stop undo if someone edited the master later",
        text: "If you modify a centralized skill after migration, muster skills undo refuses rather than discarding your newer work.",
      },
    ],
    impact: [
      { figure: "7+", text: "package manager formats inventoried (mise, npm, uv, Cargo, SDKMAN, nvm, rustup + winget)." },
      { figure: "0", text: "untrusted binaries executed and 0 private npm packages queried publicly." },
      { figure: "2", text: "interfaces (Ratatui TUI & scriptable CLI) powered by one journaled planner with undo." },
    ],
    links: [
      {
        label: "Muster on GitHub",
        href: "https://github.com/ClawdBuilder/muster",
        note: "Rust source, one-line Windows/Linux installers and release checksums.",
      },
      {
        label: "Skill sharing in v0.5.0",
        href: "https://github.com/ClawdBuilder/muster/releases/tag/v0.5.0",
        note: "Whole-folder skill comparison, centralization layouts and journaled undo.",
      },
    ],
  },
  {
    slug: "event-workflows",
    category: "production",
    tab: "Event Workflows",
    strip: "Production · Vonage",
    year: "2026",
    title: "Operator Connect Cancellations & Lossless SQS",
    heading: "Turning fragile manual telecom cancellations into a self-recovering workflow.",
    whatItIs: "An event-driven 7-step cancellation state machine built on top of a repaired AWS SQS consumer library.",
    problemSummary:
      "Cancelling a Microsoft Teams Operator Connect account spans billing, provisioning and external carrier number porting. Manual steps stalled halfway on timeouts, while our shared SQS library silently deleted failed messages.",
    solutionSummary:
      "First I fixed the shared SQS consumer to delete only after success with visibility heartbeats and FIFO safety. Then I shipped a MongoDB-backed 7-step idempotent state machine with delayed requeues, Kubernetes CronJob recovery and Salesforce escalation.",
    resultSummary:
      "7-step workflow live in production · 12/12 end-to-end scenarios passed (92% coverage) · 0 silently dropped messages.",
    copy: "I replaced manual Microsoft Teams Operator Connect cancellations with a 7-step idempotent production workflow in Spring Boot, MongoDB and AWS SQS — and eliminated silent message loss in the shared SQS consumer library underneath it.",
    tldr: {
      what: "Self-recovering enterprise voice cancellation workflow + lossless shared AWS SQS consumer library.",
      scope: "Production client system · Noduco Software for Vonage · Java / Spring Boot.",
      outcome: "Live in prod · 12/12 E2E scenarios passed (92% coverage) · 0 silent message drops.",
    },
    stack: ["Java", "Spring Boot", "MongoDB", "AWS SQS", "Kubernetes", "Salesforce"],
    demo: "workflow",
    lede: "A 7-step idempotent Operator Connect cancellation workflow that survives timeouts, redeliveries and crashed pods — built on an AWS SQS consumer that no longer drops failed work.",
    context:
      "Client production system · Noduco Software for Vonage · 2026. Source code is confidential; step names and internals are simplified.",
    problem: [
      "Cancelling an enterprise Microsoft Teams Operator Connect account meant coordinating provisioning teardown, billing updates and external carrier number porting by hand. When a downstream API timed out mid-way, accounts were left half-cancelled — and naive retries risked repeating steps that had already succeeded.",
      "Underneath, our shared AWS SQS consumer library deleted messages whether the handler succeeded or threw an error, so transient failures could silently vanish without reaching a dead-letter queue.",
    ],
    architecture: [
      {
        title: "First, make the queue library lossless",
        text: "I reworked the shared AWS SQS consumer to delete messages only after successful completion, added visibility-timeout heartbeats for long-running handlers, guarded stuck executions with watchdog timeouts and added opt-in bounded concurrency while keeping a sequential FIFO fallback.",
      },
      {
        title: "A 7-step idempotent state machine in MongoDB",
        text: "Each cancellation persists as a MongoDB job document advancing across 7 idempotent steps. Optimistic locking prevents two pods from advancing the same version at once.",
      },
      {
        title: "Delayed requeues instead of blocked worker threads",
        text: "When a step has to wait on an external dependency, it re-enqueues itself onto AWS SQS with a delay so worker threads stay free for other customers.",
      },
      {
        title: "Automatic recovery, DLQ and Salesforce escalation",
        text: "Poison messages route to a dead-letter queue, a Kubernetes CronJob sweeps and resumes stale jobs left by crashed pods, an admin retry API handles edge cases, and unrecoverable exceptions automatically open a Salesforce case.",
      },
      {
        title: "Parallel HMAC-signed carrier number porting",
        text: "External number porting runs as a coordinated parallel branch through an HMAC-signed gateway client rather than blocking the primary teardown.",
      },
    ],
    tradeoffs: [
      {
        title: "Assume redelivery, make it harmless",
        text: "SQS guarantees at-least-once delivery. Every step verifies its persisted state first, so a redelivered message picks up cleanly instead of duplicating external side effects.",
      },
      {
        title: "Optimistic locking over distributed mutexes",
        text: "Document version checks let any Kubernetes pod claim recovery work without maintaining external lock leases; the losing pod simply re-reads.",
      },
      {
        title: "Opt-in parallelism that respects FIFO queues",
        text: "Bounded concurrency boosts standard-queue throughput, while FIFO queues remain strictly sequential so ordering guarantees never break.",
      },
      {
        title: "Design failure recovery alongside the happy path",
        text: "CronJob recovery, dead-letter routing and Salesforce case creation shipped in v1 rather than being bolted on after an outage.",
      },
    ],
    impact: [
      { figure: "12/12", text: "end-to-end cancellation scenarios passed (92% test coverage), now live in production." },
      { figure: "0", text: "silently dropped SQS messages: deletion happens strictly after handler success." },
      { figure: "7", text: "idempotent recovery steps with optimistic locking and Kubernetes CronJob resumption." },
    ],
    links: [],
  },
  {
    slug: "thread-leases",
    category: "production",
    tab: "Thread Pool & Leases",
    strip: "Production · Vonage · Zero stuck threads",
    year: "2026",
    title: "Zero Stuck Threads in Zuora Batch Processing",
    heading: "Fixing thread-permit leaks behind 40-minute billing stalls.",
    whatItIs: "Per-JVM permit lease accounting, 60-second bounded waits, worker-side post-steps and automatic lease reaping.",
    problemSummary:
      "A Zuora billing batch service kept leaking thread permits until its 20-thread pool drained to zero. Once no threads were left, batches stalled for up to ~40 minutes (105 no-free-thread logs in 6.6 days) and servers needed periodic restarts just to get threads back.",
    solutionSummary:
      "I replaced loose permit tracking with exact per-batch leases released once all workers terminate, bounded parent waits to 60 s, moved billing/cache post-steps onto the worker before unlocking the account, and added a lease reaper plus rollback toggle.",
    resultSummary:
      "0 lost threads and no periodic restarts needed across ~3,950 production batches on 8 servers over 12 days · 20/20 permits steady.",
    copy: "I eliminated thread-permit leaks that forced periodic restarts and 40-minute stalls in a production Zuora billing batch service using exact per-batch leases, 60-second bounded waits, worker-side post-steps and a lease reaper. Over 12 days in production (~3,950 batches across 8 servers), we observed zero thread loss.",
    tldr: {
      what: "Concurrency & thread-permit lease rewrite stopping 20→0 pool starvation and periodic restarts in a Zuora batch service.",
      scope: "Production client system · Noduco Software for Vonage · Java / Spring Boot · Rollback-toggle guarded.",
      outcome: "0 lost threads across ~3,950 prod batches (8 servers, 12 days) · 20/20 steady · no periodic restarts.",
    },
    stack: ["Java", "Spring Boot", "Concurrency", "Permit Leases", "Zuora"],
    demo: "permits",
    lede: "Fixing a permit leak that slowly drained a 20-thread billing pool to zero — eliminating 40-minute stalls and periodic restarts so all 8 servers hold steady at 20/20.",
    context:
      "Client production system · Noduco Software for Vonage · Dec 2026. Source code is confidential; pool simulation is illustrative.",
    problem: [
      "A production Zuora billing batch service managed a 20-thread worker pool per JVM using shared permit counters. Under slow downstream calls or interrupted executions, permits leaked and never came back — gradually eroding the pool from 20 toward 0.",
      "Eventually no free threads were left. Incoming billing batches stalled for up to ~40 minutes (generating 105 no-free-thread log lines over a 6.6-day window), and the only way to restore threads was to periodically restart the servers.",
    ],
    architecture: [
      {
        title: "Exact per-batch permit leases",
        text: "Each batch acquires an explicit, traceable lease for the exact permits it holds. Permits are released exactly once only after every worker in that batch has terminated — preventing both leaks and accidental double-releases.",
      },
      {
        title: "60-second bounded parent waits",
        text: "Instead of letting parent orchestrator threads block for ~40 minutes waiting on slow workers, I capped parent wait times to 60 s so stalled batches surface quickly instead of cascading across the JVM.",
      },
      {
        title: "Worker-side billing and catalog-cache completion",
        text: "Moved final billing and catalog-cache post-steps inside the worker lifecycle so they finish cleanly before releasing the account lock — keeping account state consistent even when a parent wait ends early.",
      },
      {
        title: "Automatic lease reaper and instant rollback toggle",
        text: "Added a background lease reaper to reclaim orphaned permits if a worker fails abnormally, alongside a configuration toggle to roll back safely without redeploying.",
      },
    ],
    tradeoffs: [
      {
        title: "Release only after every worker terminates",
        text: "Holding the lease until full worker termination prevents premature permit reuse while work is still running, eliminating hidden oversubscription.",
      },
      {
        title: "Bound waits instead of hoping downstream recovers",
        text: "A 60 s ceiling turns silent 40-minute stalls into bounded, observable events while workers still finish cleanly.",
      },
      {
        title: "Measure thread management honestly",
        text: "Over 12 days in production (Dec 11–23, ~3,950 batches across 8 servers), we saw 0 lost threads and 2 no-free-thread log lines (vs. 105 over the prior 6.6 days). One burst hit all 20/20 threads in use and cleared affected accounts within 15 minutes; log lines are tracked separately from failed batches.",
      },
      {
        title: "Ship concurrency rewrites behind a rollback toggle",
        text: "Keeping an instant config rollback path let us verify the rewrite live across all 8 production servers without taking unnecessary blast-radius risk.",
      },
    ],
    impact: [
      { figure: "0", text: "lost or stuck threads (and no periodic restarts needed) across ~3,950 prod batches on 8 servers over 12 days." },
      { figure: "20/20", text: "permits steady in production (down from 20→0 pool starvation and ~40-minute stalls)." },
      { figure: "105→2", text: "no-free-thread log lines (prior 6.6 days vs. 12 days post-fix; distinct from failed batches)." },
    ],
    links: [],
  },
  {
    slug: "catalog-scale",
    category: "production",
    tab: "Catalog & Latency",
    strip: "Production · Vonage",
    year: "2025–26",
    title: "Stopping 60s Portal Timeouts, Slow Queries & 403s",
    heading: "Collapsing 1,600 catalog builds to 1 and cutting a 60 s query to 5–7 ms.",
    whatItIs: "Parent-account catalog family caching, indexed MongoDB order lookups and 5-service fail-closed partner auth.",
    problemSummary:
      "Enterprise customers with up to 1,600 branch offices triggered 60-second 504 portal timeouts, a P1 MongoDB order query scanned whole collections (~60 s), and partner orders hit cross-account 403 failures.",
    solutionSummary:
      "I cached one catalog per parent account behind a Redisson fair lock with double-checked rebuilds, replaced collection-scanning regexes with indexed equality lookups, and enforced fail-closed partner auth across 5 Spring Boot services.",
    resultSummary:
      "1,600 → 1 catalog builds (~12 s for 371 locations in QA) · ~60 s → 5–7 ms P1 query · Cross-account 403s eliminated.",
    copy: "I stopped 60-second portal timeouts for 1,600-location enterprise accounts by caching one catalog per parent account with Redis, MongoDB and Redisson fair locks — and cut a P1 MongoDB query from ~60 s to 5–7 ms while fixing cross-account 403 auth checks across 5 microservices.",
    tldr: {
      what: "Parent-account catalog caching, P1 MongoDB query rewrite and 5-service fail-closed partner authorization.",
      scope: "Production client systems · Noduco Software for Vonage · Java, Spring Boot, Redis, Redisson, MongoDB.",
      outcome: "1,600→1 catalog builds (~12 s in QA) · ~60 s → 5–7 ms P1 query · 5 services fail-closed.",
    },
    stack: ["Java", "Spring Boot", "Redis", "Redisson", "MongoDB", "HMAC"],
    demo: "catalog",
    lede: "Three root-cause performance and security fixes in an enterprise billing and provisioning platform — removing failure modes instead of tuning around them.",
    context:
      "Client production systems · Noduco Software for Vonage · 2025–26. Source code is confidential; diagrams are simplified.",
    problem: [
      "Enterprise customers have one parent account with up to 1,600 branch locations. Every time someone opened the portal, the backend rebuilt the entire product catalog per location — roughly two minutes of work against a 60-second gateway limit, returning 504 timeouts.",
      "Across the same platform, a P1 MongoDB order query scanned whole collections with regexes (~60 s), and partner users hit cross-account 403 errors across five microservices when ordering for child accounts.",
    ],
    architecture: [
      {
        title: "Catalog scale: one cached build per parent account",
        text: "I moved catalog construction to a parent-account family cache in Redis and MongoDB with bulk lookups and parallel CompletableFuture loads. A Redisson fair lock with double-checked rebuild queues concurrent requests behind one builder so waiting callers read the fresh cache instead of stampeding the database.",
      },
      {
        title: "P1 latency: indexed equality over regex collection scans",
        text: "I replaced collection-scanning regex filters across order repositories with indexed equality lookups, cutting the P1 query from ~60 s down to 5–7 ms in QA.",
      },
      {
        title: "5-service fail-closed auth & HMAC carrier APIs",
        text: "I corrected partner and parent-account authorization checks across five Spring Boot microservices with fail-closed regression tests, eliminating cross-account 403 ordering failures, and added HMAC-signed authentication for external carrier APIs.",
      },
    ],
    tradeoffs: [
      {
        title: "Wait briefly behind one fair lock instead of fanning out",
        text: "Queuing behind one builder costs a waiting request a few seconds; letting hundreds of child locations rebuild simultaneously guarantees a 504 outage.",
      },
      {
        title: "Double-check after acquiring the lock",
        text: "Re-reading the cache inside the lock guarantees only the first caller pays the rebuild cost while the rest read straight from Redis.",
      },
      {
        title: "Fix the query shape before scaling hardware",
        text: "Moving from regex scans to indexed equality filters delivered a ~10,000× speedup in QA without adding database nodes.",
      },
      {
        title: "Fail closed when account hierarchy is ambiguous",
        text: "Denying unknown partner-to-child relationships turns silent mis-authorizations and confusing 403s into explicit, unit-tested contracts.",
      },
    ],
    impact: [
      { figure: "1,600→1", text: "catalog builds per parent account; a 371-location account loaded in ~12 s in QA (stopping 60 s 504s)." },
      { figure: "5–7 ms", text: "P1 MongoDB query time in QA, down from ~60 s via indexed equality lookups." },
      { figure: "5", text: "Spring Boot microservices with fail-closed partner authorization + HMAC carrier API auth." },
    ],
    links: [],
  },
  {
    slug: "bedrock-agent",
    category: "production",
    tab: "Bedrock & Evals",
    strip: "Applied AI · Used on 70+ tickets",
    year: "2026",
    title: "Guarded Bedrock Agent, Cache Economics & Evals",
    heading: "An internal Claude support agent — tuned with replay data instead of guesswork.",
    whatItIs: "A personal AWS Bedrock (Claude) workflow built for live support tickets, validated by session replay and hand-labelled evals.",
    problemSummary:
      "Investigating production support tickets means hopping across logs, billing and databases — slow by hand, risky with an unchecked LLM, and easy to waste money on intuitive-sounding cache or memory defaults.",
    solutionSummary:
      "I built a guarded TypeScript workflow on AWS Bedrock with masked read-only prod access, approval-gated writes and subagent budgets. Replaying real sessions showed a 1-hour cache raised spend 7%, while 5-min warming cut spend 18% — and a manual eval kept noisy ticket memory off.",
    resultSummary:
      "Used across 70+ support & delivery tickets · −18% modelled LLM spend · 45.5% noisy memory kept off · Evolved into Jig.",
    copy: "I built a personal guarded Claude workflow on AWS Bedrock (TypeScript) to investigate my own Vonage support and delivery tickets across 70+ cases. Replaying real sessions exposed a +7% cost trap in 1-hour prompt caching and delivered an 18% modelled spend cut with 5-minute warming — while a hand-labelled eval stopped me from shipping 45.5%-noise ticket memory.",
    tldr: {
      what: "Guarded AWS Bedrock (Claude) investigation agent tuned via session replay and hand-labelled evals.",
      scope: "Personal workflow for live Vonage tickets (TypeScript) · Safety boundaries later generalized into Jig.",
      outcome: "70+ tickets · −18% modelled LLM spend · 45.5% ticket-memory noise caught and kept off.",
    },
    stack: ["AWS Bedrock", "Claude", "TypeScript", "Prompt Caching", "Evals"],
    demo: "cache",
    lede: "A guarded Claude workflow for real support and delivery tickets — where every cost and memory decision was tested against replayed sessions instead of intuition.",
    context: "Personal workflow on AWS Bedrock (Claude) · 2026 · Public cache provider in jig-bedrock",
    problem: [
      "Support and delivery tickets require piecing together clues across production logs, provisioning state and billing records. An AI agent helps only if it cannot accidentally mutate production or leak sensitive customer fields.",
      "It is also easy to ship AI features that sound smart on paper but hurt in practice: longer prompt-cache lifetimes carry higher write premiums, and automatic past-ticket memory can inject stale, misleading context into live investigations.",
    ],
    architecture: [
      {
        title: "Masked read-only production access and approval-gated writes",
        text: "The agent reads production diagnostics through masked, read-only connectors. Any state change is drafted as a reviewable proposal and waits for my explicit sign-off, with every tool call logged.",
      },
      {
        title: "Stop on uncertain writes — never blindly retry",
        text: "If a write call times out and the agent cannot prove whether the change landed, it halts and reports to me instead of retrying and risking a duplicate update.",
      },
      {
        title: "Explicit budgets for child agents",
        text: "Delegated subagents run under hard step and token limits so a broad log investigation cannot burn unbounded budget.",
      },
      {
        title: "Session replay before changing cache policies",
        text: "Rather than guessing, I replayed real ticket transcripts against candidate prompt-cache policies. Longer 1-hour caching raised modelled spend by 7%, whereas 5-minute warming (matching a 73% five-minute return rate) plus deferred compaction cut spend by 18%.",
      },
      {
        title: "Hand-labelled eval before enabling memory",
        text: "Before enabling automatic ticket recall, I manually graded real retrievals and found 45.5% were irrelevant noise — so ticket memory stays off by default. Those operational lessons later became the open-source Jig Workbench and jig-bedrock provider.",
      },
    ],
    tradeoffs: [
      {
        title: "Test cache economics on your actual turn cadence",
        text: "A 1-hour cache TTL sounds safer, but its write premium cost +7% overall because 73% of turns returned within 5 minutes anyway.",
      },
      {
        title: "Delay context compaction until the cache expires",
        text: "Compacting conversation history mid-warm-window invalidates the prompt prefix. Deferring compaction preserved cache hits and drove the −18% modelled savings.",
      },
      {
        title: "Memory must earn its place with real labels",
        text: "Keeping 45.5%-noise memory off prevented subtle wrong answers — a deliberate refusal to add complexity that degraded quality.",
      },
      {
        title: "Pause when a mutation outcome is unknown",
        text: "Trading away automatic write retries eliminates an entire class of duplicate-mutation incidents.",
      },
    ],
    impact: [
      { figure: "70+", text: "real support and delivery tickets investigated with the guarded Bedrock workflow." },
      { figure: "−18%", text: "modelled LLM spend via 5-min warming (73% return rate) + deferred compaction (1-hr TTL was +7%)." },
      { figure: "45.5%", text: "noise uncovered in hand-labelled ticket memory, which stays disabled by default." },
    ],
    links: [
      {
        label: "jig-bedrock on GitHub",
        href: "https://github.com/ClawdBuilder/jig-bedrock",
        note: "Open-source Bedrock provider for Pi: kept prompt cache intact after tool load (275 vs. 34,463 tokens written; $0.0051 vs. $0.0099 measured on AWS), auto-renews expired SSO and tracks session budget.",
      },
    ],
  },
];

export const openSourceSystems = systems.filter((s) => s.category === "open-source");
export const productionSystems = systems.filter((s) => s.category === "production");

export type CompanionTool = {
  id: "wheelhouse" | "jig-bedrock";
  name: string;
  tag: string;
  headline: string;
  summary: string;
  href: string;
  cta: string;
  stack: string[];
  metrics: { k: string; v: string }[];
};

export const companionTools: CompanionTool[] = [
  {
    id: "wheelhouse",
    name: "Wheelhouse",
    tag: "Open source · Windows-first agent workspace",
    headline: "Follow multiple coding agents, review diffs and track CI checks from one window.",
    summary:
      "A Windows-first layout and custom Git, PR & CI, PDF and Usage panels built for the Herdr desktop terminal. Hidden panels stop polling completely, sidebar git storms drop to zero, and batched GitHub CLI calls list PR checks faster.",
    href: "https://github.com/ClawdBuilder/herdr-wheelhouse",
    cta: "Explore herdr-wheelhouse",
    stack: ["TypeScript", "Windows", "Git", "GitHub CLI", "Herdr Desktop"],
    metrics: [
      { k: "196 → 0", v: "redundant sidebar Git commands in a 1-min simulated multi-pane run" },
      { k: "45 → 0", v: "hidden-panel Git commands across 5 simulated folder switches" },
      { k: "2.78 s → 1.77 s", v: "median live time to list Mine PRs on Windows" },
    ],
  },
  {
    id: "jig-bedrock",
    name: "jig-bedrock",
    tag: "Open source · AWS Bedrock provider",
    headline: "Keep Claude’s prompt cache alive across tool loads and repair expired AWS SSO.",
    summary:
      "An AWS Bedrock provider plugin for the Pi coding agent. Discovers Claude and tagged application inference profiles, auto-renews expired AWS SSO sign-ins without losing the request, preserves the prompt cache when tools load, and renders a live budget footer.",
    href: "https://github.com/ClawdBuilder/jig-bedrock",
    cta: "Explore jig-bedrock",
    stack: ["TypeScript", "AWS Bedrock", "Claude", "AWS SSO", "Prompt Caching"],
    metrics: [
      { k: "34,463 → 275", v: "tokens written to cache after a tool load (measured on AWS)" },
      { k: "$0.0099 → $0.0051", v: "measured session cost on a ~34k-token prompt" },
      { k: "Auto-renew", v: "expired AWS SSO sign-ins retry seamlessly with a live spend footer" },
    ],
  },
];

export type ProofRow = {
  year: string;
  system: string;
  detail?: string;
  stack: string;
  outcome: string;
  roles: Exclude<RoleTrack, "all">[];
  href?: string;
};

export const proofSummary =
  "86 merged pull requests across 18 microservices · 41% of added code was tests · 300+ production incidents resolved (7 P1, 17 P2).";

export const proofRows: ProofRow[][] = [
  [
    {
      year: "2026",
      system: "Jig Workbench",
      detail: "Open source · jig-next · jig-bedrock",
      stack: "TypeScript, Node.js, MCP, OS Sandbox, WebAuthn, OpenTelemetry",
      outcome: "4 agents governed · 3 teammates use parts at work",
      roles: ["ai", "fde", "backend"],
      href: "/work/jig/",
    },
    {
      year: "2026",
      system: "Muster CLI & TUI (v0.5.0)",
      detail: "Open source · ClawdBuilder/muster",
      stack: "Rust, Ratatui, Windows, Linux, WSL",
      outcome: "7+ managers inventoried · 0 untrusted runs · Reversible skill sync",
      roles: ["ai", "backend"],
      href: "/work/muster/",
    },
    {
      year: "2026",
      system: "Wheelhouse for Herdr",
      detail: "Open source · ClawdBuilder/herdr-wheelhouse",
      stack: "TypeScript, Windows, Git, GitHub CLI",
      outcome: "196→0 & 45→0 idle Git calls · 2.78 s → 1.77 s PR listing",
      roles: ["ai", "fde"],
    },
    {
      year: "2026",
      system: "Operator Connect cancellation state machine",
      stack: "Java, Spring Boot, MongoDB, AWS SQS, Kubernetes CronJob, Salesforce",
      outcome: "7-step workflow live in prod · 12/12 E2E scenarios passed",
      roles: ["backend", "fde"],
      href: "/work/event-workflows/",
    },
    {
      year: "2026",
      system: "Shared AWS SQS consumer library",
      stack: "Java, AWS SQS, visibility heartbeats, bounded concurrency",
      outcome: "Silent message loss fixed · FIFO ordering preserved",
      roles: ["backend"],
      href: "/work/event-workflows/",
    },
    {
      year: "2026",
      system: "Guarded Bedrock agent & cache evals",
      stack: "AWS Bedrock (Claude), TypeScript, session replay, labelled evals",
      outcome: "70+ tickets · −18% modelled spend · 45.5% noisy memory kept off",
      roles: ["ai", "fde"],
      href: "/work/bedrock-agent/",
    },
    {
      year: "2026",
      system: "Zuora batch concurrency & permit-lease fix",
      stack: "Java, per-batch permit leases, worker post-steps, lease reaper",
      outcome: "0 lost/stuck threads across ~3,950 prod batches (8 servers, 12 days)",
      roles: ["backend", "fde"],
      href: "/work/thread-leases/",
    },
    {
      year: "2026",
      system: "Greenfield usage-billing libraries",
      stack: "Java 25, Spring Boot 4, Amazon MSK (Kafka), S3 streaming, AWS Secrets Manager",
      outcome: "MSK IAM/SCRAM, AES-256-GCM · 420+ unit & integration tests in review",
      roles: ["backend"],
    },
  ],
  [
    {
      year: "2025–26",
      system: "Enterprise catalog family cache",
      stack: "Java, Redis, Redisson fair locks, MongoDB",
      outcome: "1,600 → 1 build per parent account · ~12 s for 371 locations (QA)",
      roles: ["backend", "fde"],
      href: "/work/catalog-scale/",
    },
    {
      year: "2025–26",
      system: "Cross-service partner auth & carrier API security",
      stack: "5 Spring Boot microservices, fail-closed auth, HMAC signing",
      outcome: "Cross-account 403 ordering failures eliminated",
      roles: ["backend", "fde"],
      href: "/work/catalog-scale/",
    },
  ],
  [
    {
      year: "2025",
      system: "P1 MongoDB order query rewrite",
      stack: "MongoDB, indexed equality lookups",
      outcome: "~60 s → 5–7 ms in QA",
      roles: ["backend"],
      href: "/work/catalog-scale/",
    },
  ],
  [
    {
      year: "2023–26",
      system: "5-system billing reconciliation & Python ops tools",
      stack: "Python, Zuora, MongoDB, Salesforce, deterministic migrations",
      outcome: "Traced 200/920 unrecorded removals · 300+ incidents (7 P1, 17 P2) · 48 eng tickets",
      roles: ["fde", "backend"],
    },
  ],
];

// Bio: plain strings and highlighted facts, rendered in order.
export type Rich = (string | { b: string })[];

export const about = {
  heading: ["Backend depth meets", "applied AI discipline."] as const,
  paragraphs: [
    [
      "I’ve spent ",
      { b: "nearly four years" },
      " building and operating backend microservices at ",
      { b: "Noduco Software for Vonage" },
      " — enterprise telecom billing, provisioning and carrier integrations across Java, Spring Boot, MongoDB, Redis, AWS and Kubernetes. Along the way I’ve shipped ",
      { b: "86 merged PRs across 18 microservices" },
      " (41% tests) and resolved ",
      { b: "300+ production incidents" },
      " (7 P1, 17 P2), turning root causes into 48 engineering tickets and permanent fixes.",
    ],
    [
      "Now I bring that same fail-closed rigor to applied AI and developer tools: ",
      { b: "Jig Workbench" },
      " (safe, shared tool access for AI coding agents), ",
      { b: "Muster" },
      " (a Rust CLI & TUI for PATH tools and agent skills), ",
      { b: "Wheelhouse" },
      " (multi-agent desktop oversight), and ",
      { b: "guarded AWS Bedrock workflows" },
      " measured with session replay and hand-labelled evals.",
    ],
  ] as Rich[],
  cta: { lead: "Open to relocation or remote roles —", action: "Start a conversation", href: "#contact" },
};

export const stackGroups = [
  {
    title: "Languages & Backend",
    items: [
      "Java (8, 11, 25)",
      "Spring Boot (2.x, 4.x)",
      "TypeScript & Node.js",
      "Python",
      "Rust",
      "SQL & REST APIs",
      "Idempotent State Machines",
      "Concurrency & Locking",
    ],
  },
  {
    title: "Data, Cloud & Integrations",
    items: [
      "MongoDB",
      "Redis / Redisson",
      "Kafka (Amazon MSK)",
      "AWS SQS & S3",
      "OpenSearch",
      "Kubernetes & Docker",
      "Zuora & Salesforce",
      "Operator Connect & HMAC",
    ],
  },
  {
    title: "Applied AI & Safety",
    items: [
      "MCP Gateways & Tool Pinning",
      "Fail-Closed Policy Floors",
      "OS Sandboxing & PII Masking",
      "AWS Bedrock (Claude)",
      "Prompt Caching & Replay",
      "Hand-Labelled Evals",
      "Passkey Diff Approvals",
      "OpenTelemetry Audit Trails",
    ],
  },
];

export type ExpertiseCard = {
  id: "scale" | "events" | "governance";
  area: string;
  title: string;
  desc: string;
  proof: { k: string; v: string; detail: string; accent?: boolean }[];
  links: { label: string; href: string }[];
};

export const expertise: { subtitle: string; cards: ExpertiseCard[] } = {
  subtitle:
    "Hover or focus any outcome to see the exact mechanism behind it — covering backend scale, fail-closed AI guardrails and multi-system production forensics.",
  cards: [
    {
      id: "scale",
      area: "Backend Scale & Concurrency",
      title: "Keeping enterprise systems fast under load",
      desc: "I eliminate root-cause bottlenecks — collapsing repeated catalog rebuilds, fixing thread-pool leaks and rewriting slow queries so portals and billing jobs hold steady.",
      proof: [
        {
          k: "1,600 → 1",
          v: "parent catalog builds · ~12 s for 371 locations (QA)",
          detail: "Redisson fair lock + Redis/MongoDB family cache stopped 60-second 504 portal timeouts.",
        },
        {
          k: "~3,950 batches",
          v: "0 lost Zuora threads across 8 prod servers (12 days)",
          detail: "Stopped 20→0 permit leaks that forced periodic server restarts and 40-min stalls using exact leases, 60 s waits and a lease reaper.",
        },
        {
          k: "~60 s → 5–7 ms",
          v: "P1 MongoDB order query (QA)",
          detail: "Replaced collection-scanning regex filters with indexed equality lookups.",
        },
      ],
      links: [
        { label: "Try Thread Leases", href: "/work/thread-leases/" },
        { label: "Read Catalog & Latency", href: "/work/catalog-scale/" },
      ],
    },
    {
      id: "governance",
      area: "Applied AI & Agent Safety",
      title: "Letting AI agents work without risking production",
      desc: "I build practical guardrails below the model — shared policies, masked customer data, signed diff approvals and replay-tested cache economics.",
      proof: [
        {
          k: "4 agents · 1 floor",
          v: "Jig Workbench governs Claude Code, Codex, OpenCode & Pi",
          detail: "OS sandboxing, secrets by reference, daily HMAC masking and passkey diff sign-off; 3 teammates use parts at work.",
        },
        {
          k: "−18% spend",
          v: "5-min warming (73% return rate) + deferred compaction",
          detail: "Session replay proved a 1-hour cache TTL actually raised modelled Bedrock spend by +7%.",
          accent: true,
        },
        {
          k: "45.5% noise cut",
          v: "hand-labelled ticket memory kept off by default",
          detail: "Manual grading on real support tickets caught noisy recall before it degraded answers.",
        },
      ],
      links: [
        { label: "Try Jig Workbench", href: "/work/jig/" },
        { label: "Read Bedrock & Evals", href: "/work/bedrock-agent/" },
      ],
    },
    {
      id: "events",
      area: "Event Reliability & Forensics",
      title: "Tracing failures and shipping recoverable workflows",
      desc: "From 300+ live escalations across billing, Salesforce and carrier APIs to self-healing workflows and Python reconciliation tools.",
      proof: [
        {
          k: "7-step workflow",
          v: "Operator Connect cancellations · 12/12 E2E passed",
          detail: "Idempotent MongoDB state machine + delete-after-success SQS library + Kubernetes CronJob recovery.",
        },
        {
          k: "300+ incidents",
          v: "7 P1, 17 P2 for 100+ stakeholders · 48 eng tickets",
          detail: "Traced a 5-system billing drift (200/920 unrecorded removals) and built Python reconciliation & rollback tools.",
        },
        {
          k: "5 microservices",
          v: "fail-closed partner auth + HMAC carrier APIs",
          detail: "Stopped cross-account 403 ordering failures with explicit hierarchy checks and regression tests.",
        },
      ],
      links: [{ label: "Read Event Workflows", href: "/work/event-workflows/" }],
    },
  ],
};

export const footer = {
  invitation: ["Systems that hold up.", "Agents that stay bounded."] as const,
  credit: "Built with Next.js, GSAP & Lenis · Static export",
  wordmark: "MRIGANKA",
};

export function getSystem(slug: string) {
  return systems.find((s) => s.slug === slug);
}
