import React from "react";
import { RoadmapEntry } from "../../types/portfolio.types";

interface RoadmapTimelineProps {
  entries: RoadmapEntry[];
  ariaLabel: string;
}

export default function RoadmapTimeline({
  entries,
  ariaLabel,
}: RoadmapTimelineProps): React.JSX.Element {
  if (entries.length === 0) {
    return (
      <div className="pd-empty">
        <span className="pd-empty-title">Roadmap pending</span>
        <p>Dated milestones will be added with the project content pass.</p>
      </div>
    );
  }

  return (
    <div className="pd-roadmap">
      <div className="pd-roadmap-meta">
        <span>{String(entries.length).padStart(2, "0")} milestones</span>
        <span className="pd-roadmap-hint">Scroll to explore ↓</span>
      </div>

      <div className="pd-roadmap-scroll" tabIndex={0} role="region" aria-label={ariaLabel}>
        <ol className="pd-roadmap-list">
          {entries.map((entry, index) => (
            <li key={`${entry.date}-${entry.title}-${index}`} className="pd-roadmap-item">
              <div className="pd-roadmap-rail" aria-hidden="true">
                <span className="pd-roadmap-date">{entry.date}</span>
                <span className={`pd-roadmap-dot ${entry.status === "current" ? "is-current" : ""}`} />
                {index < entries.length - 1 && <span className="pd-roadmap-line" />}
              </div>

              <article className="pd-roadmap-card">
                <div className="pd-roadmap-top">
                  {entry.phase && <span className="pd-roadmap-phase">{entry.phase}</span>}
                  {entry.status === "current" && (
                    <span className="pd-roadmap-current">In progress</span>
                  )}
                </div>

                <h4 className="pd-roadmap-title">{entry.title}</h4>
                {entry.summary && <p className="pd-roadmap-summary">{entry.summary}</p>}

                {entry.actions && entry.actions.length > 0 && (
                  <ul className="pd-roadmap-actions">
                    {entry.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                )}

                {entry.decision && (
                  <div className="pd-roadmap-decision">
                    <span>Decision</span>
                    <p>{entry.decision}</p>
                  </div>
                )}

                {entry.evidence && entry.evidence.length > 0 && (
                  <div className="pd-roadmap-evidence">
                    {entry.evidence.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
