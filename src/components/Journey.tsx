import React, { useEffect, useRef, useState } from "react";
import { JOURNEY } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

interface TimelineRowProps {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  active: boolean;
}

const TimelineRow: React.FC<TimelineRowProps> = ({
  year,
  title,
  subtitle,
  description,
  active,
}) => {
  const { ref, isVisible } = useInView<HTMLLIElement>(0.15);

  return (
    <li
      ref={ref}
      data-visible={isVisible}
      className="reveal relative pl-10 sm:pl-14 pb-10 last:pb-0"
    >
      {/* Milestone node positioned on the vertical rail */}
      <span
        aria-hidden="true"
        className={`absolute left-[11px] sm:left-[19px] top-1.5 w-2.5 h-2.5 rounded-full border-2 transition-colors duration-300 ${
          active
            ? "bg-accent border-accent"
            : "bg-canvas border-border-strong"
        }`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-[5.5rem_1fr] gap-1 sm:gap-6 items-baseline">
        <span
          className={`font-mono text-sm tabular-nums transition-colors duration-300 ${
            active ? "text-accent font-medium" : "text-muted"
          }`}
        >
          {year}
        </span>

        <div>
          <h3 className="text-lg sm:text-xl font-display font-medium text-ink leading-snug">
            {subtitle}
            <span className="text-muted font-sans text-sm font-normal ml-2">
              — {title}
            </span>
          </h3>
          <p className="mt-1.5 text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[60ch]">
            {description}
          </p>
        </div>
      </div>
    </li>
  );
};

export const Journey: React.FC = () => {
  const listRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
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
      const triggerY = window.innerHeight * 0.65;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);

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
  }, []);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-16 sm:py-24 border-b border-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2
            id="journey-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-[-0.02em] leading-tight"
          >
            My Journey
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed">
            From writing my first lines of code in college to owning lending
            products and internal platforms in production.
          </p>
        </div>

        <ol ref={listRef} className="relative">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px bg-border"
          />
          {/* Scroll-driven GPU-composited progress rail */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] -ml-[0.5px] bg-accent origin-top will-change-transform"
            style={{ transform: `scaleY(${progress})` }}
          />

          {JOURNEY.map((item, idx) => (
            <TimelineRow
              key={`${item.year}-${item.subtitle}`}
              year={item.year}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              active={idx <= activeIndex}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};
