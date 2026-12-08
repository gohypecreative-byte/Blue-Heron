"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { articles, projects, registrationFor } from "./content";
import { Arrow, Photo } from "./site";

function Filters({ labels, active, onChange, name }: { labels: string[]; active: string; onChange: (value: string) => void; name: string }) {
  return <div className="filters" role="group" aria-label={name}>{labels.map((label) => <button type="button" key={label} aria-pressed={active === label} onClick={() => onChange(label)}>{label}</button>)}</div>;
}

const projectFilters = ["All", "Current", "Upcoming", "Completed"];
function Projects({ home = false, search }: { home?: boolean; search?: string | null }) {
  const [selection, setSelection] = useState<string>();
  const active = selection ?? projectFilters.find((item) => item.toLowerCase() === search) ?? (home ? "Current" : "All");
  const shown = projects.filter((project) => active === "All" || project.status === active || (active === "Current" && project.status === "In approvals"));
  const labels = (home ? projectFilters.slice(1) : projectFilters).map((item, index) => home ? item : item + " (" + [8, 3, 2, 3][index] + ")");
  return <>
    <div className="section-head">
      {home && <div><div className="eyebrow">Our projects</div><h2>Current, upcoming and completed</h2></div>}
      <Filters labels={labels} active={labels.find((label) => label.split(" (")[0] === active) ?? active} onChange={(label) => setSelection(label.split(" (")[0])} name="Project status" />
    </div>
    <div className={"grid cols-3 " + (home ? "" : "portfolio")}>
      {shown.map((project) => <article key={project.slug} className="project-card">
        <div className="project-media"><Photo name={project.image} className={project.status === "Upcoming" || project.slug.endsWith("1") || project.slug.endsWith("3") ? "warm" : ""} alt={project.image ? "Illustrative exterior for " + project.name : ""} /><span className="project-status">{project.status}</span></div>
        <div className="card-copy">
          <h3>{project.name}</h3><p className="meta">{project.location}</p>
          <p>{home && project.slug === "windradyne" ? "A collection of six new homes, from French provincial to Nordic-inspired facades." : project.description}</p>
          <div className="card-actions">{(home && active === "Current" ? ["Register interest"] : project.actions).map((action) => <Arrow key={action} href={action === "View project" ? "/projects/" + project.slug : registrationFor(project.slug)}>{action}</Arrow>)}</div>
        </div>
      </article>)}
    </div>
  </>;
}

function FilteredProjects() {
  const status = useSearchParams().get("status");
  return <Projects key={status} search={status} />;
}

export function ProjectExplorer({ home = false }: { home?: boolean }) {
  return home ? <Projects home /> : <Suspense fallback={<Projects />}><FilteredProjects /></Suspense>;
}

export function ArticleCards({ home = false }: { home?: boolean }) {
  const filters = ["All", "Buying", "Planning & approvals", "Building", "Regional NSW", "Interiors", "Landowners"];
  const [active, setActive] = useState("All");
  const displayed = home ? [articles[0], articles[1], articles[4]] : articles.slice(1).filter((article) => active === "All" || article.category === active);
  return <>
    {!home && <Filters labels={filters} active={active} onChange={setActive} name="Article categories" />}
    <div className="grid cols-3 article-grid">{displayed.map((article) => <article key={article.slug}>
      <Link href={"/blog/" + article.slug}><Photo name={article.image} className={article.image ? "" : "warm"} /><div className="eyebrow">{article.category}</div><h3>{home && article === articles[0] ? article.title.replace(" for buyers", "") : article.title}</h3></Link>
      {!home && <p>{article.summary}</p>}
    </article>)}</div>
  </>;
}

const schemes = [
  { name: "Harbour", colours: [["Salt white", "var(--salt-white)"], ["Harbour mist", "var(--rim)"], ["Heron blue", "var(--heron-blue)"], ["Pale oak", "var(--pale-oak)"], ["Deep slate", "var(--deep-slate)"]] },
  { name: "Sandstone", colours: [] },
  { name: "Tableland", colours: [] },
];

export function SchemeExplorer() {
  const [active, setActive] = useState("Harbour");
  const scheme = schemes.find(({ name }) => name === active)!;
  return <>
    <Filters labels={schemes.map(({ name }) => name)} active={active} onChange={setActive} name="Interior schemes" />
    <article className="scheme panel split"><Photo name={scheme.name.toLowerCase()} alt={scheme.name + " interior scheme illustration"} /><div><h3>{scheme.name}</h3>
      {scheme.name === "Harbour" && <><p>Light and airy, inspired by Sydney’s waterways. Soft whites, misty blues and pale timber.</p><div className="swatches">{scheme.colours.map(([name, color]) => <div key={name}><span style={{ backgroundColor: color }} />{name}</div>)}</div><p><strong>Materials:</strong> Pale oak, honed white stone, brushed nickel, linen.</p></>}
    </div></article>
  </>;
}
