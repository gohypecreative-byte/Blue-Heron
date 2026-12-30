"use client";

import { useState } from "react";
import { Button, Section } from "../site";

const roleExamples = [
  {
    title: "Site Supervisor",
    category: "Construction",
    experience: "3–5 years’ experience",
    description: "Oversee daily construction activities, coordinate site teams and ensure projects are delivered safely and to a high standard.",
    responsibilities: ["Manage daily site operations", "Coordinate contractors and site teams", "Monitor quality, safety and schedules"],
    requirements: ["Relevant construction experience", "Strong leadership skills", "Knowledge of site safety procedures"],
  },
  {
    title: "Project Manager",
    category: "Management",
    experience: "Project delivery experience",
    description: "Guide residential projects from planning to handover, coordinating the people, schedules and decisions that keep delivery on track.",
    responsibilities: ["Manage budgets, schedules and milestones", "Coordinate consultants and contractors", "Track project risks and resolve delivery issues"],
    requirements: ["Experience delivering construction projects", "Budget and programme management skills", "Clear stakeholder communication"],
  },
];

export function CareerVacancies() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const role = roleExamples[selectedIndex];

  return (
    <Section id="career-vacancies" className="career-openings">
      <header className="career-openings-heading">
        <h2>Current vacancies</h2>
        <p>Find your next opportunity and build your career with us.</p>
      </header>
      <div className="career-openings-browser">
        <div className="career-openings-list" role="group" aria-labelledby="career-role-list-title">
          <div className="career-openings-list-heading">
            <h3 id="career-role-list-title">Example positions</h3>
            <span>{String(roleExamples.length).padStart(2, "0")}</span>
          </div>
          {roleExamples.map((example, index) => (
            <button key={example.title} type="button" aria-pressed={selectedIndex === index} aria-controls="career-role-detail" onClick={() => setSelectedIndex(index)}>
              <span className="career-role-category">{example.category}<span aria-hidden="true">↗</span></span>
              <strong>{example.title}</strong>
              <span className="career-role-summary">Full-time · On-site</span>
            </button>
          ))}
        </div>
        <article className="career-openings-detail" id="career-role-detail" aria-labelledby="career-role-title">
          <div aria-live="polite">
            <h3 id="career-role-title">{role.title}</h3>
            <ul className="career-role-meta">
              <li>On-site</li><li>Full-time</li><li>{role.experience}</li>
            </ul>
            <h4>About the role</h4>
            <p>{role.description}</p>
            <div className="career-role-criteria">
              <div>
                <h4>Key responsibilities</h4>
                <ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h4>Requirements</h4>
                <ul>{role.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </div>
          <Button href="#expression-of-interest" style="career-role-apply">Express interest in this role</Button>
        </article>
      </div>
      <div className="career-openings-footer">
        <div>
          <h3>Can’t find a suitable position?</h3>
          <p>Submit your interest for future opportunities.</p>
        </div>
        <Button href="#expression-of-interest" style="outline">Register your interest</Button>
      </div>
    </Section>
  );
}
