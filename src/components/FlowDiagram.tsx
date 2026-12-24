import React from "react";
import type { FlowDiagramData } from "../data/portfolio";
import { IconArrowBoth, IconArrowRight } from "./Icons";

interface FlowDiagramProps {
  diagram: FlowDiagramData;
}

export const FlowDiagram: React.FC<FlowDiagramProps> = ({ diagram }) => {
  const { ariaLabel, nodes, connector } = diagram;
  const ConnectorIcon =
    connector === "bidirectional" ? IconArrowBoth : IconArrowRight;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="bg-canvas border border-border rounded-md p-3.5 sm:p-4"
    >
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
        {nodes.map((node, idx) => (
          <React.Fragment key={node}>
            <span className="inline-flex items-center px-2.5 py-1.5 rounded bg-surface border border-border-strong font-mono text-[11.5px] sm:text-xs text-ink leading-snug">
              {node}
            </span>
            {idx < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="text-accent self-start sm:self-center pl-2 sm:pl-0 rotate-90 sm:rotate-0 shrink-0"
              >
                <ConnectorIcon className="w-3.5 h-3.5" />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
