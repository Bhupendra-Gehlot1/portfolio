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
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { IconArrowUpRight } from "./Icons";

const CaseStudyBand: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className="reveal py-12 sm:py-16 border-t border-rule"
    >
      {/* Header row */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
        <div className="lg:col-span-5">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight">
            {study.title}
          </h3>
          <p className="mt-1.5 font-mono text-xs text-muted">
            CRED · {study.subtitle}
          </p>
        </div>

        <p className="lg:col-span-7 text-lg sm:text-xl text-ink leading-snug max-w-[58ch]">
          {study.outcome}
        </p>
      </header>

      {/* Key metrics strip — volt reserved for the metric values */}
      <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-5 border-t border-rule pt-6">
        {study.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {metric.label}
            </dt>
            <dd className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-semibold text-volt tabular-nums leading-none">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Large interactive architecture diagram */}
      <div className="mt-8">
        <ArchitectureDiagram diagram={study.diagram} title={study.title} />
      </div>

      {/* Documented narrative facts */}
      <dl className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-6">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
            Problem
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65]">
            {study.problem}
          </dd>
        </div>

        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
            Ownership
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65]">
            {study.ownership}
          </dd>
        </div>

        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
            How it works
          </dt>
          <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65]">
            {study.howItWorks}
          </dd>
        </div>
      </dl>

      {(study.covers || study.note) && (
        <div className="mt-6 pt-5 border-t border-rule flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 text-xs text-muted leading-relaxed">
          {study.covers && (
            <p>
              <span className="font-mono uppercase tracking-wider mr-2">
                Covers:
              </span>
              {study.covers}
            </p>
          )}
          {study.note && <p className="sm:ml-auto sm:text-right">{study.note}</p>}
        </div>
      )}
    </article>
  );
};

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 border-b border-rule"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
          <div>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight"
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
            className="inline-flex items-center gap-1.5 bg-void text-ink border border-rule-strong hover:border-volt px-4 py-2 font-mono text-xs font-medium transition-colors shrink-0 self-start sm:self-auto"
          >
            Full resume
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Full-bleed hairline-separated case studies */}
        <div>
          {CRED_CASE_STUDIES.map((study) => (
            <CaseStudyBand key={study.id} study={study} />
          ))}
        </div>

        {/* More from CRED */}
        <div className="pt-12 border-t border-rule">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-8">
            More from CRED
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {MORE_CRED_WORK.map((item) => (
              <div key={item.title} className="border-t border-rule-strong pt-4">
                <h4 className="font-medium text-base text-ink">{item.title}</h4>
                <p className="mt-2 text-sm text-ink-secondary leading-[1.65]">
                  {item.description}
                </p>
                {"metrics" in item && item.metrics && (
                  <p className="mt-3 font-mono text-xs text-volt tabular-nums">
                    {item.metrics}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Earlier experience */}
        <div className="mt-14 pt-12 border-t border-rule">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-8">
            Earlier experience
          </h3>
          <div className="divide-y divide-rule">
            {EARLIER_EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[14rem_1fr] gap-2 sm:gap-10"
              >
                <div>
                  <p className="font-medium text-ink">{exp.company}</p>
                  <p className="text-sm text-muted">{exp.role}</p>
                  <p className="mt-1 font-mono text-xs text-muted tabular-nums">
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

        {/* Skills — plain grouped text, no bars */}
        <div className="mt-14 pt-12 border-t border-rule">
          <h3 className="font-display text-2xl font-medium text-ink tracking-[-0.015em] mb-8">
            Skills
          </h3>
          <dl className="divide-y divide-rule">
            {SKILL_GROUPS.map((row) => (
              <div
                key={row.group}
                className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[14rem_1fr] gap-1 sm:gap-10"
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

        {/* Education & Resume CTA */}
        <div className="mt-14 pt-12 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
            className="inline-flex items-center gap-1.5 bg-volt text-volt-ink hover:bg-volt-hover px-5 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors self-start sm:self-auto shrink-0"
          >
            Download resume
            <IconArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
