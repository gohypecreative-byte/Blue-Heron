"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { articles, projects, register, registrationFor } from "./content";
import { Arrow, Button, Photo } from "./site";

function Filters({ labels, active, onChange, name }: { labels: string[]; active: string; onChange: (value: string) => void; name: string }) {
  return <div className="filters" role="group" aria-label={name}>{labels.map((label) => <button type="button" key={label} aria-pressed={active === label} onClick={() => onChange(label)}>{label}</button>)}</div>;
}

const projectFilters = ["All", "Current", "Upcoming", "Completed"];
const homeProjectFilters = projectFilters.slice(1);
const homeProjectImageSizes = "(max-width: 600px) 89vw, (max-width: 900px) 44vw, (max-width: 1200px) 29vw, (max-width: 1620px) 22vw, 350px";
const portfolioImageSizes = "(max-width: 440px) 89vw, (max-width: 700px) 44vw, (max-width: 1620px) 29vw, 465px";
const homeArticleImageSizes = "(max-width: 440px) 89vw, (max-width: 700px) 44vw, (max-width: 1620px) 22vw, 350px";
const homeProjectImages: Partial<Record<string, string>> = {
  anavrin: "home-project-anavrin",
  cadmore: "home-project-cadmore",
  windradyne: "home-project-windradyne",
  fishbourne: "home-project-fishbourne",
};
const portfolioProjectImages: Partial<Record<string, string>> = {
  fishbourne: "home-project-fishbourne",
  dawmere: "portfolio-dawmere",
  "completed-project-1": "portfolio-completed-1",
  "completed-project-2": "portfolio-completed-2",
  "completed-project-3": "portfolio-completed-3",
};
const projectPreviewImages: Record<string, string[]> = {
  Current: ["banner-residential"],
  Upcoming: ["journal-card-terraces", "service-residential", "banner-article-bathurst"],
  Completed: ["banner-article-terraces", "courtyard", "journal-card-bathurst", "banner-anavrin-detail"],
};

function Projects({ home = false, search }: { home?: boolean; search?: string | null }) {
  const [selection, setSelection] = useState<string>();
  const [firstCard, setFirstCard] = useState(0);
  const active = selection ?? projectFilters.find((item) => item.toLowerCase() === search) ?? (home ? "Current" : "All");
  const matching = projects.filter((project) => active === "All" || project.status === active || (active === "Current" && project.status === "In approvals"));
  const available = home ? matching.filter((project) => !project.name.startsWith("[")) : matching;
  const showEnquiry = home && active === "Current" && available.length === 3;
  const cardCount = available.length + Number(showEnquiry);
  const shown = Array.from({ length: cardCount }, (_, offset) => (firstCard + offset) % cardCount);
  const labels = home ? homeProjectFilters : projectFilters.map((status) => `${status} projects`);
  const track = useRef<HTMLDivElement>(null);
  return <>
    <div className="section-head">
      {home && <h2>Our projects</h2>}
      <Filters labels={labels} active={home ? active : `${active} projects`} onChange={(label) => {
        setFirstCard(0);
        setSelection(label.replace(/ projects$/, ""));
      }} name="Project status" />
    </div>
    {home && cardCount === 0 ? <div className="panel">
      <h3>Completed projects</h3>
      <p>Completed project details are not yet published. Contact us to ask about our past work.</p>
      <Arrow href="/contact">Contact us</Arrow>
    </div> : <div key={active} ref={home ? track : undefined} className={home ? "grid project-carousel" : "grid cols-3 portfolio"} tabIndex={home ? 0 : undefined} aria-label={home ? "Project cards" : undefined} role={home ? "region" : undefined}>
      {shown.map((index) => {
        const project = available[index];
        if (!project) return <article key="project-enquiry" className="project-card">
          <div className="project-media"><Photo name="home-project-enquiries" alt="Illustrative modern concrete and timber home at dusk" sizes={homeProjectImageSizes} /></div>
          <div className="card-copy">
            <h3>Current project enquiries</h3>
            <p className="meta">Sydney and regional NSW</p>
            <p>Get in touch for updates on our current homes or ask about a property walkthrough.</p>
            <div className="card-actions"><Button href={register}>Register interest</Button></div>
          </div>
        </article>;
        const previews = projectPreviewImages[project.status] ?? projectPreviewImages.Current;
        const image = (home ? homeProjectImages : portfolioProjectImages)[project.slug] ?? project.image ?? previews[index % previews.length];
        const alt = project.image ? "Illustrative exterior for " + project.name : "Representative architectural image";
        return <article key={project.slug} className="project-card">
        <div className="project-media">
          <Photo name={image} alt={alt} sizes={home ? homeProjectImageSizes : portfolioImageSizes} />
          {!home && <span className="project-status">{project.status}</span>}
        </div>
        <div className="card-copy">
          <h3>{project.name}</h3><p className="meta">{home ? project.location.split(" · [")[0] : project.location}</p>
          <p>{home && active === "Upcoming" ? "Details coming soon." : project.description}</p>
          <div className="card-actions">
            {(home && active === "Current" ? ["Register interest"] : project.actions).map((action) => {
              const Action = !home || action === "Register interest" || action === "Register early interest" ? Button : Arrow;
              const href = action === "View project" ? "/projects/" + project.slug : registrationFor(project.slug);
              return <Action key={action} href={href}>{action}</Action>;
            })}
          </div>
        </div>
      </article>;
      })}
    </div>}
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
  const displayed = home ? [articles[0], articles[1], articles[4], { ...articles[5], image: "sandstone" }] : articles.slice(1).filter((article) => active === "All" || article.category === active);
  return <>
    {!home && <Filters labels={filters} active={active} onChange={setActive} name="Article categories" />}
    <div className={`grid ${home ? "cols-4" : "cols-3"} article-grid`}>{displayed.map((article) => <article key={article.slug}>
      <Link href={"/blog/" + article.slug}><Photo name={article.image} sizes={home ? homeArticleImageSizes : portfolioImageSizes} className={article.image ? "" : "warm"} /><div className="eyebrow">{article.category}</div><h3>{home && article === articles[0] ? article.title.replace(" for buyers", "") : article.title}</h3></Link>
      {!home && <p>{article.summary}</p>}
    </article>)}</div>
  </>;
}

const harbourFinishes = [
  { name: "Salt white", colour: "var(--salt-white)", image: "harbour-salt-white" },
  { name: "Harbour mist", colour: "var(--rim)", image: "harbour-mist" },
  { name: "Heron blue", colour: "var(--heron-blue)", image: "harbour-heron-blue" },
  { name: "Pale oak", colour: "var(--pale-oak)", image: "harbour-pale-oak" },
  { name: "Deep slate", colour: "var(--deep-slate)", image: "harbour-deep-slate" },
];

const interiorSchemes = [
  {
    name: "Harbour",
    description: "Inspired by Sydney’s waterways, Harbour pairs soft whites and misty blues with pale timber.",
    materials: "Pale oak, honed white stone, brushed nickel, linen.",
    defaultImage: "harbour-salt-white",
    palette: harbourFinishes,
  },
  {
    name: "Sandstone",
    description: "Inspired by Sydney’s sandstone escarpments, this warm scheme brings together sandy neutrals, honey-toned timber and soft brass.",
    materials: "Honed sand-toned stone, honey oak veneer, brushed brass and oatmeal linen.",
    defaultImage: "sandstone-kitchen",
    palette: [
      { name: "Chalk", colour: "#f1ebe0", image: "sandstone-chalk" },
      { name: "Dune", colour: "#dcc7aa", image: "sandstone-dune" },
      { name: "Sandstone", colour: "#b99a75", image: "sandstone-sandstone" },
      { name: "Honey oak", colour: "#a97a4d", image: "sandstone-kitchen" },
      { name: "Soft brass", colour: "#8b704e", image: "sandstone-soft-brass" },
    ],
  },
  {
    name: "Tableland",
    description: "Drawing on the Central Tablelands, this scheme combines muted olive and warm grey with smoked timber and darker metal accents.",
    materials: "Muted olive cabinetry, smoked oak, honed grey stone, glazed ceramic and aged bronze.",
    defaultImage: "tableland-kitchen",
    palette: [
      { name: "Oat", colour: "#e5dbca", image: "tableland-oat" },
      { name: "Warm grey", colour: "#a39a89", image: "tableland-warm-grey" },
      { name: "Muted olive", colour: "#777761", image: "tableland-kitchen" },
      { name: "Smoked oak", colour: "#6e5140", image: "tableland-smoked-oak" },
      { name: "Aged bronze", colour: "#50443a", image: "tableland-aged-bronze" },
    ],
  },
];

export function SchemeExplorer() {
  const [active, setActive] = useState("Harbour");
  const [selectedImages, setSelectedImages] = useState<Record<string, string>>({});
  const scheme = interiorSchemes.find(({ name }) => name === active) ?? interiorSchemes[0];
  const selectedImage = selectedImages[scheme.name] ?? scheme.defaultImage;
  const finish = scheme.palette.find(({ image }) => image === selectedImage) ?? scheme.palette[0];
  return <>
    <Filters labels={interiorSchemes.map(({ name }) => name)} active={active} onChange={setActive} name="Interior schemes" />
    <article className="scheme">
      <Photo
        name={finish.image}
        alt={`${scheme.name} kitchen with ${finish.name.toLowerCase()} cabinetry`}
        sizes="(max-width: 820px) 89vw, (max-width: 1620px) 49vw, 800px"
        quality={90}
      />
      <div className="scheme-details" aria-live="polite">
        <h3>{scheme.name}</h3>
        <p>{scheme.description}</p>
        <ul className="swatches" aria-label="Select a cabinet finish">
          {scheme.palette.map(({ name, colour, image }) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={image === finish.image}
                onClick={() => setSelectedImages((previous) => ({ ...previous, [scheme.name]: image }))}
              >
                <span style={{ backgroundColor: colour }} />
                {name}
              </button>
            </li>
          ))}
        </ul>
        <p className="scheme-materials"><strong>{scheme.name === "Harbour" ? "Materials" : "Suggested materials"}</strong> {scheme.materials}</p>
      </div>
    </article>
  </>;
}
