"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Sticky folders (CSS) plus a scrubbed depth recede (GSAP) as the next folder
 * slides over. The CSS stack works without this component's effects.
 */
export function StackedFolders({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const folders = Array.from(el.querySelectorAll<HTMLElement>("[data-folder]"));
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 900px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)",
      () => {
        folders.slice(0, -1).forEach((folder, i) => {
          const next = folders[i + 1];
          const inner = folder.querySelector(".folder-inner");
          const scrim = folder.querySelector(".folder-scrim");
          gsap
            .timeline({
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: "top " + (68 + (i + 1) * 52) + "px",
                scrub: true,
              },
            })
            .to(inner, { scale: 0.965, y: -10, ease: "none" }, 0)
            .to(scrim, { opacity: 0.42, ease: "none" }, 0);
        });
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="folder-stack">
      {children}
    </div>
  );
}
