import React from "react";
import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { FlowDiagram } from "./FlowDiagram";
import { IconArrowUpRight } from "./Icons";

const ProjectCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className={`reveal bg-surface border border-border rounded-lg p-6 sm:p-8 flex flex-col ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-ink tracking-[-0.015em] leading-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted border border-border rounded px-2 py-0.5 bg-canvas">
          Personal work
        </span>
      </header>

      {project.label && (
        <p className="mt-4 inline-flex self-start items-center bg-caution-bg text-caution-ink border border-caution-border rounded px-3 py-1 text-xs font-medium">
          {project.label}
        </p>
      )}

      <p className="mt-4 text-base sm:text-lg text-ink leading-snug max-w-[65ch]">
        {project.summary}
      </p>

      {project.diagram && (
        <div className="mt-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
            Flow
          </p>
          <FlowDiagram diagram={project.diagram} />
        </div>
      )}

      <dl className="mt-5 space-y-2.5 flex-1">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {project.detailsLabel}
          </dt>
          <dd className="mt-1 text-sm text-ink-secondary leading-[1.65] max-w-[65ch]">
            {project.details}
          </dd>
        </div>
      </dl>

      <footer className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted leading-relaxed">
          {project.stack}
        </p>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-4">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
              >
                {link.label}
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        )}
      </footer>
    </article>
  );
};

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24 border-b border-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-[-0.02em] leading-tight"
          >
            Personal projects
          </h2>
          <p className="mt-2.5 text-base text-muted">
            Independent products built outside work to explore publishing
            workflows, lending systems, and real-time collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
