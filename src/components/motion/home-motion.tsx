"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One-shot reveals on the home page. Start states live strictly inside the
 * no-preference query, so reduced motion and no-JS always see the final page.
 */
export function HomeMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>(".proof-table tbody tr:not(.spacer)");
      if (rows.length) {
        gsap.set(rows, { y: 16, opacity: 0.25 });
        ScrollTrigger.batch(rows, {
          start: "top 94%",
          once: true,
          batchMax: 4,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "expo.out",
              stagger: 0.055,
              overwrite: true,
            }),
        });
      }

      const frame = document.querySelector<HTMLElement>(".portrait-frame");
      if (frame) {
        const trigger = { trigger: frame, start: "top 85%", once: true };
        gsap.fromTo(
          frame,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.out", scrollTrigger: trigger },
        );
        const img = frame.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            { scale: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { ...trigger } },
          );
        }
      }

      const cards = gsap.utils.toArray<HTMLElement>(".xp-card, .companion-card, .stack-card");
      if (cards.length) {
        gsap.set(cards, { y: 24, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "expo.out",
              stagger: 0.09,
              overwrite: true,
            }),
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);
  return null;
}
