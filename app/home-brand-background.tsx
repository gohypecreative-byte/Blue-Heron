"use client";

import { useEffect, useRef, useState } from "react";

const vimeoOrigin = "https://player.vimeo.com";
const vimeoParameters = "autopause=0&autoplay=1&background=1&loop=1&muted=1";

export function HomeBrandBackground() {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [videoId, setVideoId] = useState<string | null>(null);
  const [usingVimeo, setUsingVimeo] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 700px)");
    function updateMotion() {
      setUsingVimeo(false);
      if (motion.matches) {
        video.current?.pause();
        video.current?.removeAttribute("src");
        video.current?.load();
        setVideoId(null);
      } else {
        setVideoId(compact.matches ? "1145256182" : "1145251536");
      }
    }

    updateMotion();
    motion.addEventListener("change", updateMotion);
    compact.addEventListener("change", updateMotion);
    return () => {
      motion.removeEventListener("change", updateMotion);
      compact.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!videoId) return;

    function send(method: string) {
      frame.current?.contentWindow?.postMessage({ method }, vimeoOrigin);
    }

    const checkPlayback = window.setInterval(() => send("getPaused"), 400);
    const fallback = window.setTimeout(() => {
      const player = video.current;
      if (!player) return;

      setVideoId(null);
      player.src = "/video/blue-heron-ribbon-loop.mp4";
      void player.play().catch(() => {});
    }, 6500);

    function receive(event: MessageEvent) {
      if (event.origin !== vimeoOrigin || event.source !== frame.current?.contentWindow) return;

      let message = event.data;
      if (typeof message === "string") {
        try {
          message = JSON.parse(message);
        } catch {
          return;
        }
      }
      if (message?.method !== "getPaused" || message.value !== false) return;

      window.clearInterval(checkPlayback);
      window.clearTimeout(fallback);
      window.removeEventListener("message", receive);
      setUsingVimeo(true);
    }

    window.addEventListener("message", receive);
    return () => {
      window.clearInterval(checkPlayback);
      window.clearTimeout(fallback);
      window.removeEventListener("message", receive);
    };
  }, [videoId]);

  return <div className="home-brand-media" aria-hidden="true">
    <video
      ref={video}
      className="home-brand-background"
      hidden={usingVimeo}
      poster="/video/blue-heron-ribbon-poster.webp"
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
    {videoId && (
      <div className="home-brand-vimeo" data-playing={usingVimeo || undefined} aria-hidden="true">
        <iframe
          ref={frame}
          src={`${vimeoOrigin}/video/${videoId}?${vimeoParameters}`}
          title="Abstract architectural background"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          className={videoId === "1145256182" ? "home-brand-vimeo-portrait" : undefined}
        />
      </div>
    )}
  </div>;
}
