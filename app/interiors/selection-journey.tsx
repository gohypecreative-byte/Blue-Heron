"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const steps = [
  ["Choose a scheme", "Start from Harbour, Sandstone or Tableland."],
  ["Selections meeting", "Walk through samples with our team, in person or online."],
  ["Personalise", "Upgrade benchtops, tapware, flooring or lighting."],
  ["Sign off", "One clear schedule, locked in before construction."],
];

export function SelectionJourney() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLLIElement>(".selection-journey-step", list.current);
      rows.forEach((row, index) => {
        const nextRow = rows[index + 1];
        const trace = row.querySelector(".selection-journey-trace");

        ScrollTrigger.create({
          trigger: row,
          start: "top 68%",
          end: "max",
          onEnter: () => row.classList.add("is-reached"),
          onLeaveBack: () => row.classList.remove("is-reached"),
          onRefresh: (trigger) => row.classList.toggle("is-reached", trigger.scroll() >= trigger.start),
        });

        if (nextRow && trace) {
          gsap.fromTo(trace, { scaleY: 0 }, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              endTrigger: nextRow,
              start: "top 68%",
              end: "top 68%",
              scrub: true,
            },
          });
        }
      });

      return () => rows.forEach((row) => row.classList.remove("is-reached"));
    });

    return () => motion.revert();
  }, { scope: list });

  return <ol className="selection-journey" ref={list} role="list">
    {steps.map(([title, copy], index) => (
      <li className="selection-journey-step" key={title}>
        {index < steps.length - 1 && (
          <span className="selection-journey-pipe" aria-hidden="true">
            <span className="selection-journey-trace" />
          </span>
        )}
        <span className="selection-journey-point" aria-hidden="true" />
        <h3>{title}</h3>
        <p>{copy}</p>
      </li>
    ))}
  </ol>;
}
