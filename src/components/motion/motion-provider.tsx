"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setLenis } from "./scroll";

/**
 * Lenis momentum scroll synced to the GSAP ticker. Off for touch pointers and
 * reduced motion, where native scrolling is always better.
 */
export function MotionProvider() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.11,
        smoothWheel: true,
        anchors: { offset: -84 },
        autoRaf: false,
        // A pinned folder face that overflows on a short window scrolls natively.
        prevent: (node: HTMLElement) =>
          node.classList?.contains("folder-body") && node.scrollHeight > node.clientHeight + 1,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    };
    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenis = null;
      setLenis(null);
    };
    const sync = () => (reduce.matches || coarse.matches ? stop() : start());
    sync();
    reduce.addEventListener("change", sync);
    coarse.addEventListener("change", sync);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      reduce.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
      window.removeEventListener("load", refresh);
      stop();
    };
  }, []);
  return null;
}
