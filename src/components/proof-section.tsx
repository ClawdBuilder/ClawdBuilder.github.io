"use client";

import { Fragment, useId, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { proofRows, proofSummary, resumeOptions, type RoleTrack } from "@/lib/content";
import { WaterlineHeading } from "@/components/motion/waterline-heading";

const LENS_OPTIONS: { id: RoleTrack; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "backend", label: "Backend SWE" },
  { id: "ai", label: "Applied AI" },
  { id: "fde", label: "Forward Deployed" },
];

/** Production & open-source track record with an interactive role lens synced to the three resumes. */
export function ProofSection() {
  const [role, setRole] = useState<RoleTrack>("all");
  const uid = useId();
  const activeResume = resumeOptions.find((r) => r.id === role) ?? null;

  return (
    <section id="proof" className="proof" aria-labelledby="proof-title">
      <div className="proof-top wrap">
        <div className="proof-intro">
          <WaterlineHeading id="proof-title" lead="Track" accent="record." className="proof-title" />
          <p className="proof-summary">{proofSummary}</p>
        </div>

        <div className="role-lens-wrap">
          <fieldset className="role-lens">
            <legend>Filter by the role you’re hiring for</legend>
            <div className="role-lens-group">
              {LENS_OPTIONS.map((opt) => {
                const inputId = uid + "-role-" + opt.id;
                const checked = role === opt.id;
                return (
                  <label key={opt.id} htmlFor={inputId} className="role-pill" data-checked={checked}>
                    <input
                      id={inputId}
                      type="radio"
                      name={uid + "-role-lens"}
                      value={opt.id}
                      checked={checked}
                      onChange={() => setRole(opt.id)}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {activeResume ? (
            <a className="btn btn--solid role-resume-cta" href={activeResume.href} target="_blank" rel="noopener">
              Download {activeResume.label} Resume
              <Download size={15} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      <table className="proof-table" data-filtering={role !== "all" ? "true" : undefined}>
        <caption className="sr-only">Verified engineering record, grouped by year</caption>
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
              {group.map((row, r) => {
                const matches = role === "all" || row.roles.includes(role);
                return (
                  <tr
                    key={row.system}
                    className={r % 2 ? "is-alt" : undefined}
                    data-match={role !== "all" ? (matches ? "yes" : "no") : undefined}
                  >
                    <td className="proof-year">
                      {r === 0 ? row.year : <span className="sr-only">{row.year}</span>}
                    </td>
                    <td className="proof-system">
                      {row.href ? (
                        <a className="proof-link" href={row.href}>
                          {row.system}
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        row.system
                      )}
                      {row.detail ? <small>{row.detail}</small> : null}
                    </td>
                    <td className="proof-stack">{row.stack}</td>
                    <td className="proof-outcome">{row.outcome}</td>
                  </tr>
                );
              })}
            </Fragment>
          ))}
        </tbody>
      </table>
    </section>
  );
}
