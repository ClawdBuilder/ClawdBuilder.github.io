import { ArrowRight } from "lucide-react";
import { footer, person } from "@/lib/content";

const links = [
  { label: "Selected systems", href: "/#work" },
  { label: "Track record", href: "/#proof" },
  { label: "About", href: "/#about" },
  { label: "Backend SWE Resume", href: person.resumes.backend, file: true },
  { label: "Applied AI Resume", href: person.resumes.appliedAi, file: true },
  { label: "Forward Deployed Resume", href: person.resumes.fde, file: true },
  { label: "GitHub", href: person.github, external: true },
  { label: "LinkedIn", href: person.linkedin, external: true },
];

/** Warm-paper close: revealed from under the page sheet on desktop. */
export function CurtainFooter() {
  return (
    <footer className="curtain">
      <div className="curtain-top">
        <div className="curtain-invite">
          <p className="curtain-lines">
            {footer.invitation[0]}
            <br />
            {footer.invitation[1]}
          </p>
          <a className="curtain-cta" href={person.mailto}>
            Email Mriganka
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <nav className="curtain-links" aria-label="Footer">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external || l.file ? { target: "_blank", rel: "noopener" } : {})}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="curtain-credit">
        <span>© 2026 {person.name}</span>
        <span>{footer.credit}</span>
      </div>
      <div className="curtain-wordmark" aria-hidden="true">
        <span>{footer.wordmark}</span>
      </div>
    </footer>
  );
}
