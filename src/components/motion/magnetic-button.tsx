"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Pulls toward a fine pointer, at most 10px. Inert on touch and reduced motion. */
export function MagneticButton({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const host = el.closest<HTMLElement>("[data-magnet-host]") ?? el;
    const clamp = (v: number) => Math.max(-10, Math.min(10, v));
    const move = (e: PointerEvent) => {
      if (!mq.matches) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = "translate(" + clamp(dx * 0.12) + "px, " + clamp(dy * 0.18) + "px)";
    };
    const leave = () => {
      el.style.transform = "";
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span ref={ref} className="magnet" aria-hidden="true">
      {children}
    </span>
  );
}
