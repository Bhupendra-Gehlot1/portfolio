import React, { useState } from "react";
import type { FlowDiagramData } from "../data/portfolio";
import { IconArrowBoth, IconArrowDown, IconArrowRight } from "./Icons";

interface ArchitectureDiagramProps {
  diagram: FlowDiagramData;
  title: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  diagram,
  title,
}) => {
  const { ariaLabel, nodes, connector } = diagram;
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const selectedNode = nodes[selectedIndex] ?? nodes[0];

  const DesktopConnector =
    connector === "bidirectional" ? IconArrowBoth : IconArrowRight;

  return (
    <div className="border-t border-b border-rule py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Architecture · {title}
        </p>
        <p className="font-mono text-[11px] text-muted">
          Select a node to inspect documented details
        </p>
      </div>

      {/* Fully readable node strip before any interaction; stacks vertically on mobile */}
      <div
        role="group"
        aria-label={ariaLabel}
        className="flex flex-col lg:flex-row lg:items-stretch gap-0"
      >
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`group flex-1 text-left px-4 py-4 sm:py-5 border transition-colors cursor-pointer ${
                  isSelected
                    ? "border-volt bg-surface-active text-ink"
                    : "border-rule-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                }`}
              >
                <span
                  className={`block font-mono text-[11px] tabular-nums mb-1.5 ${
                    isSelected ? "text-volt" : "text-muted group-hover:text-ink-secondary"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="block font-mono text-xs sm:text-[13px] font-medium leading-snug">
                  {node.label}
                </span>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-2 lg:py-0 lg:px-2.5 text-muted shrink-0"
                >
                  <IconArrowDown className="w-4 h-4 lg:hidden" />
                  <DesktopConnector className="w-4 h-4 hidden lg:block" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Inline flat spec readout bar — documented facts only */}
      <div
        aria-live="polite"
        className="mt-4 border border-rule bg-surface px-4 sm:px-5 py-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
          <span className="font-mono text-xs font-medium text-ink">
            0{selectedIndex + 1} · {selectedNode.label}
          </span>
          <span className="font-mono text-[11px] text-muted">
            {selectedNode.source}
          </span>
        </div>
        <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.65] max-w-[72ch]">
          {selectedNode.detail}
        </p>
      </div>
    </div>
  );
};
