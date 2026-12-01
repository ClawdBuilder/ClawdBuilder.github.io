import type Lenis from "lenis";

/** Matches the CSS that turns the metrics scene into a pinned stage. */
export const PINNED_QUERY =
  "(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

let current: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  current = instance;
}

/** Smooth-scrolls with Lenis when it is running, natively otherwise. */
export function scrollToY(y: number) {
  if (current) {
    current.scrollTo(y, { duration: 1.1 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}

export function prefersMotion() {
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}
