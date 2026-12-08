"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const playbackRate = 0.92;

function subscribeToMotion(callback: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

export function HeroVideo() {
  const motionAllowed = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

  return <section className="hero-video" aria-label="Blue Heron development film">
    <video
      src={motionAllowed ? "/video/blue-heron-hero.mp4" : undefined}
      poster="/video/blue-heron-hero-poster.webp"
      autoPlay={motionAllowed}
      muted
      playsInline
      loop
      aria-hidden="true"
      onLoadedMetadata={({ currentTarget }) => {
        currentTarget.defaultPlaybackRate = playbackRate;
        currentTarget.playbackRate = playbackRate;
      }}
    />
  </section>;
}
