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
  const labels = home ? homeProjectFilters : projectFilters.map((item, index) => item + " (" + [8, 3, 2, 3][index] + ")");
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = track.current;
    if (!carousel || cardCount < 2) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    const timer = window.setInterval(() => {
      if (motion.matches || document.hidden || carousel.matches(":focus-within") || (canHover.matches && carousel.matches(":hover"))) return;

      const end = carousel.scrollWidth - carousel.clientWidth;
      if (end <= 1) {
        const cards = Array.from(carousel.children);
        const positions = cards.map((card) => card.getBoundingClientRect().left);
        flushSync(() => setFirstCard((index) => (index + 1) % cardCount));
        cards.forEach((card, index) => {
          const distance = positions[index] - card.getBoundingClientRect().left;
          card.animate(index === 0
            ? [{ opacity: 0, transform: "translateX(18px)" }, { opacity: 1, transform: "none" }]
            : [{ transform: `translateX(${distance}px)` }, { transform: "none" }],
          { duration: 450, easing: "ease-out" });
        });
        return;
      }

      const first = carousel.children[0] as HTMLElement | undefined;
      const second = carousel.children[1] as HTMLElement | undefined;
      if (!first || !second) return;

      const step = second.offsetLeft - first.offsetLeft;
      const left = carousel.scrollLeft >= end - 1 ? 0 : Math.min(end, carousel.scrollLeft + step);
      carousel.scrollTo({ left, behavior: "smooth" });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [active, cardCount]);
  return <>
    <div className="section-head">
      {home && <h2>Our Projects</h2>}
      <Filters labels={labels} active={labels.find((label) => label.split(" (")[0] === active) ?? active} onChange={(label) => {
        setFirstCard(0);
        setSelection(label.split(" (")[0]);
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
          <div className="project-media"><Photo name="banner-residential" sizes={homeProjectImageSizes} /></div>
          <div className="card-copy">
            <h3>Current project enquiries</h3>
            <p className="meta">Sydney and regional NSW</p>
            <p>Get in touch for updates on our current homes or ask about a property walkthrough.</p>
            <div className="card-actions"><Button href={register}>Register interest</Button></div>
          </div>
        </article>;
        const previews = projectPreviewImages[project.status] ?? projectPreviewImages.Current;
        const image = project?.image ?? previews[index % previews.length];
        const alt = project.image ? "Illustrative exterior for " + project.name : "Representative architectural image";
        return <article key={project.slug} className="project-card">
        <div className="project-media"><Photo name={image} alt={alt} sizes={home ? homeProjectImageSizes : portfolioImageSizes} />{!home && <span className="project-status">{project.status}</span>}</div>
        <div className="card-copy">
          <h3>{project.name}</h3><p className="meta">{home ? project.location.split(" · [")[0] : project.location}</p>
          <p>{home && active === "Upcoming" ? "Details coming soon." : project.description}</p>
          <div className="card-actions">
            {(home && active === "Current" ? ["Register interest"] : project.actions).map((action) => {
              const Action = home && (action === "Register interest" || action === "Register early interest") ? Button : Arrow;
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
