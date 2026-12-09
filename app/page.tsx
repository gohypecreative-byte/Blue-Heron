import { register } from "./content";
import { ArticleCards, ProjectExplorer } from "./explorers";
import { HeroReveal } from "./hero-reveal";
import { HeroVideo } from "./hero-video";
import { HomeFaq } from "./home-faq";
import { HomeInteriors } from "./home-interiors";
import { HomeReviews } from "./home-reviews";
import { ServiceCards } from "./service-cards";
import { SydneyBanner } from "./sydney-banner";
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
    <Section className="home-projects"><ProjectExplorer home /></Section>
    <Section tone="blue" className="home-tour">
      <div className="split">
        <Photo name="living" alt="Illustrative living room with timber finishes and glass doors opening onto a garden" className="home-tour-photo" />
        <div className="home-tour-copy">
          <h2>Request a property tour</h2>
          <p>Explore a Blue Heron home with our team. Choose how you’d like to visit when you send your request.</p>
          <dl className="home-tour-options">
            <div><dt>Online Tour</dt><dd>Join a live video call to review floor plans and finishes and ask questions.</dd></div>
            <div><dt>In-Person Visit</dt><dd>Meet our team for a private tour of the site or display home.</dd></div>
          </dl>
          <Button href={register} style="light">Request a tour</Button>
        </div>
      </div>
    </Section>
    <HomeInteriors />
    <SydneyBanner>
      <Photo name="banner-sydney" className="sydney-banner-image" sizes="100vw" />
    </SydneyBanner>
    <HomeFaq />
    <HomeReviews />
    <Section tone="muted" className="home-journal"><div className="section-head"><h2>From the journal</h2><Arrow href="/blog">All articles</Arrow></div><ArticleCards home /></Section>
  </main>;
}
