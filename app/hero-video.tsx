"use client";

import { useEffect, useRef } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const playbackRate = 0.92;
const poster = "/video/blue-heron-hero-poster.webp";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = video.current;
    if (!player) return;

    const motion = window.matchMedia(motionQuery);
    let visible = false;
    const updatePlayback = () => {
      if (!visible || !motion.matches || document.hidden || document.readyState !== "complete") {
        player.pause();
        return;
      }

      if (!player.hasAttribute("src")) {
        player.src = window.matchMedia("(max-width: 700px)").matches
          ? "/video/blue-heron-hero-mobile.mp4"
          : "/video/blue-heron-hero.mp4";
      }
      if (player.paused) void player.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(player);
    window.addEventListener("load", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
      player.pause();
    };
  }, []);

  return <section className="hero-video" aria-label="Blue Heron development film">
    <link rel="preload" as="image" href={poster} fetchPriority="high" />
    <video
      ref={video}
      poster={poster}
      preload="none"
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
