import React from "react";
import { HERO, LINKS } from "../data/portfolio";
import { HeroStack3D } from "./HeroStack3D";
import {
  IconArrowRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
} from "./Icons";

const HIGHLIGHTS = [
  {
    value: "5–10 min",
    label: "Bankstack service exposure (down from 4–5 days)",
  },
  {
    value: "732K",
    label: "Cash by CRED applications across 4 lending partners",
  },
  {
    value: "30 min",
    label: "Mello campaign creation (down from 4–5 days)",
  },
] as const;

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-rule"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary typographic intro */}
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.5rem] font-bold text-ink tracking-[-0.035em] leading-[1.04] text-balance"
            >
              {HERO.name}
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-medium text-cobalt tracking-[-0.02em] leading-snug">
              {HERO.role}
            </p>

            <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-[1.65] max-w-[54ch]">
              {HERO.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-cobalt text-white hover:bg-cobalt-hover px-5 py-2.5 rounded-full text-sm font-medium depth-card-active transition-all"
              >
                View work
                <IconArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-surface text-ink border border-rule-strong hover:border-ink px-5 py-2.5 rounded-full text-sm font-medium depth-card"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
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

            <p className="mt-4 font-mono text-xs text-muted">{HERO.location}</p>
          </div>

          {/* Interactive 3D isometric system stack */}
          <div className="lg:col-span-5">
            <HeroStack3D />
          </div>
        </div>

        {/* Clean 3-column typographic proof strip */}
        <dl className="mt-14 pt-8 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.value}>
              <dt className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em] tabular-nums">
                {item.value}
              </dt>
              <dd className="mt-1.5 text-sm text-muted leading-snug max-w-[30ch]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
