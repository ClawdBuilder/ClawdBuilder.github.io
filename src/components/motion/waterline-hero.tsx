"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { hero, person } from "@/lib/content";

function Lines() {
  return (
    <span className="hero-lines">
      {hero.lines.map((line) => (
        <span className="hero-line" key={line}>
          <span className="hero-line-inner">{line}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Two identical type layers clipped at the waterline: solid ink above, hollow
 * outline below. Entry is pure CSS (first paint, no JS); the scroll shear is
 * GSAP, desktop only.
 */
export function WaterlineHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const scrub = () => ({
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        });
        gsap.to(el.querySelector(".hero-layer--solid .hero-lines"), {
          xPercent: -4,
          ease: "none",
          scrollTrigger: scrub(),
        });
        gsap.to(el.querySelector(".hero-layer--hollow .hero-lines"), {
          xPercent: 4,
          ease: "none",
          scrollTrigger: scrub(),
        });
        gsap.fromTo(
          el,
          { "--seam": "54%" },
          { "--seam": "42%", ease: "none", scrollTrigger: scrub() },
        );
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero-field" aria-hidden="true" />
      <h1 id="hero-title" className="hero-layer hero-layer--solid">
        <Lines />
      </h1>
      <div className="hero-layer hero-layer--hollow" aria-hidden="true">
        <Lines />
      </div>
      <p className="hero-coords">
        <span>{hero.coordinates[0]}</span>
        <span>{hero.coordinates[1]}</span>
      </p>
      <div className="hero-foot on-accent">
        <p className="hero-summary">{hero.summary}</p>
        <div className="hero-actions">
          <a className="btn btn--ink" href="#work">
            Explore systems
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            className="btn btn--line-ink"
            href={person.resumes.backend}
            target="_blank"
            rel="noopener"
          >
            <span className="btn-long">Backend Resume (PDF)</span>
            <span className="btn-short">Backend PDF</span>
          </a>
          <a
            className="btn btn--line-ink"
            href={person.resumes.appliedAi}
            target="_blank"
            rel="noopener"
          >
            <span className="btn-long">Applied AI Resume (PDF)</span>
            <span className="btn-short">Applied AI PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
