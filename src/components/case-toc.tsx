"use client";

import { useEffect, useState } from "react";

export function CaseToc({ items }: { items: readonly { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    // Observer callbacks only carry sections whose state changed, so keep the
    // full picture and pick the first section (in page order) inside the band.
    const inBand = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => inBand.set(e.target.id, e.isIntersecting));
        const first = items.find((i) => inBand.get(i.id));
        if (first) setCurrent(first.id);
      },
      { rootMargin: "-25% 0px -55% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="case-toc" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={"#" + i.id} aria-current={current === i.id ? "true" : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}
