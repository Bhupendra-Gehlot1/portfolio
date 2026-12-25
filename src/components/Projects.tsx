import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { IconArrowUpRight } from "./Icons";
import { Split } from "./Split";

function Project({ project, hold }: { project: ProjectItem; hold: "left" | "right" }) {
  return (
    <Split
      hold={hold}
      head={
        <>
          <h3 className="split-title">{project.title}</h3>
          <p className="split-sub">{project.subtitle} · Personal work</p>
          {project.label && <p className="sim-label">{project.label}</p>}
        </>
      }
      intro={<p className="outcome">{project.summary}</p>}
      steps={[
        ...(project.diagram?.nodes ?? []).map((n) => ({ key: n.id, tag: n.label, title: n.label, body: <p>{n.detail}</p> })),
        { key: "details", tag: project.detailsLabel, title: project.detailsLabel, body: <p>{project.details}</p> },
      ]}
      outro={
        <div className="project-foot">
          <p>{project.stack}</p>
          {project.links?.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      }
    />
  );
}

export function Projects() {
  return (
    <div id="projects">
      <header className="band">
        <h2>Personal projects</h2>
        <p>Independent products built outside work to explore publishing workflows, lending systems, and real-time collaboration.</p>
      </header>
      {PROJECTS.map((project, i) => (
        <Project key={project.id} project={project} hold={i % 2 ? "right" : "left"} />
      ))}
    </div>
  );
}
