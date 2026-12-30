import Link from "next/link";
import { articles, careers, navigation, promise, register, serviceAnchor, services, servicesIntroduction } from "./content";
import { CareerVacancies } from "./careers/vacancies";
import { ArticleCards, ProjectExplorer, SchemeExplorer } from "./explorers";
import { EnquiryForm } from "./forms";
import { SelectionJourney } from "./interiors/selection-journey";
import { HomeInteriors } from "./home-interiors";
import { Arrow, Button, Intro, PageHeading, Photo, Section, TextCards } from "./site";
import { ServicesSteps } from "./services/services-steps";
import { ServicesCta } from "./services/services-cta";
import { TeamBanner } from "./about/team-banner";

function WalkthroughCTA() {
  return (
    <section className="portfolio-walkthrough blue" aria-labelledby="portfolio-walkthrough-heading">
      <Photo name="banner-residential" sizes="100vw" />
      <div className="wrap">
        <div className="portfolio-walkthrough-copy">
          <h2 id="portfolio-walkthrough-heading">Be first to see what’s next</h2>
          <p>Register once and we’ll invite you to digital or in-person walkthroughs before each public release.</p>
          <Button href={register} style="light">Register your interest</Button>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const audiences = [
    ["Home buyers", "Register for walkthroughs and early access to new releases.", "Register interest", register],
    ["Landowners", "Sell outright, by option or through a joint venture.", "Sell your site", "/sell-your-site"],
    ["Investors & partners", "Project partnerships for wholesale and sophisticated investors.", "Start a conversation", "/contact"],
    ["Commercial tenants", "Pre-commitment and fit-out for upcoming commercial space.", "Enquire", "/contact"],
  ];
  return <>
    <section className="services-hero-banner" data-full-bleed-hero aria-label="Services hero banner">
      <Photo name="banner-residential" alt="Contemporary architectural residence developed by Blue Heron" className="services-hero-img" sizes="100vw" />
    </section>
    <ServicesSteps />
    <Section className="who-work-section">
      <div className="who-work-split">
        <div className="who-work-sticky">
          <h2>Who we work with</h2>
          <p className="who-work-accent">Personal, direct, and collaborative</p>
          <p className="who-work-lead">Every engagement starts with a conversation and a clear, written scope.</p>
          <div className="who-work-cta">
            <Button href="/contact">Discuss your project</Button>
          </div>
        </div>
        <div className="who-work-cards">
          {audiences.map(([title, copy, action, href], index) => (
            <article className="who-work-stack-card" key={title}>
              <span className="who-work-badge">0{index + 1}</span>
              <div className="who-work-stack-body">
                <h3>{title}</h3>
                <p>{copy}</p>
                <Arrow href={href}>{action}</Arrow>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
    <ServicesCta />
  </>;
}

export function Interiors() {
  const inclusions = [
    ["Kitchens", "[Benchtop, appliance and joinery inclusions]"], ["Bathrooms", "[Tiles, in-wall cisterns, tapware inclusions]"],
    ["Flooring & joinery", "[Flooring and robe inclusions]"], ["Lighting & outdoor", "[Lighting, BBQ and outdoor kitchen inclusions]"],
  ];
  return <>
    <section className="interiors-hero" data-full-bleed-hero>
      <Photo name="banner-interiors-page" alt="White stone kitchen and dining area with pale oak joinery" eager sizes="100vw" quality={90} />
      <div className="wrap">
        <PageHeading title="Interiors" subtitle="Considered inside and out" />
        <p className="lead">Interiors are planned alongside the architecture, not after it. Light, storage, materials and flow are resolved early, so every Blue Heron home feels finished on the day you move in.</p>
        <Button href={register}>See it on a walkthrough</Button>
      </div>
    </section>
    <Section className="interior-schemes">
      <header className="interior-schemes-intro">
        <h2>Three schemes, rooted in place</h2>
        <p>Each scheme draws on an Australian landscape. Choose one as-is, or use it as a starting point.</p>
      </header>
      <SchemeExplorer />
    </Section>
    <Section>
      <h2 className="selection-journey-heading">Your selections journey</h2>
      <SelectionJourney />
    </Section>
    <HomeInteriors
      eyebrow=""
      headingTop="Thoughtful finishes,"
      headingAccent="included as standard"
      showButton={false}
      items={[
        { title: "Kitchens", image: "anavrin-gallery-kitchen", alt: "Stone kitchen island with timber cabinetry", description: "Benchtop, appliance and joinery inclusions." },
        { title: "Bathrooms", image: "service-interiors", alt: "Stone bathroom vanity and tapware", description: "Tiles, in-wall cisterns, tapware inclusions." },
        { title: "Flooring & joinery", image: "living", alt: "Built-in timber joinery and flooring", description: "Flooring and robe inclusions." },
        { title: "Lighting & outdoor", image: "banner-home-interiors", alt: "Architectural lighting and outdoor kitchen", description: "Lighting, BBQ and outdoor kitchen inclusions." },
      ]}
    />
  </>;
}

export function Portfolio() {
  return <>
    <div data-full-bleed-hero>
      <Photo
        name="banner-project-portfolio"
        alt="Architectural illustration of contemporary terrace homes with concrete façades and timber screens at dusk"
        className="portfolio-banner"
        eager
        sizes="100vw"
      />
    </div>
    <Section className="portfolio-intro">
      <PageHeading title="Project portfolio" subtitle="Places we’ve built, are building and will build next" />
      <div className="portfolio-intro-copy">
        <p>From terrace homes in Castle Hill to new homes in Bathurst, each project is chosen patiently and delivered precisely.</p>
        <p>At Anavrin in Castle Hill, we reimagined a single house block as three terrace homes, each with its own walls and roof. Nearby, Cadmore proposes three multi-storey terraces, and Fishbourne is planned near Castle Hill Showground Metro.</p>
        <p>In Bathurst, Windradyne brings together six new homes, from single-storey French provincial designs to Nordic-inspired façades.</p>
        <div className="actions">
          <Button href="/contact">Contact us</Button>
          <Button href="#project-list" style="outline">View projects</Button>
        </div>
      </div>
    </Section>
    <Section className="portfolio-section" id="project-list"><ProjectExplorer /></Section><WalkthroughCTA />
  </>;
}

export function Registration() {
  return <Section tone="muted" className="hero"><div className="split top form-split"><div><PageHeading title="Register interest" subtitle="Exclusive walkthroughs by invitation" /><p className="lead">Registered guests see our homes before public release, receive floor plans and pricing first, and choose how they want to walk through.</p>
    <ol className="registration-steps">
      <li><strong>Register.</strong> Tell us which project interests you and how you’d like to see it.</li>
      <li><strong>We confirm.</strong> A member of our team calls to lock in a time that suits you.</li>
      <li><strong>Walk through.</strong> Join us online or on site, with plans, finishes and answers on hand.</li>
    </ol>
  </div><div className="panel"><EnquiryForm kind="walkthrough" /></div></div></Section>;
}

export function Sell() {
  const ways = [["Outright purchase", "A clean contract and an agreed settlement date."], ["Put and call option", "We pay an option fee, take the site through approval at our cost, then settle. You can keep living there in the meantime."], ["Joint venture", "Contribute your land and share in the finished development."]];
  return <>
    <Intro title="Sell your site" subtitle="Have a site with potential? Let’s talk"><p className="lead">We buy land in Sydney and regional NSW, and we structure each deal around you. That can mean a straightforward sale, or terms that let you stay put until approval.</p></Intro>
    <Section tone="muted"><h2>Ways to sell</h2><div className="grid cols-3">{ways.map(([title, copy], index) => <article className={"panel " + (index === 1 ? "emphasis" : "")} key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="split top spaced"><div><h3>What we look for</h3><ul><li>Blocks suited to terraces or townhouses (R3 and R4 zones)</li><li>Sites near stations, centres and schools</li><li>Neighbouring lots that could be combined</li><li>Regional acreage with subdivision potential</li></ul></div><div><h3>How it works</h3><ol><li>Send us your site details</li><li>We assess feasibility, usually within [X] business days</li><li>We meet to discuss offer structures</li><li>You get independent legal and tax advice, then decide</li></ol></div></div></Section>
    <Section><div className="narrow"><h2>Tell us about your site</h2><EnquiryForm kind="site" /></div></Section>
  </>;
}

export function Careers() {
  return <>
    <section className="services-hero-banner" aria-label="Careers hero banner">
      <Photo name="banner-careers" alt="Illustrative construction team reviewing plans inside a timber-framed home" className="services-hero-img" eager quality={90} sizes="100vw" />
    </section>
    <Intro title="Careers" subtitle="Build something you’re proud to drive past">
      <p className="lead">We’re a hands-on team working across Sydney and regional NSW. If you care about doing things properly, we’d like to hear from you.</p>
    </Intro>
    <Section className="careers-benefits">
      <div className="careers-benefits-heading">
        <h2>Why join Blue Heron</h2>
        <p>Work with a hands-on team that develops homes across Sydney and regional NSW, from site acquisition through to handover.</p>
      </div>
      <TextCards items={careers} />
      <div className="careers-benefits-panels">
        <div className="careers-benefits-panel careers-benefits-photo blue">
          <Photo name="banner-residential" sizes="(max-width: 760px) 89vw, 44vw" />
          <h3>Find your next role</h3>
          <Button href="#career-vacancies" style="light">Explore roles</Button>
        </div>
        <div className="careers-benefits-panel careers-benefits-interest">
          <h3>Interested in joining us?</h3>
          <p>Tell us what kind of work you’re looking for, and we’ll be in touch when a suitable role comes up.</p>
          <Arrow href="#expression-of-interest">Send an expression of interest</Arrow>
        </div>
      </div>
    </Section>
    <CareerVacancies />
    <Section tone="muted" id="expression-of-interest"><div className="narrow"><h2>Send an expression of interest</h2><p>No suitable role listed? Tell us about yourself and we’ll be in touch when something fits.</p><div className="panel"><EnquiryForm kind="careers" /></div></div></Section>
  </>;
}

export function Contact() {
  return <Section tone="muted" className="hero"><div className="split top form-split"><div><PageHeading title="Contact us" subtitle="Let’s start a conversation" /><p className="lead">Buying, selling land, partnering or joining the team, we’ll put you straight through to the right person.</p>
    <dl className="contact-details">{[["Call", "[Phone]"], ["Email", "[Email]@blueheron.com.au"], ["Office", "[Office address], NSW"], ["Hours", "Mon to Fri [9 am to 5 pm] · Sat by appointment"]].map(([label, value]) => <div key={label}><dt className="eyebrow">{label}</dt><dd>{value}</dd></div>)}</dl><div className="map">[Map]</div>
  </div><div className="panel"><EnquiryForm kind="contact" /></div></div></Section>;
}

export function Journal() {
  const featured = articles[0];
  const journalSlides = [
    { src: "/images/banner-residential.webp", alt: "Contemporary architectural residence" },
    { src: "/images/banner-commercial.webp", alt: "Contemporary commercial architecture" },
    { src: "/images/why-heron-1.webp", alt: "Concrete and timber residential facade at dusk" },
    { src: "/images/why-heron-2.webp", alt: "Minimalist travertine and oak interior" },
  ];
  return <>
    <div className="journal-hero-banner">
      <TeamBanner slides={journalSlides} />
    </div>
    <Section className="intro journal"><PageHeading title="The journal" subtitle="Insights on building, buying and belonging" /><div className="split featured"><Link href={"/blog/" + featured.slug} aria-label={featured.title}><Photo name="banner-journal" alt="Illustrative Sydney street lined with brick terraces" eager quality={90} /></Link><div><div className="eyebrow">Featured · {featured.category}</div><h2><Link href={"/blog/" + featured.slug}>{featured.title}</Link></h2><p>{featured.summary}</p><p className="meta">[Date] · 6 min read</p></div></div></Section>
    <Section tone="muted"><ArticleCards /></Section>
    <Section tone="blue" className="cta"><div><h2>Get the journal in your inbox</h2><p>New articles and early project news, once a month.</p></div><EnquiryForm kind="journal" /></Section>
  </>;
}

export function Sitemap() {
  return <Section className="intro"><h1>Sitemap</h1><ul className="sitemap">{[...navigation, ["Register interest", register], ["Sell your site", "/sell-your-site"], ["Privacy policy", "/privacy-policy"], ["Terms of use", "/terms-of-use"]].map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></Section>;
}
