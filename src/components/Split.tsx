import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "../hooks/useInView";
import { Flow3D } from "./Flow3D";

export interface Step {
  key: string;
  tag: string; // short name shown on the 3D block
  title?: string;
  body: ReactNode;
}

// One side holds still with its 3D blocks while the other side scrolls. `hold` picks the side.
export function Split({ id, hold, head, intro, steps, outro }: {
  id?: string;
  hold: "left" | "right";
  head: ReactNode;
  intro?: ReactNode;
  steps: Step[];
  outro?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const { ref, isVisible } = useInView<HTMLDivElement>(0.05);

  // The step crossing the middle of the screen is the active one.
  useEffect(() => {
    const nodes = [...(list.current?.children ?? [])] as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(nodes.indexOf(e.target as HTMLElement))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const select = (i: number) => list.current?.children[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id={id} className={`split hold-${hold}`}>
      <div ref={ref} data-visible={isVisible} className="split-grid">
        <div className="split-hold">
          <div className="split-sticky">
            {head}
            <Flow3D items={steps.map((s) => ({ title: s.tag }))} active={active} onSelect={select} label="Sections in this part" />
          </div>
        </div>
        <div className="split-scroll">
          {intro}
          <ol ref={list}>
            {steps.map((step, i) => (
              <li key={step.key} className={`step ${i === active ? "on" : ""}`}>
                {step.title && <h4>{step.title}</h4>}
                <div>{step.body}</div>
              </li>
            ))}
          </ol>
          {outro}
        </div>
      </div>
    </section>
  );
}
