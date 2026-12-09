import { Button, Photo, Section } from "./site";

const interiors = [
  {
    title: "Kitchens",
    image: "anavrin-gallery-kitchen",
    alt: "Stone kitchen island with timber cabinetry and garden views",
    description: "Explore benchtops, cabinetry and layouts that make everyday cooking and entertaining easier.",
  },
  {
    title: "Bathrooms",
    image: "service-interiors",
    alt: "Stone bathroom vanity, oak cabinetry and brushed metal tapware",
    description: "Choose tiles, vanities and tapware together for a cohesive finish.",
  },
  {
    title: "Joinery",
    image: "living",
    alt: "Built-in timber shelving and storage in a sunlit living room",
    description: "Plan built-in storage and shelving around how you use each room.",
  },
  {
    title: "Lighting",
    image: "banner-home-interiors",
    alt: "A dining table lit by a pendant, wall sconces and natural daylight",
    description: "Combine task lighting with softer ambient fixtures for different times of day.",
  },
];

export function HomeInteriors() {
  return <Section className="home-interiors">
    <header className="home-interiors-heading">
      <h2>Interiors</h2>
    </header>
    <div className="home-interiors-panels">
      {interiors.map(({ title, image, alt, description }) => (
        <article className="home-interiors-panel" key={title}>
          <Photo name={image} alt={alt} sizes="(max-width: 820px) 90vw, 55vw" />
          <div className="home-interiors-copy">
            <p className="home-interiors-tagline">Finished with the same<br />care as the structure</p>
            <h3>{title}</h3>
            <p>{description}</p>
            <Button href="/interiors">Explore interiors</Button>
          </div>
        </article>
      ))}
    </div>
  </Section>;
}
