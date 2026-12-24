import React from "react";
import { HERO, LINKS } from "../data/portfolio";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
} from "./Icons";

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary intro */}
          <div className="lg:col-span-8">
            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-ink tracking-[-0.025em] leading-[1.08] text-balance"
            >
              {HERO.name}
            </h1>

            <p className="mt-3 font-display italic text-xl sm:text-2xl text-accent tracking-[-0.01em]">
              {HERO.role}
            </p>

            <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-[1.65] max-w-[62ch]">
              {HERO.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 bg-accent text-white hover:bg-accent-hover px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
              >
                View work
                <IconArrowRight className="w-4 h-4" />
              </a>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-surface text-ink border border-border-strong hover:border-ink px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
              >
                Resume
                <IconArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <IconGitHub className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <IconLinkedIn className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={LINKS.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <IconMail className="w-4 h-4" />
                Email
              </a>
            </div>

            <p className="mt-5 font-mono text-xs text-muted tracking-tight">
              {HERO.location}
            </p>
          </div>

          {/* Quiet right-rail dossier snapshot */}
          <aside
            aria-label="Profile snapshot"
            className="lg:col-span-4 bg-surface border border-border rounded-lg p-5 sm:p-6"
          >
            <dl className="divide-y divide-border">
              {HERO.snapshot.map((entry) => (
                <div key={entry.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {entry.label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink leading-snug">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};
