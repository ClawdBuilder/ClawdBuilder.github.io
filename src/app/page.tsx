import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { WaterlineHero } from "@/components/motion/waterline-hero";
import { CoreExpertise } from "@/components/core-expertise";
import { StackedFolders } from "@/components/motion/stacked-folders";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HomeMotion } from "@/components/motion/home-motion";
import { CopyEmail } from "@/components/copy-email";
import { demos } from "@/components/demos";
import { about, person, proofRows, stackGroups, systems, type CaseStudy } from "@/lib/content";

function Folder({ system, i }: { system: CaseStudy; i: number }) {
  const Demo = demos[system.demo];
  return (
    <article
      className="folder"
      data-folder
      data-i={i}
      style={{ "--i": i } as CSSProperties}
      aria-labelledby={"folder-" + system.slug}
    >
      <div className="folder-inner">
        <div className="folder-head">
          <span className="folder-tab">{system.tab}</span>
          <span className="folder-strip">
            {system.strip} · {system.year}
          </span>
        </div>
        <div className="folder-body">
          <div className="folder-grid">
            <div className="folder-demo">
              <Demo />
            </div>
            <div className="folder-story">
              <h3 id={"folder-" + system.slug} className="folder-title" data-vt={system.slug}>
                {system.heading}
              </h3>
              <p className="folder-copy">{system.copy}</p>
              <ul className="stack-line" aria-label="Stack">
                {system.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="folder-links">
                <a className="text-link" href={"/work/" + system.slug + "/"}>
                  Read case study
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                {system.links.map((l) => (
                  <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener">
                    {l.label}
                    <ArrowUpRight className="arrow-ne" size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <span className="folder-scrim" aria-hidden="true" />
      </div>
    </article>
  );
}

function Proof() {
  return (
    <section id="proof" className="proof" aria-labelledby="proof-title">
      <h2 id="proof-title" className="proof-title">
        <span>Production</span>
        <span className="tone">record.</span>
      </h2>
      <table className="proof-table">
        <caption className="sr-only">Production record, grouped by year</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">System</th>
            <th scope="col">Stack / scope</th>
            <th scope="col">Verified outcome</th>
          </tr>
        </thead>
        <tbody>
          {proofRows.map((group, g) => (
            <Fragment key={group[0].year + g}>
              {g > 0 ? (
                <tr className="spacer" aria-hidden="true">
                  <td colSpan={4} />
                </tr>
              ) : null}
              {group.map((row, r) => (
                <tr key={row.system} className={r % 2 ? "is-alt" : undefined}>
                  <td className="proof-year">
                    {r === 0 ? row.year : <span className="sr-only">{row.year}</span>}
                  </td>
                  <td className="proof-system">
                    {row.system}
                    {row.detail ? <small>{row.detail}</small> : null}
                  </td>
                  <td className="proof-stack">{row.stack}</td>
                  <td className="proof-outcome">{row.outcome}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-grid wrap">
        <figure className="portrait">
          <div className="portrait-box">
            <div className="portrait-frame">
              <Image
                src="/image/profile.JPG"
                alt="Mriganka Mondal, arms folded, smiling"
                width={600}
                height={600}
                sizes="(max-width: 699px) 90vw, 33vw"
              />
            </div>
            <span className="portrait-ticks" aria-hidden="true" />
          </div>
          <dl className="facts">
            <div>
              <dt>Employer</dt>
              <dd>{person.employer}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                {person.location} · {person.availability}
              </dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>{person.education}</dd>
            </div>
          </dl>
        </figure>
        <div className="about-copy">
          <h2 id="about-title" className="about-title">
            {about.heading[0]} <span className="tone">{about.heading[1]}</span>
          </h2>
          {about.paragraphs.map((para, i) => (
            <p key={i} className="about-lede">
              {para.map((part, j) =>
                typeof part === "string" ? <Fragment key={j}>{part}</Fragment> : <strong key={j}>{part.b}</strong>,
              )}
            </p>
          ))}
        </div>
        <div className="about-more">
          <ul className="stack-grid" aria-label="Expertise and core stack">
            {stackGroups.map((g) => (
              <li key={g.title} className="stack-card">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <a className="text-link about-cta" href={about.cta.href}>
            <span className="about-cta-lead">{about.cta.lead}</span>
            {about.cta.action}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="sr-only">
        Contact
      </h2>
      <ul>
        <li className="contact-row">
          <a className="contact-big" href={"mailto:" + person.email}>
            {person.email}
          </a>
          <span className="contact-side">
            <CopyEmail />
            <a className="btn btn--line" href={person.mailto}>
              Write
              <ArrowUpRight className="arrow-ne" size={16} aria-hidden="true" />
            </a>
          </span>
        </li>
        <li className="contact-row">
          <a className="contact-big" href={person.github} target="_blank" rel="noopener">
            {person.githubLabel}
            <ArrowUpRight className="arrow-ne" aria-hidden="true" />
          </a>
          <span className="contact-meta">jig-next · jig-bedrock · jig-herdr · muster</span>
        </li>
        <li className="contact-row">
          <a className="contact-big" href={person.linkedin} target="_blank" rel="noopener">
            {person.linkedinLabel}
            <ArrowUpRight className="arrow-ne" aria-hidden="true" />
          </a>
        </li>
        <li className="contact-row">
          <span className="contact-big">Resumes (PDF)</span>
          <span className="contact-side">
            <a className="btn btn--line" href={person.resumes.backend} target="_blank" rel="noopener">
              Backend SWE
              <Download size={16} aria-hidden="true" />
            </a>
            <a className="btn btn--line" href={person.resumes.appliedAi} target="_blank" rel="noopener">
              Applied AI
              <Download size={16} aria-hidden="true" />
            </a>
          </span>
        </li>
        <li className="contact-row">
          <span className="contact-big">
            {person.location} · {person.availability}
          </span>
          <a className="contact-meta" href={person.phoneHref}>
            {person.phone}
          </a>
        </li>
      </ul>
      <a className="action-band on-accent" href={person.mailto} data-magnet-host>
        <span className="action-band-label">Start a conversation</span>
        <MagneticButton>
          <ArrowRight size={26} strokeWidth={1.75} />
        </MagneticButton>
      </a>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" className="page-sheet">
      <WaterlineHero />
      <CoreExpertise />
      <section id="work" className="systems" aria-labelledby="work-title">
        <div className="systems-intro">
          <h2 id="work-title" className="section-title">
            Selected <span className="tone">systems.</span>
          </h2>
          <p className="section-note">
            Five production and open-source architectures — each with an interactive trace.
          </p>
        </div>
        <StackedFolders>
          {systems.map((s, i) => (
            <Folder key={s.slug} system={s} i={i} />
          ))}
        </StackedFolders>
      </section>
      <Proof />
      <About />
      <Contact />
      <HomeMotion />
    </main>
  );
}
