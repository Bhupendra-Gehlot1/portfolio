import React, { useEffect, useState } from "react";
import { HERO, LINKS } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconPause,
  IconPlay,
} from "./Icons";

export const Hero: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeHop, setActiveHop] = useState(0);

  const effectivePlaying = isPlaying && !reducedMotion;

  useEffect(() => {
    if (!effectivePlaying) return;
    const id = window.setInterval(() => {
      setActiveHop((prev) => (prev + 1) % HERO.flowNodes.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [effectivePlaying]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-rule"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary typographic lockup — kept sized so role, summary, and Resume stay visible above the fold */}
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="font-display text-[2.35rem] sm:text-5xl lg:text-[3.75rem] font-semibold text-ink tracking-[-0.03em] leading-[1.04] text-balance"
            >
              {HERO.name}
            </h1>

            <p className="mt-3 font-display text-lg sm:text-2xl text-ink-secondary tracking-[-0.01em]">
              {HERO.role}
            </p>

            <p className="mt-5 text-base sm:text-[17px] text-muted leading-[1.65] max-w-[58ch]">
              {HERO.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 bg-volt text-volt-ink hover:bg-volt-hover px-5 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors"
              >
                View work
                <IconArrowRight className="w-4 h-4" />
              </a>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-void text-ink border border-rule-strong hover:border-volt px-5 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors"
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

          {/* Animated request flow illustration (client -> BFF -> services) */}
          <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {HERO.flowCaption}
              </p>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={
                    isPlaying
                      ? "Pause request flow animation"
                      : "Play request flow animation"
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-rule-strong hover:border-volt font-mono text-[11px] text-ink-secondary hover:text-ink transition-colors shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <IconPause />
                      Pause
                    </>
                  ) : (
                    <>
                      <IconPlay />
                      Play
                    </>
                  )}
                </button>
              )}
            </div>

            <div
              role="img"
              aria-label="Illustrative request flow: client to BFF to services"
              className="flex flex-col"
            >
              {HERO.flowNodes.map((node, idx) => {
                const isActive = !reducedMotion && activeHop === idx;
                const isWireActive =
                  !reducedMotion && activeHop > idx;
                return (
                  <React.Fragment key={node.id}>
                    <div
                      className={`border px-4 py-3.5 transition-colors duration-300 flex items-baseline justify-between gap-4 ${
                        isActive
                          ? "border-volt bg-surface-active"
                          : "border-rule bg-surface"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? "text-volt" : "text-muted"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-sm sm:text-base font-medium text-ink">
                          {node.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-muted text-right">
                        {node.meta}
                      </span>
                    </div>

                    {idx < HERO.flowNodes.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-3 pl-5 h-7"
                      >
                        <div
                          className={`w-px h-full transition-colors duration-300 ${
                            isWireActive ? "bg-volt" : "bg-rule-strong"
                          }`}
                        />
                        <span
                          className={`font-mono text-[11px] transition-colors duration-300 ${
                            isActive ? "text-volt" : "text-muted"
                          }`}
                        >
                          {idx === 0 ? "↓ request" : "↓ downstream call"}
                        </span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
