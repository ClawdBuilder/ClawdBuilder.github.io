"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { person } from "@/lib/content";

const items = [
  ["Work", "work"],
  ["Proof", "proof"],
  ["About", "about"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const prefix = pathname === "/" ? "" : "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={header}
      className={"site-header" + (scrolled ? " is-scrolled" : "") + (open ? " is-open" : "")}
    >
      <span className="scroll-progress" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full document navigation keeps the cross-document view transition */}
      <a className="wordmark" href="/" onClick={close}>
        {person.name}
      </a>
      <div className="header-right">
        <nav className="header-nav" aria-label="Main">
          {items.map(([label, id]) => (
            <a key={id} href={prefix + "#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={prefix + "#contact"}>
          Contact
        </a>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="mobile-drawer" className="mobile-drawer" hidden={!open}>
        <nav aria-label="Mobile">
          {[...items, ["Contact", "contact"] as const].map(([label, id]) => (
            <a key={id} href={prefix + "#" + id} onClick={close}>
              {label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="drawer-resumes">
          <a className="btn btn--line" href={person.resumes.backend} target="_blank" rel="noopener">
            Backend SWE resume
          </a>
          <a className="btn btn--line" href={person.resumes.appliedAi} target="_blank" rel="noopener">
            Applied AI resume
          </a>
        </div>
      </div>
    </header>
  );
}
