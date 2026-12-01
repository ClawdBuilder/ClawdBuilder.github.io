"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Sticky folders (CSS) plus a scrubbed depth recede (GSAP) as the next folder
 * slides over. The CSS stack works without this component's effects.
 *
 * A folder taller than its slot would pin before its bottom is on screen, hide
 * that part under the next folder and unpin before the others. --fit-top caps
 * each folder's sticky top at (viewport height - folder height), so it scrolls
 * fully into view first and every folder releases together.
 */
export function StackedFolders({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const folders = Array.from(el.querySelectorAll<HTMLElement>("[data-folder]"));

    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const vh = document.documentElement.clientHeight;
        folders.forEach((folder) => folder.style.setProperty("--fit-top", vh - folder.offsetHeight + "px"));
        ScrollTrigger.refresh();
      });
    };
    const sizes = new ResizeObserver(fit);
    folders.forEach((folder) => sizes.observe(folder));
    window.addEventListener("resize", fit);
    fit();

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
                end: () => "top " + parseFloat(getComputedStyle(next).top) + "px",
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(inner, { scale: 0.965, y: -10, ease: "none" }, 0)
            .to(scrim, { opacity: 0.42, ease: "none" }, 0);
        });
      },
    );
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("resize", fit);
      mm.revert();
    };
  }, []);

  return (
    <div ref={root} className="folder-stack">
      {children}
    </div>
  );
}
