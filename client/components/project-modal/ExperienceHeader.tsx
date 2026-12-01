"use client";

import React from "react";

interface ExperienceHeaderProps {
  title: string;
  company: string;
  description?: string;
  linkGithub?: string;
  linkDemo?: string;
  demoLabel?: string;
}

export default function ExperienceHeader({
  title,
  company,
  description,
  linkGithub,
  linkDemo,
  demoLabel,
}: ExperienceHeaderProps): React.JSX.Element {
  return (
    <header className="pm-header">
      <div className="pm-header-copy">
        <h1 className="pm-title">{title}</h1>
        <p className="pm-company">{company}</p>
        {description && <p className="pm-tagline">{description}</p>}
      </div>

      <div className="pm-header-actions">
        {linkGithub && (
          <a
            href={linkGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-action-btn"
          >
            Relevant code <span aria-hidden="true">↗</span>
          </a>
        )}
        {linkDemo && (
          <a
            href={linkDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-action-btn pm-action-btn--primary"
          >
            {demoLabel ?? "View site"} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </header>
  );
}
