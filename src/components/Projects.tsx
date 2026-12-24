import React from "react";
import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { AnimatedPipeline } from "./AnimatedPipeline";
import { IconArrowUpRight } from "./Icons";

const ProjectBand: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className={`reveal py-10 sm:py-12 border-t border-rule ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <header className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.02em] leading-tight">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">
            {project.subtitle}
          </p>
        </div>

        <span className="font-mono text-[11px] uppercase tracking-wider text-muted border border-rule-strong px-2 py-0.5">
          Personal work
        </span>
      </header>

      {project.label && (
        <p className="mt-4 inline-flex self-start items-center border border-sim/60 bg-surface px-3 py-1 font-mono text-xs text-sim">
          {project.label}
        </p>
      )}

      <p className="mt-4 text-base sm:text-lg text-ink leading-snug max-w-[65ch]">
        {project.summary}
      </p>

      {project.diagram && (
        <div className="mt-6">
          <AnimatedPipeline diagram={project.diagram} />
        </div>
      )}

      <dl className="mt-6">
        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5">
          {project.detailsLabel}
        </dt>
        <dd className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[65ch]">
          {project.details}
        </dd>
      </dl>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-rule">
        <p className="font-mono text-xs text-muted leading-relaxed">
          {project.stack}
        </p>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-5">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink hover:text-volt transition-colors underline decoration-rule-strong hover:decoration-volt"
              >
                {link.label}
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24 border-b border-rule"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-10">
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight"
          >
            Personal projects
          </h2>
          <p className="mt-2.5 text-base text-muted leading-relaxed">
            Independent products built outside work to explore publishing
            workflows, lending systems, and real-time collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {PROJECTS.map((project) => (
            <ProjectBand key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
