"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Carries the hero's Policy Waterline down the page: as the heading crosses
 * the viewport midline on scroll, its solid ink wipes cleanly over a hollow
 * architectural outline. Always solid in reduced-motion and no-JS.
 */
export function WaterlineHeading({
  id,
  lead,
  accent,
  className = "section-title",
}: {
  id: string;
  lead: string;
  accent?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const solid = el.querySelector<HTMLElement>(".wl-solid");
    if (!solid) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        solid,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 58%",
            scrub: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapRef} className="wl-heading-wrap">
      <div className={className + " wl-hollow"} aria-hidden="true">
        {lead} {accent ? <span className="tone">{accent}</span> : null}
      </div>
      <h2 id={id} className={className + " wl-solid"}>
        {lead} {accent ? <span className="tone">{accent}</span> : null}
      </h2>
    </div>
  );
}
