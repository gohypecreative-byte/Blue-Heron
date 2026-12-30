import { Contact } from "../pages";
import { TeamBanner } from "../about/team-banner";
import { register } from "../content";
import { Section } from "../site";
import Link from "next/link";

export const metadata = { title: "Contact us" };

const contactSlides = [
  { src: "/images/contact-hero-coastal-residence.webp", alt: "Pale stone coastal home with a recessed steel entrance" },
  { src: "/images/contact-hero-oak-staircase.webp", alt: "Floating oak staircase beneath a wide skylight" },
  { src: "/images/contact-hero-brick-residence.webp", alt: "Dark brick residence with a warmly lit timber entrance at dusk" },
  { src: "/images/contact-hero-gallery-entry.webp", alt: "Glazed gallery entrance framed by pale concrete columns" },
];

export default function Page() {
  return <main className="contact-page">
    <TeamBanner slides={contactSlides} fullBleed label="Contact page architecture" />
    <Section className="contact-overview">
      <div>
        <p className="contact-overview-intro">Get in touch with Blue Heron Developments to talk about buying a home, selling your site or partnering with us on a development.</p>
        <h2>How to reach us</h2>
        <ul>
          <li>Office hours · Monday to Friday, 9 am to 5 pm</li>
          <li>Saturday by appointment</li>
          <li>Sydney and regional NSW</li>
          <li><a href="#contact-enquiry">Send an enquiry</a></li>
        </ul>
      </div>
      <aside className="contact-overview-card" aria-labelledby="contact-enquiry-title">
        <h3 id="contact-enquiry-title">Let’s talk about your plans</h3>
        <p>Tell us what you have in mind and we’ll put you in touch with the right person.</p>
        <div className="contact-overview-actions">
          <a href="#contact-enquiry">Send an enquiry <span aria-hidden="true">↗</span></a>
          <Link href={register}>Register interest <span aria-hidden="true">↗</span></Link>
        </div>
      </aside>
    </Section>
    <Section className="contact-statement">
      <p>Blue Heron Developments creates homes and commercial places across Sydney and regional NSW. We work across site acquisition, planning, construction and interiors. If you’re buying a home, selling a site or exploring a partnership, <a href="#contact-enquiry">get in touch</a> and we’ll connect you with the right person.</p>
    </Section>
    <Contact />
  </main>;
}
