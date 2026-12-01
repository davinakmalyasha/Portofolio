"use client";

import React from "react";

const WORK_EXPERIENCES = [
  {
    role: "IT Development Intern",
    company: "PT Len Industri (Persero) | Bandung, Indonesia",
    period: "FEB 2026 - AUG 2026",
    desc: "Six months across Camunda BPMN, Formsflow.ai, Antigravity/Jules and a LangGraph SDLC prototype; delivered one Camunda proof, one documented low-code failure and a six-role agent prototype that informed Stark."
  },
  {
    role: "Freelance Agentic Software Engineer",
    company: "Centrum Badminton (via DFD Agency) | Cirebon, Indonesia",
    period: "AUG 2026 - PRESENT",
    desc: "First DFD client: Next.js PWA + Go/AgentsProxy project tenant (PostgreSQL, Redis, Google ADK) for bookings, payments, kantin, reports and a role-aware assistant."
  }
];

export default function WorkTab(): React.JSX.Element {
  return (
    <div className="work-tab-content">
      <h3 className="tab-title">Professional Work Experience</h3>
      <div className="work-timeline-list">
        {WORK_EXPERIENCES.map((exp, idx) => (
          <div key={idx} className="work-timeline-item">
            <div className="work-item-header">
              <h4 className="work-item-role">{exp.role}</h4>
              <span className="work-item-period">{exp.period}</span>
            </div>
            <span className="work-item-company">{exp.company}</span>
            <p className="work-item-desc">{exp.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
