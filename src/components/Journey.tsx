import { JOURNEY } from "../data/portfolio";
import { Split } from "./Split";

export function Journey() {
  return (
    <Split
      id="journey"
      hold="left"
      head={
        <>
          <h2 className="split-title">My Journey</h2>
          <p className="split-sub">
            From writing my first lines of code in college to owning lending products and internal platforms in production.
          </p>
        </>
      }
      steps={JOURNEY.map((item) => ({
        key: `${item.year}-${item.ref}`,
        tag: `${item.year} · ${item.title}`,
        title: item.subtitle,
        body: (
          <>
            <p className="step-meta">{item.year} · {item.title}</p>
            <p>{item.description}</p>
          </>
        ),
      }))}
    />
  );
}
