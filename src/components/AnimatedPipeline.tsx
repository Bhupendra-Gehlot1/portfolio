import React, { useEffect, useState } from "react";
import type { FlowDiagramData } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { IconArrowDown, IconArrowRight, IconPause, IconPlay } from "./Icons";

interface AnimatedPipelineProps {
  diagram: FlowDiagramData;
}

export const AnimatedPipeline: React.FC<AnimatedPipelineProps> = ({
  diagram,
}) => {
  const { ariaLabel, nodes } = diagram;
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const effectivePlaying = isPlaying && !reducedMotion;

  useEffect(() => {
    if (!effectivePlaying) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % nodes.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [effectivePlaying, nodes.length]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
  };

  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div className="border-t border-b border-rule py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Publishing pipeline
          </p>
          <span className="font-mono text-[11px] text-volt tabular-nums">
            0{activeIndex + 1} / 0{nodes.length}
          </span>
        </div>

        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={
              isPlaying
                ? "Pause publishing pipeline animation"
                : "Play publishing pipeline animation"
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-rule-strong hover:border-volt font-mono text-[11px] text-ink-secondary hover:text-ink transition-colors"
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

      {/* All 7 steps are readable before interaction; vertical on mobile, wrapping grid on desktop */}
      <div
        role="group"
        aria-label={ariaLabel}
        className="flex flex-col lg:grid lg:grid-cols-7 lg:gap-0"
      >
        {nodes.map((node, idx) => {
          const isCurrent = idx === activeIndex;
          const isComplete = idx < activeIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                aria-pressed={isCurrent}
                onClick={() => handleSelectStep(idx)}
                className={`relative text-left px-3 py-3.5 border transition-colors cursor-pointer lg:min-h-[5.75rem] flex flex-col justify-between ${
                  isCurrent
                    ? "border-volt bg-surface-active text-ink z-10"
                    : isComplete
                    ? "border-rule-strong bg-surface text-ink-secondary hover:border-ink"
                    : "border-rule bg-surface text-muted hover:border-rule-strong hover:text-ink-secondary"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isCurrent
                      ? "text-volt"
                      : isComplete
                      ? "text-ink-secondary"
                      : "text-muted"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="mt-2 font-mono text-[11.5px] font-medium leading-snug">
                  {node.label}
                </span>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-1.5 text-muted lg:hidden"
                >
                  <IconArrowDown className="w-3.5 h-3.5" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step progress hairline */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-between mt-3 gap-1"
      >
        {nodes.map((node, idx) => (
          <div key={node.id} className="flex-1 flex items-center gap-1">
            <div
              className={`h-[2px] flex-1 transition-colors duration-300 ${
                idx <= activeIndex ? "bg-volt" : "bg-rule"
              }`}
            />
            {idx < nodes.length - 1 && (
              <IconArrowRight
                className={`w-3 h-3 shrink-0 transition-colors duration-300 ${
                  idx < activeIndex ? "text-volt" : "text-rule-strong"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Readout bar */}
      <div
        aria-live="polite"
        className="mt-4 border border-rule bg-surface px-4 sm:px-5 py-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
          <span className="font-mono text-xs font-medium text-ink">
            0{activeIndex + 1} · {activeNode.label}
          </span>
          <span className="font-mono text-[11px] text-muted">
            {activeNode.source}
          </span>
        </div>
        <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[72ch]">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
};
