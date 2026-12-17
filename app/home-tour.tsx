"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Photo, Section } from "./site";
import { register } from "./content";

export function HomeTour() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [secondImage, setSecondImage] = useState(false);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setSecondImage(false);
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      setSecondImage(progress >= 0.35);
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
    <div ref={sectionRef} className="home-tour-track">
      <Section tone="blue" className="home-tour">
        <div className="split">
          <div className="home-tour-media" data-step={secondImage ? "2" : "1"}>
            <Photo
              name="living"
              alt="Illustrative living room with timber finishes and glass doors opening onto a garden"
              className="home-tour-photo home-tour-photo-primary"
            />
            <Photo
              name="anavrin-gallery-kitchen"
              alt="Contemporary kitchen and dining interior with natural timber and stone finishes"
              className="home-tour-photo home-tour-photo-secondary"
            />
          </div>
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
    </div>
  );
}
