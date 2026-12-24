"use client";

import { useEffect, useRef, useState } from "react";
import { serviceAnchor, services, servicesIntroduction } from "../content";
import { Button, PageHeading, Section } from "../site";

const ZIGZAG_PATH =
  "M 500 20 C 500 120, 740 130, 740 240 C 740 360, 260 390, 260 520 C 260 650, 740 680, 740 810 C 740 940, 260 970, 260 1100 C 260 1230, 740 1260, 740 1390 C 740 1520, 260 1550, 260 1680";

const serviceLinks = [
  "/projects",
  "/projects",
  "/sell-your-site",
  "/contact",
  "/contact",
  "/interiors",
];

const serviceImages = [
  "/images/anavrin.webp",
  "/images/banner-commercial.webp",
  "/images/why-heron-1.webp",
  "/images/cadmore.webp",
  "/images/windradyne.webp",
  "/images/why-heron-2.webp",
];

export function ServicesSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(2600);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.75;
      const total = el.offsetHeight - vh * 0.2;
      const raw = (start - rect.top) / Math.max(1, total);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Section tone="muted" className="services-steps-section">
      <div className="services-steps-intro">
        <PageHeading title="Services" subtitle="From site to settlement, under one roof" />
        <p className="lead">{servicesIntroduction}</p>
      </div>
      <div ref={containerRef} className="services-zigzag">
        <svg
          className="services-zigzag-svg"
          viewBox="0 0 1000 1750"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={ZIGZAG_PATH} className="services-zigzag-track" />
          <path
            ref={pathRef}
            d={ZIGZAG_PATH}
            className="services-zigzag-fill"
            style={{
              strokeDasharray: pathLength,
              strokeDashoffset: pathLength * (1 - progress),
            }}
          />
        </svg>

        <div className="services-zigzag-items">
          {services.map(([title, copy, ...list], index) => {
            const threshold = (index + 0.35) / services.length;
            const isActive = progress >= threshold * 0.85;
            const side = index % 2 === 0 ? "right" : "left";

            return (
              <article
                key={title}
                id={serviceAnchor(title)}
                data-side={side}
                data-active={isActive}
                className="zigzag-step"
              >
                <div className="zigzag-step-media">
                  <img src={serviceImages[index]} alt={title} className="zigzag-step-img" />
                </div>
                <div className="zigzag-step-body">
                  <span className="zigzag-step-num">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <ul>
                    {list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="zigzag-step-actions">
                    <Button href={serviceLinks[index]} ariaLabel={`Explore ${title.toLowerCase()}`}>Explore</Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
