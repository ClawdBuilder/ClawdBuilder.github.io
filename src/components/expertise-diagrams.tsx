/* Static architecture diagrams for "Core expertise". Paths are always drawn
   in full; motion is a dash overlay on top, so nothing is ever half-drawn. */

type Dir = "r" | "d" | "u";
function head(x: number, y: number, dir: Dir = "r") {
  if (dir === "d") return "M" + (x - 3.5) + " " + (y - 5) + " L" + x + " " + y + " L" + (x + 3.5) + " " + (y - 5);
  if (dir === "u") return "M" + (x - 3.5) + " " + (y + 5) + " L" + x + " " + y + " L" + (x + 3.5) + " " + (y + 5);
  return "M" + (x - 5) + " " + (y - 3.5) + " L" + x + " " + y + " L" + (x - 5) + " " + (y + 3.5);
}
const r1 = (n: number) => Math.round(n * 10) / 10;

const LOCS = ["loc 01", "loc 02", "loc 03", "loc …", "loc N"];

export function ScaleDiagram() {
  return (
    <svg
      className="xd"
      viewBox="0 0 340 210"
      role="img"
      aria-label="N child-location requests fan in to one Redisson fair lock, which builds the Redis and MongoDB family cache once: one build per parent account."
    >
      <text className="xd-s xd-start" x="8" y="14">
        N child locations
      </text>
      {LOCS.map((label, i) => {
        const cy = 38 + i * 30;
        const ty = 98 + (i - 2) * 5;
        const d = "M62 " + cy + " C 86 " + cy + ", 80 " + ty + ", 104 " + ty;
        return (
          <g key={label}>
            <path className="xd-path" d={d} />
            <path className="xd-flow" d={d} style={{ animationDelay: -0.24 * i + "s" }} />
            <rect className="xd-node" x="8" y={cy - 10} width="54" height="20" />
            <text className="xd-t xd-t--sm" x="35" y={cy}>
              {label}
            </text>
          </g>
        );
      })}
      <rect className="xd-halo" x="98" y="70" width="92" height="56" />
      <rect className="xd-node xd-node--key" x="104" y="76" width="80" height="44" />
      <text className="xd-t xd-t--key" x="144" y="92">
        REDISSON
      </text>
      <text className="xd-t xd-t--key" x="144" y="105">
        FAIR LOCK
      </text>
      <path className="xd-path" d="M184 98 H205" />
      <path className="xd-flow" d="M184 98 H205" />
      <path className="xd-head" d={head(206, 98)} />
      <rect className="xd-node" x="206" y="76" width="66" height="44" />
      <text className="xd-t" x="239" y="92">
        FAMILY
      </text>
      <text className="xd-t" x="239" y="105">
        CACHE
      </text>
      <text className="xd-s" x="239" y="134">
        Redis · MongoDB
      </text>
      <path className="xd-path xd-path--out" d="M272 98 H329" />
      <path className="xd-flow" d="M272 98 H329" />
      <path className="xd-head xd-head--out" d={head(332, 98)} />
      <text className="xd-t xd-t--accent" x="302" y="87">
        1 build
      </text>
      <text className="xd-s" x="302" y="111">
        / parent
      </text>
      <line className="xd-rule" x1="8" x2="332" y1="178" y2="178" />
      <text className="xd-s" x="170" y="196">
        built to stop 60 s gateway 504s
      </text>
    </svg>
  );
}

export function EventsDiagram() {
  return (
    <svg
      className="xd"
      viewBox="0 0 340 210"
      role="img"
      aria-label="An API event enters a seven-step state machine with optimistic locking, which hands work to AWS SQS with heartbeats. Delayed requeues loop back, poison messages go to a dead-letter queue and a Kubernetes CronJob resumes stale jobs."
    >
      <path className="xd-path xd-path--dash" d="M282 74 C 282 34, 147 34, 147 54" />
      <path className="xd-head xd-head--dash" d={head(147, 56, "d")} />
      <text className="xd-s" x="214" y="26">
        delayed requeue
      </text>
      <rect className="xd-node" x="6" y="74" width="58" height="36" />
      <text className="xd-t" x="35" y="86">
        API
      </text>
      <text className="xd-t" x="35" y="98">
        EVENT
      </text>
      <path className="xd-path" d="M64 92 H87" />
      <path className="xd-flow" d="M64 92 H87" />
      <path className="xd-head" d={head(88, 92)} />
      <rect className="xd-node xd-node--key" x="88" y="60" width="118" height="64" />
      <text className="xd-t xd-t--key" x="147" y="74">
        7-STEP FSM
      </text>
      <line className="xd-track" x1="103" x2="191" y1="92" y2="92" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect
          key={i}
          className={"xd-cell" + (i < 4 ? " is-done" : i === 4 ? " is-active" : "")}
          x={r1(98 + i * 14.67)}
          y="87"
          width="10"
          height="10"
        />
      ))}
      <text className="xd-s" x="147" y="111">
        optimistic lock
      </text>
      <path className="xd-path" d="M206 92 H229" />
      <path className="xd-flow" d="M206 92 H229" />
      <path className="xd-head" d={head(230, 92)} />
      <rect className="xd-node" x="230" y="74" width="104" height="36" />
      <text className="xd-t" x="282" y="86">
        AWS SQS
      </text>
      <text className="xd-s" x="282" y="99">
        + heartbeats
      </text>
      <path className="xd-path xd-path--dash" d="M306 110 V147" />
      <path className="xd-head xd-head--dash" d={head(306, 149, "d")} />
      <text className="xd-s xd-end" x="299" y="122">
        poison
      </text>
      <rect className="xd-node xd-node--warn" x="270" y="150" width="64" height="30" />
      <text className="xd-t" x="302" y="165">
        DLQ
      </text>
      <rect className="xd-node" x="88" y="150" width="118" height="30" />
      <text className="xd-t" x="147" y="165">
        K8S CRONJOB
      </text>
      <path className="xd-path xd-path--dash" d="M147 150 V127" />
      <path className="xd-head xd-head--dash" d={head(147, 125, "u")} />
      <text className="xd-s xd-start" x="154" y="138">
        resume stale job
      </text>
    </svg>
  );
}

const VERDICTS = [
  { y: 27, label: "ALLOW", tone: "allow" },
  { y: 48, label: "ASK", tone: "ask" },
  { y: 69, label: "DENY", tone: "deny" },
];
const yv = (v: number) => r1(128 + ((112 - v) / 37) * 58);
const STEP = "M20 " + yv(100) + " H123 V" + yv(107) + " H226 V" + yv(82) + " H330";

export function GovernanceDiagram() {
  return (
    <svg
      className="xd"
      viewBox="0 0 340 210"
      role="img"
      aria-label="A coding agent's tool calls pass through Jig's policy floor (OS sandbox, PII masking) and resolve to allow, ask or deny. Below, replayed sessions: a 1-hour cache TTL raised modelled spend 7%; 5-minute warming cut it 18%."
    >
      <rect className="xd-node" x="6" y="30" width="70" height="36" />
      <text className="xd-t" x="41" y="42">
        CODING
      </text>
      <text className="xd-t" x="41" y="55">
        AGENT
      </text>
      <path className="xd-path" d="M76 48 H99" />
      <path className="xd-flow" d="M76 48 H99" />
      <path className="xd-head" d={head(100, 48)} />
      <rect className="xd-halo" x="94" y="8" width="130" height="80" />
      <rect className="xd-node xd-node--key" x="100" y="14" width="118" height="68" />
      <text className="xd-t xd-t--key" x="159" y="30">
        JIG POLICY FLOOR
      </text>
      <text className="xd-s" x="159" y="50">
        OS sandbox
      </text>
      <text className="xd-s" x="159" y="65">
        PII mask
      </text>
      {VERDICTS.map((v) => {
        const d = "M218 48 C 234 48, 234 " + v.y + ", 249 " + v.y;
        return (
          <g key={v.label} data-tone={v.tone}>
            <path className="xd-verdict-path" d={d} />
            <rect className="xd-chip" x="250" y={v.y - 9} width="72" height="18" />
            <text className="xd-t xd-t--chip" x="286" y={v.y}>
              {v.label}
            </text>
          </g>
        );
      })}
      <line className="xd-rule" x1="6" x2="334" y1="102" y2="102" />
      <text className="xd-s xd-start" x="6" y="112">
        modelled spend · session replay
      </text>
      <line className="xd-ref" x1="20" x2="330" y1={yv(100)} y2={yv(100)} />
      <path className="xd-step" d={STEP} />
      <path className="xd-step xd-step--win" d={"M226 " + yv(82) + " H330"} />
      <text className="xd-t xd-t--bad" x="174.5" y={yv(107) - 8}>
        +7%
      </text>
      <text className="xd-t xd-t--win" x="278" y={yv(82) - 11}>
        −18%
      </text>
      <text className="xd-s" x="71.5" y="199">
        baseline 100
      </text>
      <text className="xd-s" x="174.5" y="199">
        1-hour TTL
      </text>
      <text className="xd-s" x="278" y="199">
        5-min warming
      </text>
    </svg>
  );
}
