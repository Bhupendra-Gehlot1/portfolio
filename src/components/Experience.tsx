import { CRED_CASE_STUDIES, EARLIER_EXPERIENCE, MORE_CRED_WORK, type CaseStudy } from "../data/portfolio";
import { Split } from "./Split";

function Study({ study, hold }: { study: CaseStudy; hold: "left" | "right" }) {
  return (
    <Split
      hold={hold}
      head={
        <>
          <h3 className="split-title">{study.title}</h3>
          <p className="split-sub">{study.subtitle} · CRED</p>
          <dl className="metrics">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </>
      }
      intro={<p className="outcome">{study.outcome}</p>}
      steps={[
        { key: "problem", tag: "Problem", title: "Problem", body: <p>{study.problem}</p> },
        { key: "ownership", tag: "What I owned", title: "What I owned", body: <p>{study.ownership}</p> },
        {
          key: "how",
          tag: "How it works",
          title: "How it works",
          body: (
            <>
              <p>{study.howItWorks}</p>
              {study.covers && <p className="mt-3">{study.covers}</p>}
            </>
          ),
        },
        ...study.diagram.nodes.map((n) => ({ key: n.id, tag: n.label, title: n.label, body: <p>{n.detail}</p> })),
      ]}
      outro={study.note ? <p className="note-line">{study.note}</p> : undefined}
    />
  );
}

export function Experience() {
  return (
    <div id="work">
      <header className="band">
        <h2>Work at CRED</h2>
        <p>Lending journeys, integrations, and internal platforms owned from spec through production.</p>
      </header>

      {CRED_CASE_STUDIES.map((study, i) => (
        <Study key={study.id} study={study} hold={i % 2 ? "left" : "right"} />
      ))}

      <Split
        hold="left"
        head={<h3 className="split-title">More from CRED</h3>}
        steps={MORE_CRED_WORK.map((item) => ({
          key: item.title,
          tag: item.title,
          title: item.title,
          body: (
            <>
              <p>{item.description}</p>
              {"metrics" in item && item.metrics && <p className="step-meta mt-3">{item.metrics}</p>}
            </>
          ),
        }))}
      />

      <Split
        hold="right"
        head={<h3 className="split-title">Earlier experience</h3>}
        steps={EARLIER_EXPERIENCE.map((exp) => ({
          key: exp.company,
          tag: `${exp.company} · ${exp.year}`,
          title: `${exp.role}, ${exp.company}`,
          body: <p>{exp.description}</p>,
        }))}
      />
    </div>
  );
}
