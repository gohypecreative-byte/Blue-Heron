import type { CSSProperties } from "react";
import { register } from "./content";
import { ArticleCards, ProjectExplorer } from "./explorers";
import { HeroReveal } from "./hero-reveal";
import { HomeBrandBackground } from "./home-brand-background";
import { HomeFaq } from "./home-faq";
import { HomeInteriors } from "./home-interiors";
import { HomeReviews } from "./home-reviews";
import { ServiceCards } from "./service-cards";
import { SydneyBanner } from "./sydney-banner";
import { WhatWeDo } from "./what-we-do";
import { Arrow, Button, Photo, Section } from "./site";

export default function Home() {
  return <main>
    <section className="home-brand-hero" aria-label="Blue Heron Developments">
      <HomeBrandBackground />
      <svg className="home-brand-symbol" width="0" height="0" aria-hidden="true">
        <symbol id="home-brand-ribbon" viewBox="0 0 232 512">
          <path fill="#28566d" d="M0 0 211 122 172 170 0 72Z" />
          <path fill="#81a5b6" d="M172 170 221 142Q232 150 232 165V206L172 241Z" />
          <path fill="#81a5b6" d="M0 142 62 178V206L10 236Q0 228 0 216Z" />
          <path fill="#28566d" d="M10 236 62 206 211 292 172 341 25 256Q14 250 10 236Z" />
          <path fill="#81a5b6" d="M172 341 221 313Q232 321 232 336V377L172 411Z" />
          <path fill="#28566d" d="M0 311 62 347V475L0 512Z" />
        </symbol>
      </svg>
      <div className="home-brand-scene" aria-hidden="true">
        <div className="home-brand-mark">
          {Array.from({ length: 11 }, (_, layer) => (
            <svg
              key={layer}
              viewBox="0 0 232 512"
              className={layer === 0 || layer === 10 ? "home-brand-face" : undefined}
              style={{ "--layer": layer - 5 } as CSSProperties}
            >
              <use href="#home-brand-ribbon" />
            </svg>
          ))}
        </div>
      </div>
      <div className="home-brand-wordmark" aria-hidden="true">
        {["BLUE", "HERON"].map((word) => (
          <span key={word} className="home-brand-word">
            {[...word].map((letter) => <span key={letter}>{letter}</span>)}
          </span>
        ))}
      </div>
    </section>
    <div className="home-story-overlap">
      <HeroReveal><section className="home-story">
        <Photo name="home-service-luxury-commercial" alt="Illustration of a contemporary commercial building with a curved glass façade reflecting the blue sky" sizes="(max-width: 820px) 100vw, 52vw" />
        <div className="home-story-copy"><h1>Patient by nature. Precise by design</h1>
          <p className="lead">Blue Heron Developments creates homes and commercial places across Sydney and regional NSW. We choose sites carefully, design them thoughtfully and build them to last.</p>
          <div className="actions"><Button href="/projects">View our projects</Button><Button href={register} style="outline">Book an exclusive walkthrough</Button></div>
        </div>
      </section></HeroReveal>
      <ServiceCards />
    </div>
    <WhatWeDo />
    <Section className="home-projects"><ProjectExplorer home /></Section>
    <Section tone="blue" className="home-tour">
      <div className="split">
        <Photo name="living" alt="Illustrative living room with timber finishes and glass doors opening onto a garden" className="home-tour-photo" />
        <div className="home-tour-copy">
          <h2>Request a property tour</h2>
          <p>Explore a Blue Heron home with our team. Choose how you’d like to visit when you send your request.</p>
          <dl className="home-tour-options">
            <div><dt>Online tour</dt><dd>Join a live video call to review floor plans and finishes and ask questions.</dd></div>
            <div><dt>In-person visit</dt><dd>Meet our team for a private tour of the site or display home.</dd></div>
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
