import React, { useState } from "react";
import type { FlowDiagramData } from "../data/portfolio";
import { IconArrowBoth, IconArrowDown, IconArrowRight } from "./Icons";

interface ArchitectureDiagramProps {
  diagram: FlowDiagramData;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  diagram,
}) => {
  const { ariaLabel, nodes, connector } = diagram;
  const [selectedIndex, setSelectedIndex] = useState<number>(
    nodes.length > 1 ? 1 : 0
  );
  const selectedNode = nodes[selectedIndex] ?? nodes[0];
  const DesktopConnector =
    connector === "bidirectional" ? IconArrowBoth : IconArrowRight;

  return (
    <div className="bg-stone rounded-xl p-5 sm:p-6">
      <div
        role="group"
        aria-label={ariaLabel}
        className="flex flex-col md:flex-row md:items-stretch gap-1.5 md:gap-0"
      >
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`flex-1 text-left px-3.5 py-3 rounded-lg border cursor-pointer ${
                  isSelected
                    ? "bg-cobalt text-white border-cobalt depth-card-active"
                    : "bg-surface text-ink border-rule hover:border-rule-strong depth-card"
                }`}
              >
                <span className="block font-mono text-[11.5px] font-medium leading-snug">
                  {node.label}
                </span>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 md:py-0 md:px-2 text-muted shrink-0"
                >
                  <IconArrowDown className="w-3.5 h-3.5 md:hidden" />
                  <DesktopConnector className="w-3.5 h-3.5 hidden md:block" />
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
        <span className="font-medium text-ink">{selectedNode.label}:</span>{" "}
        {selectedNode.detail}
      </p>
    </div>
  );
};
