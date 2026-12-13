// Single source of truth for every word on the site.
// Every claim traces to resume/resume.json or a public ClawdBuilder repository.
// Run: node ../scout/claims-check.mjs src/lib/content.ts

export const person = {
  name: "Mriganka Mondal",
  role: "Software Engineer",
  email: "mrigankamondal10@gmail.com",
  mailto:
    "mailto:mrigankamondal10@gmail.com?subject=Engineering%20Role%20%E2%80%94%20Mriganka%20Mondal",
  phone: "+91 75969 43998",
  phoneHref: "tel:+917596943998",
  github: "https://github.com/ClawdBuilder",
  githubLabel: "github.com/ClawdBuilder",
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
  },
};

export const site = {
  title: "Mriganka Mondal — Backend Distributed Systems & Applied AI",
  description:
    "Backend distributed systems and applied AI engineer. 4 years building resilient microservices for Vonage at Noduco Software, and Jig, an open-source zero-trust governance layer and MCP gateway for AI coding agents.",
  defaultOrigin: "https://clawdbuilder.github.io",
};

export const hero = {
  lines: ["BUILD FAST.", "FAIL CLOSED."] as const,
  coordinates: ["Policy floor · Fail closed", "4 yrs · Backend & applied AI"] as const,
  summary:
    "Backend distributed systems and applied AI engineer — 4 years building and operating resilient microservices for Vonage and shipping Jig, a zero-trust governance layer for AI coding agents.",
};


export type DemoKind = "jig" | "workflow" | "catalog" | "cache" | "muster";

export type CaseStudy = {
  slug: "jig" | "event-workflows" | "catalog-scale" | "bedrock-agent" | "muster";
  tab: string;
  strip: string;
  year: string;
  title: string;
  heading: string;
  copy: string;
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
    tab: "Jig",
    strip: "Zero-trust AI governance · Open source",
    year: "2026",
    title: "Jig: Zero-Trust Governance & MCP Gateway",
    heading: "Governance for AI coding agents that fails closed.",
    copy: "Architected an agent-agnostic governance layer and MCP gateway in TypeScript enforcing one policy-as-code floor across AI coding agents. Secrets resolve by reference outside model context, diff approvals bind to SHA-256 fingerprints, connectors mask PII across GitHub/GitLab, Jira and OpenSearch, and jig lens exports OpenTelemetry audit trails. Three teammates use parts at work.",
    stack: ["TypeScript", "Node.js", "MCP", "OS Sandbox", "OpenTelemetry"],
    demo: "jig",
    lede: "An agent-agnostic governance layer and MCP gateway that puts one fail-closed policy floor under every AI coding agent.",
    context: "Open source (MIT) · Personal project · 2026",
    problem: [
      "AI coding agents call the same tools a backend engineer does: databases, git, ticketing, logs and cloud credentials. One confident mistake can write to production or pull a secret into model context.",
      "Per-agent permission prompts do not compose across agents, and a broken configuration must never quietly widen access. The safe default has to live below the agent, not inside it.",
    ],
    architecture: [
      {
        title: "One policy-as-code config, pluggable adapters",
        text: "A TypeScript monorepo exposes one policy-as-code configuration with pluggable adapters, so the same rules govern every coding agent instead of one permission model per tool.",
      },
      {
        title: "A fail-closed floor inside an OS sandbox",
        text: "Production writes and credential access are blocked inside an OS sandbox. Secrets resolve by reference, so keys never enter model context, and a broken config drops to read-only.",
      },
      {
        title: "MCP gateway with masked connectors",
        text: "Jig proxies pinned MCP servers plus GitHub/GitLab, Jira, Elasticsearch, OpenSearch and Loki connectors, masking PII before results reach the model.",
      },
      {
        title: "Approvals bound to the exact diff",
        text: "Diff approvals are SHA-256 fingerprinted and shown as signed MCP forms and browser previews. Change one byte and the approval no longer matches.",
      },
      {
        title: "Audit trails without payloads",
        text: "jig lens logs every decision and exports it to OpenTelemetry without exposing payloads. Git push and PR test gates are pinned to the commit under test, with org policy layering and an enterprise auth relay.",
      },
    ],
    tradeoffs: [
      {
        title: "Unknown means deny",
        text: "A config that fails to load drops to read-only rather than falling back to permissive defaults. Availability is traded for a floor that cannot silently disappear.",
      },
      {
        title: "Secrets by reference, never by value",
        text: "The model sees a handle, not a key. Credential paths stay outside the sandbox even when an agent asks politely.",
      },
      {
        title: "Approval binds to bytes, not intent",
        text: "A signed approval covers one SHA-256 fingerprint. A regenerated diff needs a new approval, which costs a click and removes a whole class of bait-and-switch.",
      },
      {
        title: "Observe decisions, not data",
        text: "The audit trail records who asked, what was decided and why — never the payload — so observability cannot become an exfiltration path.",
      },
    ],
    impact: [
      { figure: "3", text: "teammates use parts of Jig at work." },
      { figure: "MIT", text: "Open source across jig-next, jig-bedrock and jig-herdr." },
      { figure: "0", text: "keys in model context: secrets resolve by reference only." },
    ],
    links: [
      {
        label: "jig-next",
        href: "https://github.com/ClawdBuilder/jig-next",
        note: "Zero-trust governance, policy hooks and MCP gateway for coding agents.",
      },
      {
        label: "jig-bedrock",
        href: "https://github.com/ClawdBuilder/jig-bedrock",
        note: "Claude on AWS Bedrock for the Pi coding agent: inference-profile discovery, cache-friendly Messages route and a budget footer.",
      },
      {
        label: "jig-herdr",
        href: "https://github.com/ClawdBuilder/jig-herdr",
        note: "Herdr layouts, mods and themes for Jig. A front-end that never approves.",
      },
    ],
  },
  {
    slug: "event-workflows",
    tab: "Event Workflows",
    strip: "Distributed systems · Vonage",
    year: "2026",
    title: "Enterprise Voice Cancellation & Resilient SQS",
    heading: "Recoverable voice cancellations and lossless SQS delivery.",
    copy: "Replaced manual enterprise voice cancellations with an event-driven 7-step idempotent state machine in production (Spring Boot, MongoDB optimistic locking, AWS SQS delayed requeues, DLQs and Kubernetes CronJob stale-job recovery). In parallel, fixed silent message loss in a shared AWS SQS consumer library with delete-after-success, visibility heartbeats, watchdog timeouts and FIFO-safe bounded concurrency.",
    stack: ["Java", "Spring Boot", "MongoDB", "AWS SQS", "Kubernetes"],
    demo: "workflow",
    lede: "An idempotent, event-driven cancellation workflow that survives timeouts, redeliveries and crashed pods — on top of an SQS consumer that no longer loses messages.",
    context:
      "Client production system · Noduco Software for Vonage · 2026. Source code is confidential; diagrams are simplified.",
    problem: [
      "Cancelling an enterprise voice account was a manual, multi-step process spanning several services. A timeout halfway through could leave an account half-cancelled, and a naive retry could repeat a step that had already succeeded.",
      "Underneath, the shared AWS SQS consumer library deleted messages whether or not the handler succeeded, so failures could vanish without a trace.",
    ],
    architecture: [
      {
        title: "An idempotent 7-step state machine",
        text: "Each cancellation is a MongoDB-persisted job that advances through 7 idempotent steps. Optimistic locking stops two pods from advancing the same job.",
      },
      {
        title: "Delayed requeues instead of blocked threads",
        text: "Steps that must wait re-enqueue themselves on AWS SQS with a delay, so no worker sits on a sleeping thread.",
      },
      {
        title: "DLQ, stale-job recovery and escalation",
        text: "Poison messages route to a dead-letter queue, a Kubernetes CronJob resumes stale jobs, and failures that need a human open a Salesforce case. An admin retry API covers the rest.",
      },
      {
        title: "Parallel HMAC-signed number porting",
        text: "Number porting runs as a parallel flow through an HMAC-signed gateway client, coordinated with the main cancellation.",
      },
      {
        title: "A consumer library that cannot drop work",
        text: "The shared SQS library now deletes only after success, extends visibility with heartbeats, guards handlers with watchdog timeouts and offers opt-in bounded concurrency with a FIFO-safe sequential fallback.",
      },
    ],
    tradeoffs: [
      {
        title: "At-least-once, made harmless",
        text: "SQS will redeliver. Every step checks its own status first, so a redelivered message resumes work instead of repeating it.",
      },
      {
        title: "Optimistic over pessimistic locking",
        text: "Version checks on the job document let any pod pick up work without a global lock; the loser of a race simply re-reads.",
      },
      {
        title: "Concurrency is opt-in",
        text: "Bounded parallelism helps throughput, but FIFO queues keep sequential processing so ordering guarantees survive.",
      },
      {
        title: "Recovery is part of the feature",
        text: "CronJob recovery, DLQs and escalation cases were designed with the happy path, not added after the first incident.",
      },
    ],
    impact: [
      { figure: "7", text: "idempotent steps, now live in production." },
      { figure: "0", text: "silently dropped messages: delete happens only after success." },
      { figure: "FIFO", text: "ordering preserved alongside opt-in bounded concurrency." },
    ],
    links: [],
  },
  {
    slug: "catalog-scale",
    tab: "Catalog & Scale",
    strip: "Performance & concurrency · Vonage",
    year: "2025–26",
    title: "Enterprise Catalog Scale, P1 Latency & Concurrency",
    heading: "Stopping 60-second timeouts across 1,600-location accounts.",
    copy: "Collapsed N per-location catalog builds into 1 per parent account (up to 1,600 locations) using Redis/MongoDB family caching, Redisson distributed locks, bulk lookups and parallel loads. Also cut a P1 MongoDB query from ~60 s to 5–7 ms, fixed Zuora batch thread-permit leaks in production (pool draining 20→0 and ~40-min blocks down to 0 lost permits and 60 s bounded waits), and closed cross-account 403 authorization gaps across 5 Spring Boot microservices.",
    stack: ["Java", "Redis", "Redisson", "MongoDB", "Spring Boot", "Zuora"],
    demo: "catalog",
    lede: "Four performance and concurrency fixes in a billing and provisioning platform, each one removing a failure mode rather than tuning around it.",
    context:
      "Client production systems · Noduco Software for Vonage · 2025–26. Source code is confidential; diagrams are simplified.",
    problem: [
      "For enterprise accounts with up to 1,600 locations, the portal built a catalog once per location. The backend took about two minutes against a 60-second gateway limit, so users saw 504s.",
      "Elsewhere, a P1 order query scanned whole collections with regex filters, a Zuora billing batch service leaked thread permits until its 20-thread pool starved to 0–1 (blocking batches up to ~40 minutes), and partner users hit cross-account 403s when ordering for child accounts.",
    ],
    architecture: [
      {
        title: "Build once per parent account",
        text: "A family-level Redis/MongoDB cache keyed by the parent account turns N per-location builds into 1, with bulk lookups and parallel CompletableFuture loads.",
      },
      {
        title: "Redisson fair lock with double-checked rebuild",
        text: "Concurrent requests queue behind one builder. After acquiring the lock, the builder re-checks the cache so waiting requests never rebuild a fresh entry.",
      },
      {
        title: "Index-friendly equality filters",
        text: "The P1 query path moved from collection-scanning regexes to indexed equality lookups across order repositories.",
      },
      {
        title: "Exact per-batch permit leases",
        text: "Zuora batch workers take permit leases released exactly once after all workers terminate, with 60 s bounded parent waits, worker-side billing and catalog-cache completion before account-lock release, a lease reaper and a rollback toggle. Live in production at 20/20 permits (0 lost; 21/21 long batches cleaned up cleanly).",
      },
      {
        title: "Fail-closed authorization",
        text: "Partner/parent relationship checks across 5 Spring Boot microservices deny by default, and carrier APIs use HMAC-signed authentication.",
      },
    ],
    tradeoffs: [
      {
        title: "Queue briefly rather than fan out",
        text: "Waiting behind one fair lock costs a request a few seconds; letting N builds race costs everyone a 504.",
      },
      {
        title: "Correctness before cleverness",
        text: "The double-checked rebuild means the lock protects both the database and the cache from duplicate work.",
      },
      {
        title: "Release exactly once, then reap",
        text: "Permits return only after every worker terminates; a reaper reclaims anything a crash leaves behind, and a toggle allows instant rollback.",
      },
      {
        title: "Deny when the relationship is unknown",
        text: "Authorization that fails closed turns a confusing 403 into an explicit, testable rule.",
      },
    ],
    impact: [
      { figure: "1,600→1", text: "catalog builds per parent account; ~12 s cold build for a 371-location account in QA." },
      { figure: "5–7 ms", text: "P1 MongoDB query, down from ~60 s (measured in QA)." },
      { figure: "5", text: "microservices with fail-closed partner/parent authorization." },
    ],
    links: [],
  },
  {
    slug: "bedrock-agent",
    tab: "Bedrock & Evals",
    strip: "Applied AI · AWS Bedrock",
    year: "2026",
    title: "Guarded Bedrock Agent, Cache Economics & Evals",
    heading: "Production LLM tooling governed by replay data, not hype.",
    copy: "Built a guarded agentic workflow on AWS Bedrock (Claude, TypeScript) used across 70+ support and delivery tickets with masked read-only production access, human-in-the-loop writes, subagent budgets and non-retried uncertain mutations. Replayed real sessions to cut modelled spend 18%, and ran a hand-labelled eval that kept noisy ticket memory off by default.",
    stack: ["AWS Bedrock", "Claude", "TypeScript", "Prompt Caching", "Evals"],
    demo: "cache",
    lede: "A personal agent workflow for support and delivery tickets, bounded by guardrails and tuned with replayed sessions and hand-labelled evals.",
    context: "Personal workflow on AWS Bedrock (Claude) · 2026",
    problem: [
      "Support and delivery tickets mean reading across production systems, where a careless write or a leaked field is expensive.",
      "An LLM agent speeds that work up only if its access is bounded and its cost is measured rather than guessed. Defaults that sound cheaper — longer cache lifetimes, more memory — are not automatically better.",
    ],
    architecture: [
      {
        title: "Masked, read-only production access",
        text: "The agent reads production data through masked, read-only access. Writes are proposed, not performed.",
      },
      {
        title: "Human-in-the-loop writes",
        text: "Every mutation waits for explicit approval, and audit logs record each decision.",
      },
      {
        title: "Subagent budgets",
        text: "Child agents run under explicit budgets so a runaway investigation cannot burn unbounded tokens.",
      },
      {
        title: "Uncertain mutations are never retried",
        text: "If the agent cannot verify whether a write landed, it stops and reports instead of retrying.",
      },
      {
        title: "Session replay for cache policy",
        text: "Real sessions were replayed against candidate prompt-cache policies to choose one with data.",
      },
    ],
    tradeoffs: [
      {
        title: "Measure before you cache",
        text: "A 1-hour cache TTL looked cheaper on paper; replay showed it raised spend by 7%.",
      },
      {
        title: "Warm what comes back",
        text: "5-minute cache warming at a 73% return rate, plus deferred context compaction, cut modelled LLM spend by 18%.",
      },
      {
        title: "Memory has to earn its place",
        text: "A hand-labelled eval on real tickets found 45.5% noise in ticket memory, so it stays off by default.",
      },
      {
        title: "Stop when unsure",
        text: "Non-retried uncertain mutations trade a little automation for zero duplicate writes.",
      },
    ],
    impact: [
      { figure: "70+", text: "support and delivery tickets handled with the guarded workflow." },
      { figure: "−18%", text: "modelled LLM spend after replay-driven cache tuning." },
      { figure: "45.5%", text: "noise found in ticket memory, which now stays off by default." },
    ],
    links: [
      {
        label: "jig-bedrock",
        href: "https://github.com/ClawdBuilder/jig-bedrock",
        note: "Public: Claude on AWS Bedrock for the Pi coding agent.",
      },
    ],
  },
  {
    slug: "muster",
    tab: "Muster",
    strip: "Fail-closed CLI & TUI · Open source",
    year: "2026",
    title: "Muster: Cross-Platform CLI Roll Call & Safe Updater",
    heading: "Audit every tool on PATH without running an unknown binary.",
    copy: "Designed and shipped a single-binary Rust CLI and Ratatui TUI (Windows, Linux and WSL) that scans PATH, attributes installs across 7 package managers (mise, npm, uv tool, cargo install, SDKMAN, nvm and rustup) plus a curated catalog for coding agents, and updates, holds or adopts binaries safely. Unidentified files are never executed, Go build metadata is read passively from disk, private package names never leave the machine, and tests run against deterministic virtual Windows and WSL fixtures.",
    stack: ["Rust", "Ratatui", "Windows / Linux / WSL", "SHA-256", "Fake-OS Fixtures"],
    demo: "muster",
    lede: "A zero-setup terminal roll call that inventories every CLI program and coding agent on PATH, checks updates safely, and never executes an unidentified file.",
    context: "Open source (MIT) · Personal project · 2026",
    problem: [
      "Modern developer machines scatter CLI binaries and coding agents across npm, cargo, uv, mise, nvm, SDKMAN, rustup, winget and hand-copied folders on PATH. Knowing what is installed, which manager owns it, what is shadowed and what is outdated turns into ad-hoc shell commands.",
      "Naive updaters run --version on arbitrary executables found on PATH, leak internal package names to public registries, or overwrite binaries in place without a safe way back.",
    ],
    architecture: [
      {
        title: "Three-tier attribution without a bloated catalog",
        text: "A ManagerAdapter seam reads the native records of 7 managers (mise, npm, uv tool, cargo install, SDKMAN, nvm/nvm-windows and rustup) once per scan, keeping the curated catalog small for coding agents, self-updating binaries and server-pinned tools like Concourse fly.",
      },
      {
        title: "Fail-closed identification and passive binary inspection",
        text: "A file on PATH is never executed unless matched by a manager's own records or a catalog entry plus corroborating evidence. For unknown Go binaries, Muster parses embedded Go build info directly from the file bytes without running it.",
      },
      {
        title: "Reversible adoption, holds and verified self-update",
        text: "Hand-copied programs can be adopted by winget or mise: Muster installs the managed copy, runs it by full path to verify it starts, and only then moves the old copy to a restore folder. Self-update verifies SHA256SUMS and smoke-tests the new binary before swapping.",
      },
      {
        title: "Zero private-name leakage over the network",
        text: "npm packages marked \"private\": true are never queried on the public registry, scoped packages query only their own registry, and unknown Go module paths never leave the machine. Offline mode disables all web requests.",
      },
      {
        title: "Deterministic virtual-machine test harness",
        text: "Every OS, filesystem, process and HTTP boundary sits behind a System trait. Integration and TUI tests run against made-up Windows and Linux-WSL machine fixtures with golden JSON snapshots — never touching the host machine or the network.",
      },
    ],
    tradeoffs: [
      {
        title: "Never execute on name alone",
        text: "A file whose filename matches a known tool without a second proof is marked \"likely\" and skipped. Coverage is traded for a hard rule against executing arbitrary files on PATH.",
      },
      {
        title: "Delegate updates to the owner",
        text: "Muster never fights a package manager by overwriting files itself. It surfaces the manager's exact update or uninstall command behind a confirmation gate and lets the owner perform the mutation.",
      },
      {
        title: "Move aside before deleting",
        text: "Removing or adopting a hand-copied binary moves it to a local restore folder so muster restore can put it back immediately if anything downstream breaks.",
      },
      {
        title: "Never elevate privileges",
        text: "Muster never requests sudo or administrator rights. On Windows, winget triggers standard UAC prompts itself; on Linux, privileged commands are shown as copyable hints.",
      },
    ],
    impact: [
      { figure: "7", text: "package manager adapters plus curated coding-agent catalog and winget adoption." },
      { figure: "0", text: "untrusted binary executions or private package lookups over the network." },
      { figure: "1", text: "static binary across Windows, Linux and WSL (MIT, zero setup)." },
    ],
    links: [
      {
        label: "muster",
        href: "https://github.com/ClawdBuilder/muster",
        note: "Single-binary Rust CLI & Ratatui TUI for auditing, updating and adopting PATH tools safely.",
      },
    ],
  },
];

export type ProofRow = {
  year: string;
  system: string;
  detail?: string;
  stack: string;
  outcome: string;
};

export const proofRows: ProofRow[][] = [
  [
    {
      year: "2026",
      system: "Jig ecosystem",
      detail: "jig-next · jig-bedrock · jig-herdr",
      stack: "TypeScript, Node.js, MCP, OS Sandbox, OpenTelemetry",
      outcome: "Fail-closed floor · 3 teammates use parts",
    },
    {
      year: "2026",
      system: "Muster CLI & TUI",
      detail: "github.com/ClawdBuilder/muster",
      stack: "Rust, Ratatui, 7 manager adapters, fake-OS fixtures",
      outcome: "Single static binary (Win/Linux/WSL) · 0 untrusted execs",
    },
    {
      year: "2026",
      system: "Enterprise voice cancellation state machine",
      stack: "Spring Boot, MongoDB, AWS SQS, Kubernetes CronJob",
      outcome: "7-step idempotent workflow live in production",
    },
    {
      year: "2026",
      system: "Shared AWS SQS consumer library",
      stack: "Java, AWS SQS, heartbeats, bounded concurrency",
      outcome: "Silent message loss fixed · FIFO-safe",
    },
    {
      year: "2026",
      system: "Guarded Bedrock agent & cache evals",
      stack: "AWS Bedrock (Claude), TypeScript, session replay",
      outcome: "70+ tickets · −18% modelled spend",
    },
    {
      year: "2026",
      system: "Zuora batch concurrency fix",
      stack: "Java, exact per-batch permit leases, worker-side post-steps, lease reaper",
      outcome: "Live in prod · 20→0 leaks fixed, 0 lost permits (20/20 steady)",
    },
    {
      year: "2026",
      system: "Greenfield usage-billing libraries",
      stack: "Java 25, Spring Boot 4, Amazon MSK (Kafka), S3",
      outcome: "In progress · MSK IAM/SCRAM, AES-256-GCM",
    },
  ],
  [
    {
      year: "2025–26",
      system: "Enterprise catalog family cache",
      stack: "Redis, Redisson fair locks, MongoDB",
      outcome: "1,600 → 1 build per parent account",
    },
    {
      year: "2025–26",
      system: "Cross-service auth & carrier API security",
      stack: "5 Spring Boot microservices, HMAC signing",
      outcome: "Fail-closed checks · cross-account 403s gone",
    },
  ],
  [
    {
      year: "2025",
      system: "P1 MongoDB order query",
      stack: "MongoDB, indexed equality lookups",
      outcome: "~60 s → 5–7 ms",
    },
  ],
  [
    {
      year: "2023–26",
      system: "Production forensics & Python tooling",
      stack: "Billing, provisioning, Salesforce, Python",
      outcome: "300+ incidents (7 P1, 17 P2) · 48 eng tickets",
    },
  ],
];

// Bio: plain strings and highlighted facts, rendered in order.
export type Rich = (string | { b: string })[];

export const about = {
  heading: ["Backend depth meets", "applied AI discipline."] as const,
  paragraphs: [
    [
      "Mriganka has spent ",
      { b: "four years" },
      " building and operating resilient backend microservices at ",
      { b: "Noduco Software for Vonage" },
      " — enterprise billing, provisioning and telecom workflows on Java, Spring Boot, MongoDB, Redis, AWS and Kubernetes. Alongside feature work he has resolved ",
      { b: "300+ production incidents" },
      " (7 P1, 17 P2), turning recurring root causes into 48 engineering tickets and permanent fixes.",
    ],
    [
      "Today he pairs that rigor with applied AI: ",
      { b: "Jig" },
      ", an open-source zero-trust governance layer and MCP gateway for AI coding agents, and ",
      { b: "guarded AWS Bedrock workflows" },
      " validated by session replay and hand-labelled evals.",
    ],
  ] as Rich[],
  cta: { lead: "Open to relocation or remote roles —", action: "Start a conversation", href: "#contact" },
};

export const stackGroups = [
  {
    title: "Distributed Backend",
    items: ["Java (8, 11, 25)", "Spring Boot", "Kafka (MSK)", "MongoDB", "Redis / Redisson", "AWS SQS", "AWS S3", "Kubernetes"],
  },
  {
    title: "Applied AI & Governance",
    items: [
      "Agentic Systems",
      "MCP Gateways",
      "Fail-Closed Policy Floors",
      "OS Sandboxing",
      "AWS Bedrock (Claude)",
      "Prompt Caching",
      "Empirical Evals",
    ],
  },
  {
    title: "Production Forensics",
    items: [
      "Idempotent State Machines",
      "Concurrency & Locking",
      "Fail-Closed Auth",
      "HMAC Signing",
      "OpenSearch",
      "Python Tooling",
    ],
  },
];

export type ExpertiseCard = {
  id: "scale" | "events" | "governance";
  n: string;
  area: string;
  title: string;
  desc: string;
  proof: { k: string; v: string; accent?: boolean }[];
  links: { label: string; href: string }[];
};

export const expertise: { subtitle: string; cards: ExpertiseCard[] } = {
  subtitle:
    "Four years of resilient Java/Spring Boot distributed workflows and production performance fixes, now extended to fail-closed AI guardrails — backed by measured outcomes.",
  cards: [
    {
      id: "scale",
      n: "01",
      area: "Distributed Scale & Concurrency",
      title: "Stopping bottlenecks under enterprise load",
      desc: "Redisson fair locks and parent-family caching collapse per-location catalog rebuilds; indexed MongoDB equality paths and exact per-batch permit leases fix latency and leaks.",
      proof: [
        { k: "N → 1", v: "parent catalog builds · up to 1,600 locations; ~12 s for 371 in QA" },
        { k: "~60 s → 5–7 ms", v: "P1 MongoDB query (QA)" },
        { k: "0 lost permits", v: "Zuora batch pool 20/20 steady in prod (was 20→0; ~40 min → 60 s wait)" },
      ],
      links: [{ label: "Read case study", href: "/work/catalog-scale/" }],
    },
    {
      id: "events",
      n: "02",
      area: "Event-Driven Reliability & Forensics",
      title: "Recoverable workflows that never drop work",
      desc: "Idempotent state machines and delete-after-success SQS consumers that survive timeouts and crashed pods, plus fail-closed 5-service auth, HMAC signing and Python reconciliation tools.",
      proof: [
        { k: "7-step FSM", v: "idempotent workflow live in production" },
        { k: "5 services", v: "fail-closed auth + HMAC signing" },
        { k: "300+ incidents", v: "7 P1, 17 P2 · 48 engineering tickets" },
      ],
      links: [{ label: "Read case study", href: "/work/event-workflows/" }],
    },
    {
      id: "governance",
      n: "03",
      area: "Applied AI Governance & LLM Economics",
      title: "Fail-closed agents guided by empirical evals",
      desc: "A zero-trust MCP gateway with SHA-256-bound diff approvals, plus guarded AWS Bedrock workflows tuned by session replay and hand-labelled evals.",
      proof: [
        {
          k: "−18%",
          v: "modelled LLM spend: 5-min warming at a 73% return rate + deferred compaction (a 1-hour TTL was +7%)",
          accent: true,
        },
        { k: "45.5%", v: "ticket-memory noise found by eval · memory stays off" },
        { k: "70+ tickets", v: "guarded Bedrock workflow · 3 teammates use parts of Jig" },
      ],
      links: [
        { label: "Jig case study", href: "/work/jig/" },
        { label: "Bedrock case study", href: "/work/bedrock-agent/" },
      ],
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
