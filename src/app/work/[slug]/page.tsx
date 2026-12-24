import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseToc } from "@/components/case-toc";
import { demos } from "@/components/demos";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { getSystem, systems } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return systems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getSystem(slug);
  return s ? { title: s.title, description: s.lede } : { title: "Not found" };
}

const toc = [
  { id: "problem", label: "Problem" },
  { id: "architecture", label: "Architecture" },
  { id: "tradeoffs", label: "Trade-offs & invariants" },
  { id: "impact", label: "Verified impact" },
] as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = systems.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const s = systems[index];
  const next = systems[(index + 1) % systems.length];
  const Demo = demos[s.demo];

  return (
    <main id="main" className="page-sheet case">
      <header className="case-hero wrap">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full document navigation keeps the cross-document view transition */}
        <a className="case-back" href="/#work">
          <ArrowLeft size={16} aria-hidden="true" />
          All systems
        </a>
        <p className="case-context">{s.context}</p>
        <h1 className="case-title" data-vt={s.slug}>
          {s.title}
        </h1>
        <p className="case-lede">{s.lede}</p>
        <ul className="stack-line" aria-label="Stack">
          {s.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <dl className="case-tldr" aria-label="Summary in 10 seconds">
          <div>
            <dt>What it is</dt>
            <dd>{s.tldr.what}</dd>
          </div>
          <div>
            <dt>Scope</dt>
            <dd>{s.tldr.scope}</dd>
          </div>
          <div>
            <dt>Key outcome</dt>
            <dd>{s.tldr.outcome}</dd>
          </div>
        </dl>
      </header>

      <section className="case-demo wrap" aria-label="Interactive trace">
        <Demo variant="full" />
      </section>

      <div className="case-body wrap">
        <CaseToc items={toc} />
        <div className="case-sections">
          <section id="problem" className="case-section" aria-labelledby="problem-title">
            <h2 id="problem-title">Problem</h2>
            {s.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section id="architecture" className="case-section" aria-labelledby="architecture-title">
            <h2 id="architecture-title">Architecture</h2>
            <ol className="case-list">
              {s.architecture.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="tradeoffs" className="case-section" aria-labelledby="tradeoffs-title">
            <h2 id="tradeoffs-title">Trade-offs &amp; invariants</h2>
            <ul className="case-list">
              {s.tradeoffs.map((t) => (
                <li key={t.title}>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <section id="impact" className="case-section" aria-labelledby="impact-title">
            <h2 id="impact-title">Verified impact</h2>
            <ul className="impact-grid">
              {s.impact.map((item) => (
                <li key={item.text}>
                  <span className="impact-figure">{item.figure}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            {s.links.length ? (
              <div className="repo-links">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener">
                    <strong>{l.label}</strong>
                    <span>{l.note}</span>
                    <ArrowUpRight className="arrow-ne" size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="client-note">
                Client production work: there is no public repository, and the source stays confidential. Figures trace to my verified resume record.
              </p>
            )}
          </section>
        </div>
      </div>

      <a className="next-band on-accent" href={"/work/" + next.slug + "/"} data-magnet-host>
        <span>
          <small>Next system</small>
          <strong>{next.title}</strong>
        </span>
        <MagneticButton>
          <ArrowRight size={26} strokeWidth={1.75} />
        </MagneticButton>
      </a>
    </main>
  );
}
