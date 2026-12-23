import { development, tagline, values } from "../content";
import { Button, PageHeading, Photo, Section } from "../site";
import { TeamBanner } from "./team-banner";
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
        <div className={styles.introCopy}>
          <PageHeading title="About us" subtitle={tagline} />
          <p className="lead">Blue Heron Developments is a NSW residential and commercial developer. We create homes and places in communities we know well, from Sydney’s Hills District to the Central Tablelands.</p>
          <div className="actions">
            <Button href="/projects">View our projects</Button>
            <Button href="/contact" style="outline">Talk to our team</Button>
          </div>
        </div>
      </Section>

      <Section className={styles.story}>
        <div className={styles.storyLayout}>
          <Photo
            name="what-we-do-plaza-overhead"
            alt=""
            className={styles.storyPhoto}
            sizes="(max-width: 820px) 89vw, (max-width: 1620px) 43vw, 700px"
          />
          <div className={styles.storyCopy}>
            <h2>Why a heron?</h2>
            <p className="lead">Patient by nature. Precise by design.</p>
            <p>A heron stands still, reads the water and moves only when the moment is right. That’s how we approach development. We take the time to find the right site and get the planning right. When we build, we build with precision.</p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={styles.sectionHeading}>What we stand for</h2>
        <div className={styles.values}>
          {values.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className={styles.process}>
          <div>
            <h2>How we develop</h2>
            <p className="lead">From finding the right site to supporting owners after handover.</p>
          </div>
          <ol className={styles.steps}>
            {development.map(([title, copy]) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className={styles.company}>
          <section className={styles.leadership}>
            <h2>Leadership</h2>
            <h3>Deep Sachdeva</h3>
            <p>Director</p>
          </section>
          <section className={`blue ${styles.group}`}>
            <h2>Our group</h2>
            <p>Blue Heron Developments works alongside its sister building company, myABODE Projects, so design, approvals and construction stay under one roof.</p>
            <Button href="/contact" style="light">Talk to our team</Button>
          </section>
        </div>
      </Section>
    </main>
  );
}
