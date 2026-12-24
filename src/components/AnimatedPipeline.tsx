import React, { useEffect, useState } from "react";
import type { FlowDiagramData } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { IconArrowDown, IconPause, IconPlay } from "./Icons";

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

  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div className="bg-stone rounded-xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="font-mono text-xs text-muted tabular-nums">
          Step {activeIndex + 1} of {nodes.length}
        </span>

        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause pipeline animation" : "Play pipeline animation"}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-cobalt px-2.5 py-1 rounded-md bg-surface border border-rule hover:border-cobalt-border transition-colors"
          >
            {isPlaying ? (
              <>
                <IconPause className="w-3 h-3" />
                Pause
              </>
            ) : (
              <>
                <IconPlay className="w-3 h-3" />
                Play
              </>
            )}
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label={ariaLabel}
        className="flex flex-col lg:grid lg:grid-cols-7 lg:gap-1.5"
      >
        {nodes.map((node, idx) => {
          const isCurrent = idx === activeIndex;
          const isPast = idx < activeIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                aria-pressed={isCurrent}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(false);
                }}
                className={`text-left px-2.5 py-2.5 rounded-lg border cursor-pointer ${
                  isCurrent
                    ? "bg-cobalt text-white border-cobalt depth-card-active"
                    : isPast
                    ? "bg-cobalt-tint text-cobalt border-cobalt-border depth-card"
                    : "bg-surface text-ink-secondary border-rule hover:border-rule-strong depth-card"
                }`}
              >
                <span className="block font-mono text-[11px] font-medium leading-snug">
                  {node.label}
                </span>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 text-muted lg:hidden"
                >
                  <IconArrowDown className="w-3 h-3" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-4 pt-3.5 border-t border-rule text-sm text-ink-secondary leading-relaxed max-w-[68ch]"
      >
        <span className="font-medium text-ink">{activeNode.label}:</span>{" "}
        {activeNode.detail}
      </p>
    </div>
  );
};
