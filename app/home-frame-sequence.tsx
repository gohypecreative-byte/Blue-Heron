"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const lastFrame = 239;
// The sketch fades out across frames 0235–0238, but the baked-in tagline stays.
const sketchFadeStart = 234;
const sketchFadeEnd = 237;
export const frameSequenceEnd = 0.78;
const frameUrl = (frame: number) => `/home-sequence/frame_${String(frame + 1).padStart(4, "0")}.webp`;

function fadeTagline(context: CanvasRenderingContext2D, image: HTMLImageElement, frame: number) {
  if (frame <= sketchFadeStart) return;

  const opacity = Math.min(1, (frame - sketchFadeStart) / (sketchFadeEnd - sketchFadeStart));
  const left = 560;
  const width = 800;
  const top = 778;
  const bottom = 846;
  context.save();
  // Blend the clear rows above and below the tagline to match the background gradient.
  context.drawImage(image, left, top, width, 1, left, top, width, bottom - top);
  for (let row = top; row < bottom; row++) {
    context.globalAlpha = (row - top) / (bottom - top);
    context.drawImage(image, left, bottom, width, 1, left, row, width, 1);
  }
  context.globalAlpha = 1 - opacity;
  context.drawImage(image, left, top, width, bottom - top, left, top, width, bottom - top);
  context.restore();
}

export function HomeFrameSequence({ children }: { children: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const element = track.current;
    const context = canvas.current?.getContext("2d");
    if (!element || !context) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const loaded = new Map<number, HTMLImageElement>();
      const pending = new Set<number>();
      const failed = new Set<number>();
      const playhead = { frame: 0 };
      let target = 0;
      let displayed = -1;
      let direction = 1;
      let disposed = false;

      function paint() {
        let nearest = displayed;
        let distance = displayed < 0 ? 41 : Math.abs(target - displayed);
        for (const frame of loaded.keys()) {
          const difference = Math.abs(frame - target);
          if (difference < distance) {
            nearest = frame;
            distance = difference;
            if (difference === 0) break;
          }
        }
        const image = loaded.get(nearest);
        if (!context || !image || nearest === displayed) return;
        context.drawImage(image, 0, 0, 1920, 1080);
        fadeTagline(context, image, nearest);
        displayed = nearest;
      }

      function prefetch() {
        if (disposed) return;
        const candidates = [target, lastFrame];
        for (let offset = 1; offset <= 32; offset++) {
          candidates.push(target + offset * direction);
          if (offset <= 8) candidates.push(target - offset * direction);
        }
        for (const frame of candidates) {
          if (pending.size >= 8) break;
          if (frame < 0 || frame > lastFrame || loaded.has(frame) || pending.has(frame) || failed.has(frame)) continue;
          pending.add(frame);
          const image = new Image();
          image.src = frameUrl(frame);
          void image.decode().then(() => {
            if (!disposed && (frame === lastFrame || Math.abs(frame - target) <= 40)) loaded.set(frame, image);
            if (!disposed) paint();
          }, () => failed.add(frame)).finally(() => {
            pending.delete(frame);
            prefetch();
          });
        }
      }

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: element, start: "top top", end: "bottom bottom", scrub: true },
      });
      timeline.to(playhead, {
        frame: lastFrame,
        duration: frameSequenceEnd,
        ease: "none",
        onUpdate: () => {
          const next = Math.round(playhead.frame);
          if (next === target) return;
          direction = next > target ? 1 : -1;
          target = next;
          for (const frame of loaded.keys()) {
            if (frame !== lastFrame && Math.abs(frame - target) > 40) loaded.delete(frame);
          }
          paint();
          prefetch();
        },
      }).to({}, { duration: 1 - frameSequenceEnd });
      prefetch();

      return () => {
        disposed = true;
        timeline.scrollTrigger?.kill();
        timeline.kill();
        loaded.clear();
        context.clearRect(0, 0, 1920, 1080);
      };
    });

    return () => media.revert();
  }, { scope: track });

  return <section ref={track} className="home-frame-sequence" aria-label="From concept to completed homes">
    <div className="home-frame-sequence-screen" style={{ backgroundImage: `url(${frameUrl(0)})` }}>
      <canvas ref={canvas} width={1920} height={1080} aria-hidden="true" />
      {children}
    </div>
  </section>;
}
