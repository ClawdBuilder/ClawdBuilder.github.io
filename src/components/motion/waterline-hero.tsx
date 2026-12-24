"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { hero, resumeOptions } from "@/lib/content";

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
 * outline below. Desktop fine pointers can also grab and pull the waterline
 * seam up/down; releasing snaps it back to the Policy Floor with expo.out.
 */
export function WaterlineHero() {
  const root = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const startY = useRef(0);
  const pullProxy = useRef({ val: 0 });
  const [isGrabbing, setIsGrabbing] = useState(false);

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
          { "--seam-scroll": "54%" },
          { "--seam-scroll": "42%", ease: "none", scrollTrigger: scrub() },
        );
      },
    );
    return () => mm.revert();
  }, []);

  function onSeamDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const el = root.current;
    if (!el) return;
    gsap.killTweensOf(pullProxy.current);
    dragging.current = true;
    startY.current = e.clientY;
    setIsGrabbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onSeamMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    const el = root.current;
    if (!el) return;
    const h = el.clientHeight || 800;
    const pct = ((e.clientY - startY.current) / h) * 100;
    const clamped = Math.max(-14, Math.min(7, pct));
    pullProxy.current.val = clamped;
    el.style.setProperty("--seam-pull", clamped.toFixed(2) + "%");
  }

  function onSeamUp(e: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    dragging.current = false;
    setIsGrabbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const el = root.current;
    if (!el) return;
    gsap.to(pullProxy.current, {
      val: 0,
      duration: 0.5,
      ease: "expo.out",
      onUpdate: () => {
        el.style.setProperty("--seam-pull", pullProxy.current.val.toFixed(2) + "%");
      },
    });
  }

  return (
    <section ref={root} className={"hero" + (isGrabbing ? " is-grabbing" : "")} aria-labelledby="hero-title">
      <div className="hero-field" aria-hidden="true" />
      <h1 id="hero-title" className="hero-layer hero-layer--solid">
        <Lines />
      </h1>
      <div className="hero-layer hero-layer--hollow" aria-hidden="true">
        <Lines />
      </div>
      <div
        className="hero-seam-handle"
        aria-hidden="true"
        onPointerDown={onSeamDown}
        onPointerMove={onSeamMove}
        onPointerUp={onSeamUp}
        onPointerCancel={onSeamUp}
      >
        <span className="hero-seam-hint mono">Drag waterline ↕</span>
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
          {resumeOptions.map((r) => (
            <a
              key={r.id}
              className="btn btn--line-ink"
              href={r.href}
              target="_blank"
              rel="noopener"
            >
              <span className="btn-long">{r.label} (PDF)</span>
              <span className="btn-short">{r.shortLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
