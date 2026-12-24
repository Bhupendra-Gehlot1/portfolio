import React from "react";
import {
  CRED_CASE_STUDIES,
  EARLIER_EXPERIENCE,
  EDUCATION,
  LINKS,
  MORE_CRED_WORK,
  SKILL_GROUPS,
  type CaseStudy,
} from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { FlowDiagram } from "./FlowDiagram";
import { IconArrowUpRight } from "./Icons";

const CaseStudyCard: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className="reveal bg-surface border border-border rounded-lg p-6 sm:p-8"
    >
      <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 pb-5 border-b border-border">
        <div>
          <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-ink tracking-[-0.015em] leading-tight">
            {study.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{study.subtitle}</p>
        </div>
        <span className="font-mono text-xs text-accent shrink-0">CRED</span>
      </header>

      <p className="mt-5 text-lg sm:text-xl font-display text-ink leading-snug max-w-[60ch]">
        {study.outcome}
      </p>

      {/* Metrics row */}
      <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 py-4 border-y border-border">
        {study.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {metric.label}
            </dt>
            <dd className="mt-1 text-base sm:text-lg font-semibold text-ink tabular-nums">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Problem / Ownership / How it works */}
      <dl className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-6">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-0.5">
            Problem
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
            {study.problem}
          </dd>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-6">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-0.5">
            Ownership
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
            {study.ownership}
          </dd>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-6">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-0.5">
            How it works
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
            {study.howItWorks}
          </dd>
        </div>

        {study.covers && (
          <div className="grid grid-cols-1 sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-0.5">
              Covers
            </dt>
            <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
              {study.covers}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
          Flow
        </p>
        <FlowDiagram diagram={study.diagram} />
      </div>

      {study.note && (
        <p className="mt-4 text-xs text-muted leading-relaxed">{study.note}</p>
      )}
    </article>
  );
};

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 border-b border-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-[-0.02em] leading-tight"
            >
              Work at CRED
            </h2>
            <p className="mt-2.5 text-base text-muted max-w-[60ch]">
              Production lending journeys, internal platforms, and workflow
              tooling built and owned end-to-end.
            </p>
          </div>

          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-surface text-ink border border-border-strong hover:border-ink px-4 py-2 rounded-md text-sm font-medium transition-colors shrink-0 self-start sm:self-auto"
          >
            Full resume
            <IconArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main CRED case studies */}
        <div className="space-y-8">
          {CRED_CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>

        {/* Shorter CRED entries */}
        <div className="mt-14 pt-10 border-t border-border">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-6">
            More from CRED
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MORE_CRED_WORK.map((item) => (
              <div key={item.title} className="border-t border-border-strong pt-4">
                <h4 className="font-medium text-base text-ink">{item.title}</h4>
                <p className="mt-2 text-sm text-ink-secondary leading-[1.6]">
                  {item.description}
                </p>
                {"metrics" in item && item.metrics && (
                  <p className="mt-3 font-mono text-xs text-accent tabular-nums">
                    {item.metrics}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Earlier experience */}
        <div className="mt-14 pt-10 border-t border-border">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-6">
            Earlier experience
          </h3>
          <div className="divide-y divide-border">
            {EARLIER_EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-2 sm:gap-8"
              >
                <div>
                  <p className="font-medium text-ink">{exp.company}</p>
                  <p className="text-sm text-muted">{exp.role}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted tabular-nums">
                    {exp.year}
                  </p>
                </div>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills (plain grouped text, no bars) */}
        <div className="mt-14 pt-10 border-t border-border">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-6">
            Skills
          </h3>
          <dl className="divide-y divide-border">
            {SKILL_GROUPS.map((row) => (
              <div
                key={row.group}
                className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-1 sm:gap-8"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-0.5">
                  {row.group}
                </dt>
                <dd className="text-sm sm:text-[15px] text-ink leading-relaxed">
                  {row.items}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Education */}
        <div className="mt-14 pt-10 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em]">
              Education
            </h3>
            <p className="mt-2 text-base text-ink">
              {EDUCATION.institution} — {EDUCATION.degree}{" "}
              <span className="font-mono text-sm text-muted tabular-nums">
                ({EDUCATION.period})
              </span>
            </p>
          </div>

          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-ink text-canvas hover:bg-accent px-5 py-2.5 rounded-md text-sm font-medium transition-colors self-start sm:self-auto shrink-0"
          >
            Download resume
            <IconArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
