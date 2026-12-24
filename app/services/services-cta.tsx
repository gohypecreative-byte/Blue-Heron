"use client";

import { useState } from "react";
import { promise, services } from "../content";
import { Button, Section } from "../site";

export function ServicesCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section tone="blue" className="services-cta-section">
      <div className="services-cta-grid">
        <div className="services-cta-accordion">
          {services.map(([title, copy], index) => {
            const isOpen = openIndex === index;
            return (
              <div key={title} className="services-cta-item" data-open={isOpen}>
                <button
                  type="button"
                  className="services-cta-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{title}</span>
                  <span className="services-cta-plus" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && <p className="services-cta-panel">{copy}</p>}
              </div>
            );
          })}
        </div>

        <div className="services-cta-right">
          <h2>{promise}</h2>
          <p className="services-cta-sub">
            Tell us about your site or project. We’ll help define the scope and next steps.
          </p>
          <Button href="/contact" style="light">
            Discuss your project
          </Button>
        </div>
      </div>
    </Section>
  );
}
