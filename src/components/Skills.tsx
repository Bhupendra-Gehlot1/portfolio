import { SKILL_GROUPS } from "../data/portfolio";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="skills">
      <header className="band">
        <h2 id="skills-heading">Skills</h2>
        <p>What I build with.</p>
      </header>
      <dl>
        {SKILL_GROUPS.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>
              {g.items.split(", ").map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
