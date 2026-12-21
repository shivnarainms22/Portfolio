import { useState } from "react";
import { Figure, KnowledgeGraph, RankFlowEvidence } from "./Figures";
import { archive, categories, collection, featured, research, sites, workbench } from "../data/work";
import "./Projects.css";

function Resources({ item }) {
  return <>
    {item.details && <details>
      <summary>{item.tags ? "Case study" : "Study details"}</summary>
      {item.id === "rankflow" && <RankFlowEvidence />}
      {item.details.map(line => <p key={line}>{line}</p>)}
    </details>}
    {item.links && <div className="actions">
      {Object.entries(item.links).map(([label, url]) =>
        <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={item.title + " " + label}>{label} ↗</a>
      )}
    </div>}
  </>;
}

export function Projects() {
  return (
    <section id="projects">
      <div className="section-title">
        <h2>Featured work</h2>
        <a href="#collection">Browse all projects ↓</a>
      </div>
      {featured.map((item, index) =>
        <article className="feature" key={item.id} id={item.id}>
          <div>
            <div className="eyebrow">0{index + 1} / {item.categories[0]}</div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <p className="result">{item.result}</p>
            <div className="tags">{item.tags}</div>
            <Resources item={item} />
          </div>
          <Figure item={item} />
        </article>
      )}
    </section>
  );
}

function Card({ item }) {
  return (
    <article id={item.id} className="card">
      <div className="eyebrow">{item.categories[0]}</div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.result && <p className="result">{item.result}</p>}
      <Resources item={item} />
    </article>
  );
}

export function Research() {
  return (
    <section id="research">
      <h2>Research</h2>
      <div className="grid">{research.map(item => <Card item={item} key={item.title} />)}</div>
    </section>
  );
}

export function Spotlight() {
  return (
    <section id="workbench" className="spotlight">
      <div>
        <div className="eyebrow">{workbench.result}</div>
        <h2>Workbench</h2>
        <p>{workbench.summary}</p>
        <p>My agent translates questions into read-only Cypher queries. Each answer shows the exact relationships it retrieved so a researcher can inspect the reasoning.</p>
        <div className="actions">
          <a href={workbench.links.GitHub} target="_blank" rel="noreferrer">View GitHub ↗</a>
          <a href={import.meta.env.BASE_URL + "workbench.jpg"} target="_blank" rel="noreferrer">Workspace screenshot ↗</a>
        </div>
      </div>
      <KnowledgeGraph />
    </section>
  );
}

export function Interactive() {
  return (
    <section id="interactive">
      <h2>Interactive experiences</h2>
      <div className="sites">
        {sites.map(site => (
          <a key={site.id} id={site.id} href={site.url} target="_blank" rel="noreferrer">
            <img src={import.meta.env.BASE_URL + site.image} loading="lazy" alt="" width="1260" height="800" />
            <h3>{site.title}</h3>
            <p>{site.summary}</p>
            <strong>{site.action} ↗</strong>
          </a>
        ))}
      </div>
    </section>
  );
}

const related = [
  ...featured, workbench, ...research, ...sites,
  { id: "drone-ranger", title: "Drone Ranger", categories: ["Robotics"] }
];

export function Collection() {
  const [filter, setFilter] = useState("All");
  const matches = item => filter === "All" || item.categories.includes(filter);
  const relatedItems = related.filter(matches);
  const cards = collection.filter(matches);
  const older = archive.filter(matches);
  return (
    <section id="collection">
      <h2>More projects</h2>
      <div className="filters" aria-label="Filter projects" role="group">
        {categories.map(category =>
          <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
        )}
      </div>
      <div aria-live="polite">
        {filter !== "All" && relatedItems.length > 0 && <div className="related">Featured above
          {relatedItems.map(item => <a href={"#" + item.id} key={item.title}>{item.title} ↑</a>)}
        </div>}
        {cards.length > 0 && <div className="grid more">{cards.map(item => <Card key={item.title} item={item} />)}</div>}
        {older.length > 0 && <details className="archive" key={filter} open={filter !== "All"}>
          <summary>Project archive ({older.length})</summary>
          <div className="grid more">{older.map(item => <Card key={item.title} item={item} />)}</div>
        </details>}
      </div>
    </section>
  );
}
