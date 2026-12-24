"use client";

import { useEffect, useRef, useState } from "react";
import { development } from "../content";
import { Section } from "../site";

const stepImages = [
  { src: "/images/why-heron-1.webp", alt: "Site selection and architectural context" },
  { src: "/images/anavrin.webp", alt: "Planning, feasibility and approvals" },
  { src: "/images/why-heron-2.webp", alt: "Architecture, engineering and interiors" },
  { src: "/images/cadmore.webp", alt: "Construction managed against program and quality" },
  { src: "/images/windradyne.webp", alt: "Handover, warranty and aftercare" },
];

export function HowWeDevelop() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const elements = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section tone="muted" className="develop-section">
      <div className="develop-grid">
        <div className="develop-left">
          <div className="develop-head">
            <h2>How we develop</h2>
            <p className="lead">From finding the right site to supporting owners after handover.</p>
          </div>
          <ol className="develop-steps">
            {development.map(([title, copy], index) => (
              <li
                key={title}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-index={index}
                data-active={index === active}
                className="develop-step"
                onClick={() => setActive(index)}
              >
                <span className="develop-step-num">{String(index + 1).padStart(2, "0")}</span>
                <div className="develop-step-body">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="develop-right">
          <div className="develop-media">
            {stepImages.map((img, index) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                data-active={index === active}
                className="develop-img"
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
