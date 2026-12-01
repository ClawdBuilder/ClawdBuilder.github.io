import { ArrowRight } from "lucide-react";
import { expertise, type ExpertiseCard } from "@/lib/content";
import { EventsDiagram, GovernanceDiagram, ScaleDiagram } from "./expertise-diagrams";

const DIAGRAMS: Record<ExpertiseCard["id"], () => React.JSX.Element> = {
  scale: ScaleDiagram,
  events: EventsDiagram,
  governance: GovernanceDiagram,
};

/** "Core expertise": three architecture cards, each with its measured proof. */
export function CoreExpertise() {
  return (
    <section id="impact" className="expertise" aria-labelledby="impact-title">
      <div className="xp-head">
        <h2 id="impact-title" className="section-title">
          Core <span className="tone">expertise.</span>
        </h2>
        <p className="xp-sub">{expertise.subtitle}</p>
      </div>
      <div className="xp-grid">
        {expertise.cards.map((card) => {
          const Diagram = DIAGRAMS[card.id];
          return (
            <article key={card.id} className="xp-card" aria-labelledby={"xp-" + card.id}>
              <div className="xp-in">
                <div className="xp-canvas">
                  <Diagram />
                </div>
                <div className="xp-body">
                  <p className="xp-eyebrow mono">
                    {card.n} · {card.area}
                  </p>
                  <h3 id={"xp-" + card.id} className="xp-title">
                    {card.title}
                  </h3>
                  <p className="xp-desc">{card.desc}</p>
                  <dl className="xp-proof">
                    {card.proof.map((p) => (
                      <div key={p.k} data-accent={p.accent ? "true" : undefined}>
                        <dt>{p.k}</dt>
                        <dd>{p.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="xp-links">
                    {card.links.map((l) => (
                      <a key={l.href} className="text-link" href={l.href}>
                        {l.label}
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
