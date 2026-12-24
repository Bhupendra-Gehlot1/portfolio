import React, { useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const LAYERS = [
  {
    id: "client",
    label: "Product UI",
    detail: "React · Next.js · Reusable Web SDK",
    z: 64,
    tone: "bg-surface border-rule-strong",
  },
  {
    id: "bff",
    label: "BFF & Orchestration",
    detail: "Node.js · Express · gRPC · Config-driven templates",
    z: 32,
    tone: "bg-cobalt-tint border-cobalt-border",
  },
  {
    id: "data",
    label: "Data & Queues",
    detail: "PostgreSQL · DynamoDB · Redis · BullMQ",
    z: 0,
    tone: "bg-stone border-rule-strong",
  },
] as const;

export const HeroStack3D: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeId, setActiveId] = useState<string>("bff");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 16 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[1];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="select-none"
    >
      <div
        className="relative h-[260px] sm:h-[290px] w-full flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        {/* Subtle floor shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 w-52 h-14 rounded-full bg-ink/8 blur-xl pointer-events-none"
        />

        {/* Isometric 3D stack */}
        <div
          className={`relative w-[220px] sm:w-[250px] h-[140px] sm:h-[155px] transition-transform duration-300 ease-out ${
            reducedMotion ? "" : "hero-stack-float"
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${56 + tilt.x}deg) rotateZ(${-36 + tilt.y}deg)`,
          }}
        >
          {LAYERS.map((layer) => {
            const isSelected = layer.id === activeId;
            const zOffset = isSelected ? layer.z + 18 : layer.z;

            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveId(layer.id)}
                onMouseEnter={() => setActiveId(layer.id)}
                className={`absolute inset-0 w-full h-full rounded-xl border text-left p-4 flex flex-col justify-between transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-cobalt ${
                  isSelected
                    ? "bg-cobalt text-white border-cobalt shadow-[0_18px_36px_-10px_rgba(0,71,255,0.42)]"
                    : `${layer.tone} text-ink shadow-[0_14px_28px_-14px_rgba(14,16,20,0.22)] hover:border-cobalt`
                }`}
                style={{
                  transform: `translateZ(${zOffset}px)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isSelected ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {layer.id}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? "bg-white" : "bg-cobalt/40"
                    }`}
                  />
                </div>

                <span className="font-display text-sm sm:text-base font-semibold leading-tight">
                  {layer.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live readout caption beneath the 3D stack */}
      <div className="mt-2 border-t border-rule pt-3 flex items-baseline justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-ink">{activeLayer.label}</p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">
            {activeLayer.detail}
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted shrink-0">
          3D · Interactive
        </span>
      </div>
    </div>
  );
};
