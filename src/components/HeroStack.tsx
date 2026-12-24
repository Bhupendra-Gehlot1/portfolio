const LAYERS = [
  ["Product UI", "React · Next.js · Reusable Web SDK"],
  ["BFF & Orchestration", "Node.js · Express · gRPC · Config-driven templates"],
  ["Data & Queues", "PostgreSQL · DynamoDB · Redis · BullMQ"],
];

export function HeroStack() {
  return (
    <figure className="border-l-2 border-volt pl-5">
      <ol>
        {LAYERS.map(([label, detail]) => (
          <li key={label} className="border-b border-rule py-4">
            <p className="font-display text-xl text-ink">{label}</p>
            <p className="mt-1 font-mono text-xs text-muted">{detail}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 font-mono text-xs text-muted">
        Illustration of the layers I work across
      </figcaption>
    </figure>
  );
}