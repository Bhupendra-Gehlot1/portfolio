import React from "react";
import {
  CRED_CASE_STUDIES,
  EARLIER_EXPERIENCE,
  MORE_CRED_WORK,
  type CaseStudy,
} from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

const CaseStudyRow: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className="reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-12 sm:py-16 border-t border-rule"
    >
      {/* Quiet left index column */}
      <div className="lg:col-span-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-[-0.025em] leading-tight">
          {study.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted">{study.subtitle}</p>
        <p className="mt-1 font-mono text-xs text-muted">CRED</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
          {study.metrics.map((m) => (
            <div key={m.label}>
              <dt className="text-xs text-muted">{m.label}</dt>
              <dd className="mt-0.5 font-display text-lg font-semibold text-ink tabular-nums">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Main content column */}
      <div className="lg:col-span-8">
        <p className="font-display text-xl sm:text-2xl font-medium text-ink tracking-[-0.015em] leading-snug max-w-[46ch]">
          {study.outcome}
        </p>

        <dl className="mt-6 space-y-3 text-[15px] text-ink-secondary leading-[1.65] max-w-[64ch]">
          <div>
            <dt className="inline font-medium text-ink">Problem: </dt>
            <dd className="inline">{study.problem}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-ink">Ownership: </dt>
            <dd className="inline">{study.ownership}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-ink">How it works: </dt>
            <dd className="inline">{study.howItWorks}</dd>
          </div>
          {study.covers && (
            <div>
              <dt className="inline font-medium text-ink">Covers: </dt>
              <dd className="inline">{study.covers}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7">
          <ArchitectureDiagram diagram={study.diagram} />
        </div>

        {study.note && (
          <p className="mt-3 text-xs text-muted leading-relaxed">{study.note}</p>
        )}
      </div>
    </article>
  );
};

export const Experience: React.FC = () => {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-24 border-b border-rule"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="pb-10">
          <h2
            id="work-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em] leading-tight"
          >
            Work at CRED
          </h2>
          <p className="mt-2 text-base text-muted max-w-[54ch]">
            Lending journeys, integrations, and internal platforms owned from
            spec through production.
          </p>
        </div>

        <div>
          {CRED_CASE_STUDIES.map((study) => (
            <CaseStudyRow key={study.id} study={study} />
          ))}
        </div>

        {/* More from CRED */}
        <div className="pt-12 border-t border-rule grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-semibold text-ink tracking-[-0.015em]">
              More from CRED
            </h3>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule">
            {MORE_CRED_WORK.map((item) => (
              <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                <h4 className="font-medium text-base text-ink">{item.title}</h4>
                <p className="mt-1.5 text-[15px] text-ink-secondary leading-[1.65] max-w-[62ch]">
                  {item.description}
                </p>
                {"metrics" in item && item.metrics && (
                  <p className="mt-2 font-mono text-xs text-cobalt tabular-nums">
                    {item.metrics}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Earlier experience */}
        <div className="mt-12 pt-12 border-t border-rule grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-semibold text-ink tracking-[-0.015em]">
              Earlier experience
            </h3>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule">
            {EARLIER_EXPERIENCE.map((exp) => (
              <div key={exp.company} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-medium text-base text-ink">
                    {exp.role}, {exp.company}
                  </h4>
                  <span className="font-mono text-xs text-muted tabular-nums">
                    {exp.year}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] text-ink-secondary leading-[1.65] max-w-[62ch]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
