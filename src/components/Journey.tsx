import React, { useEffect, useRef, useState } from "react";
import { JOURNEY } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface CommitRowProps {
  year: string;
  refTag: string;
  title: string;
  subtitle: string;
  description: string;
  reached: boolean;
  isHead: boolean;
}

const CommitRow: React.FC<CommitRowProps> = ({
  year,
  refTag,
  title,
  subtitle,
  description,
  reached,
  isHead,
}) => {
  const { ref, isVisible } = useInView<HTMLLIElement>(0.15);

  return (
    <li
      ref={ref}
      data-visible={isVisible}
      className="reveal relative pl-10 sm:pl-14 pb-10 last:pb-0"
    >
      {/* Git commit node on the vertical graph rail */}
      <span
        aria-hidden="true"
        className={`absolute left-[10px] sm:left-[18px] top-1.5 w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
          reached
            ? "bg-volt border-volt"
            : "bg-void border-rule-strong"
        }`}
      />

      <div className="grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-1.5 md:gap-8 items-baseline">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span
            className={`tabular-nums font-medium transition-colors duration-300 ${
              reached ? "text-volt" : "text-muted"
            }`}
          >
            {year}
          </span>
          <span className="text-muted">{refTag}</span>
          {isHead && (
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-volt text-volt">
              HEAD
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
            {subtitle}
            <span className="font-sans text-sm text-muted font-normal ml-2.5">
              — {title}
            </span>
          </h3>
          <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-[1.7] max-w-[64ch]">
            {description}
          </p>
        </div>
      </div>
    </li>
  );
};

export const Journey: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      setActiveIndex(JOURNEY.length - 1);
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.68;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      setProgress(Math.min(1, Math.max(0, raw)));

      const items = list.querySelectorAll("li");
      let lastReached = 0;
      items.forEach((item, idx) => {
        if (item.getBoundingClientRect().top <= triggerY) {
          lastReached = idx;
        }
      });
      setActiveIndex(lastReached);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-16 sm:py-24 border-b border-rule"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-12">
          <div>
            <h2
              id="journey-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight"
            >
              My Journey
            </h2>
            <p className="mt-2.5 text-base text-muted leading-relaxed max-w-[60ch]">
              From writing my first lines of code in college to owning lending
              products and internal platforms in production.
            </p>
          </div>
          <p className="font-mono text-xs text-muted shrink-0">
            git log --oneline 2021..2026
          </p>
        </div>

        <ol ref={listRef} className="relative">
          {/* Base graph track */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px bg-rule-strong"
          />
          {/* Scroll-driven GPU-composited graph draw line */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] -ml-[0.5px] bg-volt origin-top will-change-transform"
            style={{ transform: `scaleY(${progress})` }}
          />

          {JOURNEY.map((item, idx) => (
            <CommitRow
              key={`${item.year}-${item.ref}`}
              year={item.year}
              refTag={item.ref}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              reached={idx <= activeIndex}
              isHead={idx === JOURNEY.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};
