"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { register } from "./content";
import { Arrow, Section } from "./site";

const faqs = [
  {
    question: "Where does Blue Heron build?",
    answer: "We develop homes and commercial spaces across Sydney and regional NSW.",
    href: "/projects",
    label: "Explore our projects",
  },
  {
    question: "How do I request a property tour?",
    answer: "Use the tour request form and choose a live online walkthrough or a private in-person visit.",
    href: register,
    label: "Request a tour",
  },
  {
    question: "How can I register interest in a project?",
    answer: "Find a project you’re interested in and use its registration link to share your details with our team.",
    href: "/projects",
    label: "Find a project",
  },
  {
    question: "Can I choose my home’s interior finishes?",
    answer: "You can explore our curated interior schemes or work with our team on selections for kitchens, bathrooms, joinery and lighting.",
    href: "/interiors",
    label: "Explore interiors",
  },
  {
    question: "Do you work with landowners?",
    answer: "Yes. We work with landowners on site acquisitions and development partnerships.",
    href: "/sell-your-site",
    label: "Talk to us about your site",
  },
  {
    question: "What types of projects do you develop?",
    answer: "Our residential work includes terraces, townhouses and new homes. We also develop workplaces and mixed-use buildings.",
    href: "/services",
    label: "Explore our services",
  },
  {
    question: "How do I see which projects are coming up?",
    answer: "Open the Projects page and select Upcoming to see what’s planned. You can also filter for Current or Completed projects.",
    href: "/projects?status=upcoming",
    label: "View upcoming projects",
  },
  {
    question: "Where can I find guides for homebuyers?",
    answer: "The Journal has articles on buying off the plan, what to look for in a walkthrough and other property topics.",
    href: "/blog",
    label: "Read the journal",
  },
  {
    question: "How can I send Blue Heron a general enquiry?",
    answer: "Visit the Contact page and use the enquiry form to get in touch with our team.",
    href: "/contact",
    label: "Contact us",
  },
];

export function HomeFaq() {
  const list = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = list.current?.querySelectorAll("details");
    if (!cards) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      cards.forEach((card, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.from(card, {
          x: () => direction * Math.min(window.innerWidth * 0.35, 480),
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: card, start: "top 95%", once: true },
        });
      });
    });

    return () => motion.revert();
  }, { scope: list });

  return <Section id="faq" className="home-faq">
    <h2>Frequently Asked Questions</h2>
    <div ref={list} className="home-faq-list">
      {faqs.map(({ question, answer, href, label }) => (
        <details key={question} name="home-faq" onToggle={() => ScrollTrigger.refresh(true)}>
          <summary>{question}</summary>
          <div className="home-faq-answer">
            <p>{answer}</p>
            <Arrow href={href}>{label}</Arrow>
          </div>
        </details>
      ))}
    </div>
  </Section>;
}
