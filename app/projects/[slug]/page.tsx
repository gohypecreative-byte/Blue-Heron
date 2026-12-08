import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, registrationFor } from "../../content";
import { Button, Photo, Section } from "../../site";

const details = projects.filter(({ actions }) => actions.includes("View project"));

function lookup(slug: string) {
  const project = details.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export function generateStaticParams() {
  return details.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  return { title: lookup((await params).slug).name };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = lookup((await params).slug);
  const anavrin = project.slug === "anavrin";
  const registration = registrationFor(project.slug);
  const facts = [["Location", "Castle Hill"], ["Type", "Terrace homes"], ["Homes", "3"], ["Bedrooms", "[#]"], ["Completion", "[DATE]"], ["Price guide", "[PRICE]"]];
  return <main>
    <Section className="intro project-intro"><Link className="arrow back" href="/projects">← All projects</Link><div className="eyebrow">{project.status} project</div><div className="section-head"><div><h1>{project.name}</h1><p>{anavrin ? "Terrace homes · Castle Hill, NSW" : project.location}</p></div>{anavrin && <Button href={registration}>Book a walkthrough</Button>}</div>
      {anavrin ? <div className="gallery"><Photo name="banner-anavrin-detail" alt="Illustrative street facade of the Anavrin terraces" eager quality={90} /><Photo name="living" alt="Illustrative living room" /><Photo name="anavrin-gallery-kitchen" alt="Illustrative Anavrin kitchen" /><Photo name="bedroom" alt="Illustrative main bedroom" /><Photo name="courtyard" alt="Illustrative private courtyard" /></div> : <Photo name={project.image} />}
    </Section>
    <Section tone="muted">{anavrin ? <div className="project-info"><div><h2>One block, three homes</h2><p>Anavrin replaces a single house with three terrace homes on a quiet Castle Hill street. Each terrace has its own walls and roof, for privacy and quiet between neighbours.</p><p>[Describe layouts, bedrooms, living areas, outdoor space, parking and orientation.]</p>
      <h3>Features</h3><ul className="grid cols-2"><li>Independent party walls and roofs</li><li>[Feature — e.g. stone kitchen benchtops]</li><li>[Feature — e.g. private courtyard]</li><li>[Feature — e.g. ducted air conditioning]</li><li>[Feature — e.g. double garage]</li><li>[Feature — interior scheme options]</li></ul>
      <h3>Location</h3><p>[Nearby schools, Castle Hill Metro, Castle Towers, parks and travel times.]</p><div className="map">[MAP]</div></div>
      <aside><div className="panel"><h3>At a glance</h3><dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div><div className="panel blue"><h3>Walk through Anavrin</h3><p>Choose a live digital tour or a private visit on site.</p><Button href={registration} style="light">Register interest</Button></div><div className="panel"><h3>Downloads</h3><Link className="arrow" href={registration}>Floor plans (PDF) →</Link><br /><Link className="arrow" href={registration}>Inclusions schedule (PDF) →</Link><p>Available to registered guests.</p></div></aside>
    </div> : <p>{project.description}</p>}</Section>
  </main>;
}
