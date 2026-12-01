"use client";

import React from "react";

interface ProjectHeaderProps {
  title: string;
  description?: string;
  linkGithub?: string;
  linkDemo?: string;
  demoLabel?: string;
  status?: "Development" | "Deployed";
}

export default function ProjectHeader({
  title,
  description,
  linkGithub,
  linkDemo,
  demoLabel,
  status,
}: ProjectHeaderProps): React.JSX.Element {
  return (
    <header className="pm-header">
      <div className="pm-header-copy">
        <h1 className="pm-title">{title}</h1>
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
            GitHub <span aria-hidden="true">↗</span>
          </a>
        )}
        {linkDemo && (
          status === "Development" ? (
            <button type="button" disabled className="pm-action-btn pm-action-btn--disabled">
              In development
            </button>
          ) : (
            <a
              href={linkDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-action-btn pm-action-btn--primary"
            >
              {demoLabel ?? "Live app"} <span aria-hidden="true">↗</span>
            </a>
          )
        )}
      </div>
    </header>
  );
}
