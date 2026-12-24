"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

export function WhyHeron() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setStep(1);
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      setStep(progress >= 0.35 ? 2 : 1);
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
    <div ref={trackRef} className="why-heron-track">
      <section className={`section ${styles.story} why-heron-sticky`}>
        <div className="why-heron-grid">
          <div className="why-heron-media" data-step={step}>
            <img
              src="/images/why-heron-1.webp"
              alt="Contemporary concrete and timber residence at dusk"
              className="why-heron-img why-heron-img-1"
            />
            <img
              src="/images/why-heron-2.webp"
              alt="Minimalist travertine and oak interior living space"
              className="why-heron-img why-heron-img-2"
            />
          </div>
          <div className={`why-heron-copy ${styles.storyCopy}`} data-step={step}>
            <div className="why-heron-copy-panel why-heron-copy-1">
              <h2>Why a heron?</h2>
              <p className="lead">Patient by nature. Precise by design.</p>
              <p>
                A heron stands still, reads the water and moves only when the moment is right. That’s how we approach development. We take the time to find the right site and get the planning right. When we build, we build with precision.
              </p>
            </div>
            <div className="why-heron-copy-panel why-heron-copy-2">
              <h2>Built for how you live</h2>
              <p className="lead">Every detail considered from site to handover.</p>
              <p>
                From architectural proportion and natural light to joinery and finishes, we design homes and commercial spaces that age with grace and serve the people who use them every day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
