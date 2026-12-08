import { register } from "./content";
import { ArticleCards, ProjectExplorer } from "./explorers";
import { HeroReveal } from "./hero-reveal";
import { HeroVideo } from "./hero-video";
import { ServiceCards } from "./service-cards";
import { WhatWeDo } from "./what-we-do";
import { Arrow, Button, Photo, Section } from "./site";

export default function Home() {
  return <main>
    <HeroVideo />
    <HeroReveal><section className="home-story">
      <Photo name="anavrin-hero" alt="Illustrative render of three cream brick terrace homes in Castle Hill" />
      <div className="home-story-copy"><h1>Patient by nature<br /><span>Precise by design</span></h1>
        <p className="lead">Blue Heron Developments creates homes and commercial places across Sydney and regional NSW. We choose sites carefully, design them thoughtfully and build them to last.</p>
        <div className="actions"><Button href="/projects">View our projects</Button><Button href={register} style="outline">Book an exclusive walkthrough</Button></div>
      </div>
    </section></HeroReveal>
    <ServiceCards />
    <WhatWeDo />
    <Section><ProjectExplorer home /></Section>
    <Section tone="blue"><div className="split"><div><div className="eyebrow">By invitation</div><h2>Register for an exclusive walkthrough</h2><p>See a Blue Heron home before it reaches the market. Join a guided digital tour from anywhere, or walk the site in person with our team.</p><Button href={register} style="light">Register your interest</Button></div>
      <div className="grid cols-2"><article className="walk-card"><h3>Digital walkthrough</h3><p>A live, guided video tour with plans, finishes and your questions answered on the call.</p></article><article className="walk-card"><h3>In-person walkthrough</h3><p>A private site or display visit, booked around you, with a member of the development team.</p></article></div>
    </div></Section>
    <Section tone="muted"><div className="split"><Photo name="banner-home-interiors" alt="Pale oak dining table beside an arched opening into the kitchen" className="interior-photo" quality={90} /><div><div className="eyebrow">Interiors</div><h2>Finished with the same care as the structure</h2><p>Choose from curated interior schemes, or work one-on-one with our team on selections for kitchens, bathrooms, joinery and lighting.</p><Arrow href="/interiors">Explore interiors</Arrow></div></div></Section>
    <Section className="quote"><h2>Sydney isn’t just where we live, it’s who we are!</h2></Section>
    <Section tone="muted"><div className="section-head"><h2>From the journal</h2><Arrow href="/blog">All articles</Arrow></div><ArticleCards home /></Section>
  </main>;
}
