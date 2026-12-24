import { development, tagline, values } from "../content";
import { Button, PageHeading, Photo, Section } from "../site";
import { TeamBanner } from "./team-banner";
import { WhyHeron } from "./why-heron";
import { HowWeDevelop } from "./how-we-develop";
import styles from "./about.module.css";

export const metadata = { title: "About us" };

const teamSlides = [
  { src: "/images/about-team-1.webp", alt: "Illustrative group portrait of six colleagues in a timber and stone lobby" },
  { src: "/images/about-team-2.webp", alt: "Illustrative group portrait of six colleagues around a table with architectural plans" },
  { src: "/images/about-team-3.webp", alt: "Illustrative group portrait of six colleagues in a contemporary concrete lobby" },
  { src: "/images/about-team-4.webp", alt: "Illustrative group portrait of six colleagues in a design studio" },
];

export default function Page() {
  return (
    <main className={styles.page}>
      <TeamBanner slides={teamSlides} />
      <Section>
        <div className="intro-editorial">
          <div className="intro-editorial-left">
            <PageHeading title="Our story" subtitle={tagline} />
          </div>
          <div className="intro-editorial-right">
            <p className="lead">Blue Heron Developments was founded on a simple belief: great places are never rushed. From Sydney’s Hills District to the Central Tablelands, we pair patient site selection with disciplined architecture and construction to create residential and commercial spaces built to endure.</p>
            <div className="actions">
              <Button href="/projects">View our projects</Button>
              <Button href="/contact" style="outline">Talk to our team</Button>
            </div>
          </div>
        </div>
      </Section>

      <WhyHeron />

      <Section className="values-section">
        <h2 className={styles.sectionHeading}>What we stand for</h2>
        <div className="values-grid">
          {values.map(([title, copy], index) => (
            <article key={title} className="value-card">
              <span className="value-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </Section>

      <HowWeDevelop />

      <Section className="leadership-section">
        <div className="leadership-card">
          <div className="leadership-media">
            <img
              src="/images/about-team-1.webp"
              alt="Deep Sachdeva, Director at Blue Heron Developments"
              className="leadership-img"
            />
          </div>
          <div className="leadership-copy">
            <span className="leadership-eyebrow">Leadership</span>
            <h2>Deep Sachdeva</h2>
            <p className="leadership-role">Director</p>
            <p className="leadership-note">
              Guiding site acquisition, architectural direction and delivery across every Blue Heron residential and commercial project.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="blue" className="group-section">
        <div className="group-banner-wrap">
          <img
            src="/images/our-group-banner.webp"
            alt="Blue Heron Developments and myABODE Projects team"
            className="group-banner-img"
          />
        </div>
        <div className="group-copy">
          <h2>Our group</h2>
          <p className="lead">
            Blue Heron Developments works alongside its sister building company, myABODE Projects, so design, approvals and construction stay under one roof.
          </p>
          <Button href="/contact" style="light">Talk to our team</Button>
        </div>
      </Section>
    </main>
  );
}
