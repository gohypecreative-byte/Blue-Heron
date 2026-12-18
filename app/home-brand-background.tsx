"use client";

import { useEffect, useState } from "react";

export function HomeBrandBackground() {
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateMotion() {
      setShouldPlay(!motion.matches);
    }

    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  return (
    <div className="home-brand-media" aria-hidden="true">
      <video
        className="home-brand-background"
        src={shouldPlay ? "/video/HSGA-hero.mp4" : undefined}
        poster="/video/HSGA-hero-poster.webp"
        autoPlay={shouldPlay}
        muted
        loop
        playsInline
      />
    </div>
  );
}
