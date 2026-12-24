import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { WaterlineHero } from "@/components/motion/waterline-hero";
import { WaterlineHeading } from "@/components/motion/waterline-heading";
import { CoreExpertise } from "@/components/core-expertise";
import { StackedFolders } from "@/components/motion/stacked-folders";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HomeMotion } from "@/components/motion/home-motion";
import { ProofSection } from "@/components/proof-section";
import { CopyEmail } from "@/components/copy-email";
import { demos } from "@/components/demos";
import { CompanionShowcase } from "@/components/demos/companion-showcase";
import {
  about,
  openSourceSystems,
  person,
  productionSystems,
  resumeOptions,
  stackGroups,
  type CaseStudy,
} from "@/lib/content";

function Folder({ system, i, paletteIndex }: { system: CaseStudy; i: number; paletteIndex: number }) {
  const Demo = demos[system.demo];
  return (
    <article
      className="folder"
      data-folder
      data-i={paletteIndex}
      data-cat={system.category}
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
              <p className="folder-what">{system.whatItIs}</p>
              <dl className="folder-beats">
                <div>
                  <dt>Problem</dt>
                  <dd>{system.problemSummary}</dd>
                </div>
                <div>
                  <dt>How it works</dt>
                  <dd>{system.solutionSummary}</dd>
                </div>
                <div>
                  <dt>Result</dt>
                  <dd className="folder-result">{system.resultSummary}</dd>
                </div>
              </dl>
              <ul className="stack-line" aria-label="Stack">
                {system.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="folder-links">
                <a className="text-link" href={"/work/" + system.slug + "/"}>
                  Read full case study
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                {system.links.slice(0, 2).map((l) => (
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

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-grid wrap">
        <figure className="portrait">
          <div className="portrait-box">
            <div className="portrait-frame">
              <Image
                src="/image/profile.JPG"
                alt="Mriganka Mondal, studio portrait"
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
          <WaterlineHeading
            id="about-title"
            lead={about.heading[0]}
            accent={about.heading[1]}
            className="about-title"
          />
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
          <span className="contact-meta">{person.githubReposLine}</span>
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
            {resumeOptions.map((r) => (
              <a key={r.id} className="btn btn--line" href={r.href} target="_blank" rel="noopener">
                {r.label}
                <Download size={16} aria-hidden="true" />
              </a>
            ))}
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
          <WaterlineHeading id="work-title" lead="Selected" accent="systems." />
          <p className="section-note">
            Split cleanly into open-source tools you can inspect on GitHub and production systems built at Vonage — every system carries a live browser sandbox.
          </p>
        </div>

        <div className="systems-group" aria-labelledby="open-source-title">
          <div className="systems-group-head wrap">
            <h3 id="open-source-title" className="systems-group-title">
              Open-source tools <span className="tone">you can try right now.</span>
            </h3>
            <p className="systems-group-sub">
              Public MIT repositories under ClawdBuilder — test Jig’s passkey diff gate or run commands in Muster’s interactive sandbox below.
            </p>
          </div>
          <StackedFolders>
            {openSourceSystems.map((s, i) => (
              <Folder key={s.slug} system={s} i={i} paletteIndex={i} />
            ))}
          </StackedFolders>
          <CompanionShowcase />
        </div>

        <div className="systems-group systems-group--prod" aria-labelledby="prod-systems-title">
          <div className="systems-group-head wrap">
            <h3 id="prod-systems-title" className="systems-group-title">
              Production systems <span className="tone">at Vonage.</span>
            </h3>
            <p className="systems-group-sub">
              Enterprise billing, provisioning and internal AI workflows built at Noduco Software for Vonage. Source code stays confidential; interactive traces are simplified.
            </p>
          </div>
          <StackedFolders>
            {productionSystems.map((s, i) => (
              <Folder key={s.slug} system={s} i={i} paletteIndex={i + 2} />
            ))}
          </StackedFolders>
        </div>
      </section>

      <ProofSection />
      <About />
      <Contact />
      <HomeMotion />
    </main>
  );
}
