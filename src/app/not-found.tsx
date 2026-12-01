import { ArrowLeft } from "lucide-react";

function Digits() {
  return (
    <span className="hero-lines">
      <span className="hero-line">
        <span className="hero-line-inner">404</span>
      </span>
    </span>
  );
}

export default function NotFound() {
  return (
    <main id="main" className="page-sheet">
      <section className="hero nf" aria-labelledby="nf-title">
        <div className="hero-field" aria-hidden="true" />
        <h1 id="nf-title" className="hero-layer hero-layer--solid">
          <Digits />
          <span className="sr-only">Page not found</span>
        </h1>
        <div className="hero-layer hero-layer--hollow" aria-hidden="true">
          <Digits />
        </div>
        <div className="nf-foot on-accent">
          <p>This route is not part of the system. The floor held.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full document navigation keeps the cross-document view transition */}
          <a className="btn btn--ink" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to the portfolio
          </a>
        </div>
      </section>
    </main>
  );
}
