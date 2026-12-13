"use client";

import { useId, useState, type CSSProperties } from "react";
import { Lock } from "lucide-react";

const MIN = 50;
const MAX = 1600;
const PER_CELL = 8;
const CELLS = MAX / PER_CELL;
const SNAPS = [50, 371, 1600];
const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * Illustrative scale view of one parent account: every child-location request
 * rebuilt the catalog before; one locked build serves them all after.
 */
export function CatalogLockDiagram({ variant = "folder" }: { variant?: "folder" | "full" }) {
  const [n, setN] = useState(371);
  const id = useId();
  const lit = Math.ceil(n / PER_CELL);
  const cells = Array.from({ length: CELLS }, (_, i) => i);

  return (
    <div className="demo cat-demo" data-ui="catalog-lock-trace" data-variant={variant}>
      <div className="demo-head">
        <span className="demo-kicker">Catalog build matrix</span>
        <span className="demo-badge mono">{fmt(n)} child locations</span>
      </div>
      <div className="loc-control">
        <label className="loc-label" htmlFor={id}>
          Locations under one parent account
          <output className="mono" htmlFor={id}>
            {fmt(n)}
          </output>
        </label>
        <input
          id={id}
          className="loc-range"
          type="range"
          min={MIN}
          max={MAX}
          step={1}
          value={n}
          aria-valuetext={fmt(n) + " locations"}
          onChange={(e) => setN(Number(e.target.value))}
          style={{ "--fill": ((n - MIN) / (MAX - MIN)) * 100 + "%" } as CSSProperties}
        />
        <div className="loc-snaps" role="group" aria-label="Jump to an account size">
          {SNAPS.map((v) => (
            <button
              key={v}
              type="button"
              className="chip-btn mono"
              aria-pressed={n === v}
              onClick={() => setN(v)}
            >
              {fmt(v)}
            </button>
          ))}
        </div>
      </div>
      <div className="matrix-pair">
        <figure
          className="matrix-card"
          data-side="before"
          style={{ "--heat": ((n - MIN) / (MAX - MIN)).toFixed(3) } as CSSProperties}
        >
          <figcaption>
            <span className="matrix-tag mono">Before · rebuild per request</span>
            <strong className="mono">
              {fmt(n)} {n === 1 ? "build" : "builds"}
            </strong>
            <span>Every child request rebuilds the parent family.</span>
          </figcaption>
          <div className="matrix" aria-hidden="true">
            {cells.map((i) => (
              <span key={i} data-s={i < lit ? "build" : undefined} />
            ))}
          </div>
        </figure>
        <figure className="matrix-card" data-side="after">
          <figcaption>
            <span className="matrix-tag mono">
              <Lock size={12} aria-hidden="true" />
              After · Redisson fair lock
            </span>
            <strong className="mono">1 build</strong>
            <span>
              {fmt(n - 1)} other requests wait on the lock, re-check and read the cache.
            </span>
          </figcaption>
          <div className="matrix" aria-hidden="true">
            {cells.map((i) => (
              <span key={i} data-s={i === 0 ? "lock" : i < lit ? "hit" : undefined} />
            ))}
          </div>
        </figure>
      </div>
      <ul className="matrix-legend mono" aria-hidden="true">
        <li data-s="build">full catalog build</li>
        <li data-s="lock">lock holder builds once</li>
        <li data-s="hit">cache read</li>
      </ul>
      <p className="cat-caption">
        {variant === "full"
          ? "Measured: every child-location request used to rebuild the catalog, about two minutes of work against a 60-second gateway limit, so the portal returned 504s. After the fix, a cold build for a 371-location account took ~12 s in QA."
          : "Measured: each child-location request rebuilt the catalog (~2 min of work) against a 60 s gateway limit, so the portal returned 504s; after the fix a cold 371-location build took ~12 s in QA."}
      </p>
      <ul className="telemetry">
        <li>
          <strong>P1 MongoDB query</strong>
          <span>~60 s → 5–7 ms</span>
        </li>
        <li>
          <strong>Zuora batch permits</strong>
          <span>20→0 leaks fixed · 0 lost in prod</span>
        </li>
        <li>
          <strong>5-service auth</strong>
          <span>Fail-closed partner/parent checks</span>
        </li>
      </ul>
      <p className="demo-note">
        Illustrative scale view: one cell ≈ {PER_CELL} locations. Only the timings in the caption were measured
        {variant === "full" ? "; production accounts reach 1,600 locations." : "."}
      </p>
    </div>
  );
}
