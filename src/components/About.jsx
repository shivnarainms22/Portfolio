import { education, leadership, skillGroups } from "../data/portfolio";

export function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <p className="bio">
        As a research assistant at Northeastern University, I work on autonomous navigation,
        using depth cameras and simulation to help drones map obstacles and adapt their flight paths.
        <br /><br />
        I also build and evaluate AI agents. For Continuity, I planted faults in simulated
        streaming data and tested whether an agent could pinpoint which viewers were affected.
        The agent identified the right group in all three incidents. My rules-based system got
        two right and ran much faster.
        <br /><br />
        That tradeoff is what draws me to evaluation. Whether I’m training a small language model
        or optimizing a CUDA kernel, I want to know what improved, what it cost and when a simpler
        approach works just as well.
      </p>
      <div id="education">
        {education.map(item => <div className="role" key={item.school}>
          <div>{item.period}</div>
          <div><strong>{item.degree}</strong><p>{item.school}</p></div>
        </div>)}
      </div>
      <details id="skills">
        <summary>Technical skills</summary>
        {skillGroups.map(group => <p key={group.title}><strong>{group.title}</strong> · {group.items.join(", ")}</p>)}
      </details>
      <details id="leadership">
        <summary>Leadership &amp; volunteering</summary>
        {leadership.map(item => <p key={item.title}><strong>{item.title} · {item.period}</strong><br />{item.bullets[0]}</p>)}
      </details>
    </section>
  );
}
