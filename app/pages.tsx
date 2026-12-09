import Link from "next/link";
import { articles, careers, development, navigation, promise, register, roles, serviceAnchor, services, servicesIntroduction, tagline, values } from "./content";
import { ArticleCards, ProjectExplorer, SchemeExplorer } from "./explorers";
import { EnquiryForm } from "./forms";
import { Arrow, Button, Intro, Photo, Section, TextCards } from "./site";

function WalkthroughCTA({ title = "Be first to see what’s next", copy = "Register once and we’ll invite you to digital or in-person walkthroughs before each public release." }) {
  return <Section tone="blue" className="cta"><div><h2>{title}</h2><p>{copy}</p></div><Button href={register} style="light">Register your interest</Button></Section>;
}

export function About() {
  return <>
    <Intro label="About us" title={tagline}><p className="lead">Blue Heron Developments is a NSW residential and commercial developer. We create homes and places in communities we know well, from Sydney’s Hills District to the Central Tablelands.</p></Intro>
    <Section tone="muted"><div className="split"><Photo name="team" alt="Illustrative image of construction professionals reviewing plans on site" /><div><h2>Why a heron?</h2><p>A heron stands still, reads the water and moves only when the moment is right. That’s how we approach development. We take the time to find the right site and get the planning right, and when we build, we build with precision.</p><p>[YOUR STORY: when Blue Heron was founded, why, and what drives the team.]</p><p className="accent"><strong>Patient by nature. Precise by design.</strong></p></div></div></Section>
    <Section><h2>What we stand for</h2><TextCards items={values} /></Section>
    <Section tone="muted"><h2>How we develop</h2><div className="grid cols-5">{development.map(([title, copy], index) => <article key={title}><div className="step-no">0{index + 1}</div><h3>{title}</h3><p>{copy}</p></article>)}</div></Section>
    <Section><h2>Leadership</h2><div className="grid cols-3">{[["Deep Sachdeva", "Director"], ["[Name]", "[Role]"], ["[Name]", "[Role]"]].map(([name, role], index) => <article key={index}><Photo className="portrait" /><h3>{name}</h3><p>{role}</p></article>)}</div></Section>
    <Section tone="blue" className="cta"><div><div className="eyebrow">Our group</div><p>Blue Heron Developments works alongside its sister building company, myABODE Projects, so design, approvals and construction stay under one roof.</p></div><Button href="/contact" style="light">Talk to our team</Button></Section>
  </>;
}

export function Services() {
  const audiences = [
    ["Home buyers", "Register for walkthroughs and early access to new releases.", "Register interest", register],
    ["Landowners", "Sell outright, by option or through a joint venture.", "Sell your site", "/sell-your-site"],
    ["Investors & partners", "Project partnerships for wholesale and sophisticated investors.", "Start a conversation", "/contact"],
    ["Commercial tenants", "Pre-commitment and fit-out for upcoming commercial space.", "Enquire", "/contact"],
  ];
  return <>
    <Intro label="Services" title="From site to settlement, under one roof"><p className="lead">{servicesIntroduction}</p></Intro>
    <Section tone="muted"><div className="grid cols-3">{services.map(([title, copy, ...list], index) => <article className="panel service-detail" id={serviceAnchor(title)} key={title}><div className="eyebrow">0{index + 1}</div><h3>{title}</h3><p>{copy}</p><ul>{list.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></Section>
    <Section><div className="split top"><div><h2>Who we work with</h2><p>Every engagement starts with a conversation and a clear, written scope.</p></div><div className="grid cols-2">{audiences.map(([title, copy, action, href]) => <article className="line-card" key={title}><h3>{title}</h3><p>{copy}</p><Arrow href={href}>{action}</Arrow></article>)}</div></div></Section>
    <Section tone="blue" className="cta"><h2>{promise}</h2><Button href="/contact" style="light">Discuss your project</Button></Section>
  </>;
}

export function Interiors() {
  const selection = [
    ["1. Choose a scheme", "Start from Harbour, Sandstone or Tableland."],
    ["2. Selections meeting", "Walk through samples with our team, in person or online."],
    ["3. Personalise", "Upgrade benchtops, tapware, flooring or lighting."],
    ["4. Sign off", "One clear schedule, locked in before construction."],
  ];
  const inclusions = [
    ["Kitchens", "[Benchtop, appliance and joinery inclusions]"], ["Bathrooms", "[Tiles, in-wall cisterns, tapware inclusions]"],
    ["Flooring & joinery", "[Flooring and robe inclusions]"], ["Lighting & outdoor", "[Lighting, BBQ and outdoor kitchen inclusions]"],
  ];
  return <>
    <Section className="hero interiors-hero"><div className="split"><div><div className="eyebrow">Interiors</div><h1>Considered inside and out</h1><p className="lead">Interiors are planned alongside the architecture, not after it. Light, storage, materials and flow are resolved early, so every Blue Heron home feels finished on the day you move in.</p><Button href={register}>See it on a walkthrough</Button></div><Photo name="banner-interiors-page" alt="White stone kitchen and dining area with pale oak joinery" className="warm" eager quality={90} /></div></Section>
    <Section tone="muted"><h2>Three schemes, rooted in place</h2><p>Each scheme draws on an Australian landscape. Choose one as-is, or use it as a starting point.</p><SchemeExplorer /></Section>
    <Section><h2>Your selections journey</h2><TextCards items={selection} /><div className="grid cols-4 inclusions">{inclusions.map(([title, copy]) => <article className="panel muted" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></Section>
  </>;
}

export function Portfolio() {
  return <>
    <Intro label="Project portfolio" title="Places we’ve built, are building and will build next"><p className="lead">From terrace homes in Castle Hill to new homes in Bathurst, each project is chosen patiently and delivered precisely.</p></Intro>
    <Section tone="muted" className="portfolio-section"><ProjectExplorer /></Section><WalkthroughCTA />
  </>;
}

export function Registration() {
  return <Section tone="muted" className="hero"><div className="split top form-split"><div><div className="eyebrow">By invitation</div><h1>Register for an exclusive walkthrough</h1><p className="lead">Registered guests see our homes before public release, receive floor plans and pricing first, and choose how they want to walk through.</p>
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
    <Intro label="For landowners" title="Have a site with potential? Let’s talk"><p className="lead">We buy land in Sydney and regional NSW, and we structure each deal around you. That can mean a straightforward sale, or terms that let you stay put until approval.</p></Intro>
    <Section tone="muted"><h2>Ways to sell</h2><div className="grid cols-3">{ways.map(([title, copy], index) => <article className={"panel " + (index === 1 ? "emphasis" : "")} key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="split top spaced"><div><h3>What we look for</h3><ul><li>Blocks suited to terraces or townhouses (R3 and R4 zones)</li><li>Sites near stations, centres and schools</li><li>Neighbouring lots that could be combined</li><li>Regional acreage with subdivision potential</li></ul></div><div><h3>How it works</h3><ol><li>Send us your site details</li><li>We assess feasibility, usually within [X] business days</li><li>We meet to discuss offer structures</li><li>You get independent legal and tax advice, then decide</li></ol></div></div></Section>
    <Section><div className="narrow"><h2>Tell us about your site</h2><EnquiryForm kind="site" /></div></Section>
  </>;
}

export function Careers() {
  return <>
    <Section className="hero"><div className="split"><div><div className="eyebrow">Careers</div><h1>Build something you’re proud to drive past</h1><p className="lead">We’re a hands-on team working across Sydney and regional NSW. If you care about doing things properly, we’d like to hear from you.</p></div><Photo name="banner-careers" alt="Illustrative construction team reviewing plans inside a timber-framed home" eager quality={90} /></div></Section>
    <Section tone="muted"><h2>Why join Blue Heron</h2><TextCards items={careers} /></Section>
    <Section><h2>Current vacancies</h2>{[1, 2].map((number) => <div key={number} className="opening"><div><h3>[Role title]</h3><p>[Location] · [Full-time]</p></div><Arrow href="#expression-of-interest">Apply</Arrow></div>)}<p>Roles we regularly recruit for</p><ul className="tags">{roles.map((role) => <li key={role}>{role}</li>)}</ul></Section>
    <Section tone="muted" id="expression-of-interest"><div className="narrow"><h2>Send an expression of interest</h2><p>No suitable role listed? Tell us about yourself and we’ll be in touch when something fits.</p><div className="panel"><EnquiryForm kind="careers" /></div></div></Section>
  </>;
}

export function Contact() {
  return <Section tone="muted" className="hero"><div className="split top form-split"><div><div className="eyebrow">Contact us</div><h1>Let’s start a conversation</h1><p className="lead">Buying, selling land, partnering or joining the team, we’ll put you straight through to the right person.</p>
    <dl className="contact-details">{[["Call", "[PHONE]"], ["Email", "[EMAIL]@blueheron.com.au"], ["Office", "[OFFICE ADDRESS], NSW"], ["Hours", "Mon to Fri [9 am to 5 pm] · Sat by appointment"]].map(([label, value]) => <div key={label}><dt className="eyebrow">{label}</dt><dd>{value}</dd></div>)}</dl><div className="map">[MAP]</div>
  </div><div className="panel"><EnquiryForm kind="contact" /></div></div></Section>;
}

export function Journal() {
  const featured = articles[0];
  return <>
    <Section className="intro journal"><div className="eyebrow">The journal</div><h1>Insights on building, buying and belonging</h1><div className="split featured"><Link href={"/blog/" + featured.slug} aria-label={featured.title}><Photo name="banner-journal" alt="Illustrative Sydney street lined with brick terraces" eager quality={90} /></Link><div><div className="eyebrow">Featured · {featured.category}</div><h2><Link href={"/blog/" + featured.slug}>{featured.title}</Link></h2><p>{featured.summary}</p><p className="meta">[DATE] · 6 min read</p></div></div></Section>
    <Section tone="muted"><ArticleCards /></Section>
    <Section tone="blue" className="cta"><div><h2>Get the journal in your inbox</h2><p>New articles and early project news, once a month.</p></div><EnquiryForm kind="journal" /></Section>
  </>;
}

export function Sitemap() {
  return <Section className="intro"><h1>Sitemap</h1><ul className="sitemap">{[...navigation, ["Register interest", register], ["Sell your site", "/sell-your-site"], ["Privacy policy", "/privacy-policy"], ["Terms of use", "/terms-of-use"]].map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></Section>;
}
