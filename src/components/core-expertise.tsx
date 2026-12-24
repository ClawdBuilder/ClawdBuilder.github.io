"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { expertise, type ExpertiseCard } from "@/lib/content";
import { WaterlineHeading } from "@/components/motion/waterline-heading";
import { EventsDiagram, GovernanceDiagram, ScaleDiagram } from "./expertise-diagrams";

const DIAGRAMS: Record<ExpertiseCard["id"], () => React.JSX.Element> = {
  scale: ScaleDiagram,
  events: EventsDiagram,
  governance: GovernanceDiagram,
};

/**
 * Interactive "What I build" pillars: hovering or focusing any measured proof
 * highlights its plain-English mechanism and activates the card's architecture trace.
 */
export function CoreExpertise() {
  const [activeProof, setActiveProof] = useState<Record<string, number>>({
    scale: 0,
    governance: 0,
    events: 0,
  });

  return (
    <section id="impact" className="expertise" aria-labelledby="impact-title">
      <div className="xp-head">
        <WaterlineHeading id="impact-title" lead="What I" accent="build." />
        <p className="xp-sub">{expertise.subtitle}</p>
      </div>
      <div className="xp-grid">
        {expertise.cards.map((card) => {
          const Diagram = DIAGRAMS[card.id];
          const activeIdx = activeProof[card.id] ?? 0;
          const activeItem = card.proof[activeIdx] ?? card.proof[0];

          return (
            <article key={card.id} className="xp-card" aria-labelledby={"xp-" + card.id}>
              <div className="xp-in">
                <div className="xp-canvas">
                  <Diagram />
                </div>
                <div className="xp-body">
                  <p className="xp-area">{card.area}</p>
                  <h3 id={"xp-" + card.id} className="xp-title">
                    {card.title}
                  </h3>
                  <p className="xp-desc">{card.desc}</p>
                  <div className="xp-proof" role="list" aria-label={card.area + " outcomes"}>
                    {card.proof.map((p, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <button
                          key={p.k}
                          type="button"
                          className="xp-proof-item"
                          data-active={isActive ? "true" : undefined}
                          data-accent={p.accent ? "true" : undefined}
                          aria-pressed={isActive}
                          onMouseEnter={() => setActiveProof((prev) => ({ ...prev, [card.id]: idx }))}
                          onFocus={() => setActiveProof((prev) => ({ ...prev, [card.id]: idx }))}
                          onClick={() => setActiveProof((prev) => ({ ...prev, [card.id]: idx }))}
                        >
                          <span className="xp-proof-k">{p.k}</span>
                          <span className="xp-proof-v">{p.v}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="xp-detail" aria-live="polite">
                    <strong>How:</strong> {activeItem.detail}
                  </p>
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
