import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { Flow3D } from "./Flow3D";

const LAYERS = [
  { title: "Product UI", note: "React · Next.js · Reusable Web SDK" },
  { title: "BFF & Orchestration", note: "Node.js · Express · gRPC · Config-driven templates" },
  { title: "Data & Queues", note: "PostgreSQL · DynamoDB · Redis · BullMQ" },
];

export function HeroStack() {
  const still = usePrefersReducedMotion();
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (still) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % LAYERS.length), 2200);
    return () => window.clearInterval(id);
  }, [still]);

  return (
    <figure className="hero3d">
      <Flow3D items={LAYERS} active={active} onSelect={setActive} label="Layers I work across" />
      <figcaption className="mt-5 font-mono text-xs text-muted">Illustration of the layers I work across</figcaption>
    </figure>
  );
}
