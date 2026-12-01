"use client";

import React, { useState, memo } from "react";
import ProgressiveImage from "./ProgressiveImage";
import { motion } from "framer-motion";
import { Project } from "../types/portfolio.types";
import { getThumbnailUrl } from "../utils/image";
import PlaceholderFigure from "./project-modal/PlaceholderFigure";
import { getInitials } from "../utils/initials";

interface WorkCardProps {
  work: Project;
  idx: number;
  onExploreProject: (project: Project) => void;
  isNearActive: boolean;
}

const WorkCard = memo(function WorkCard({
  work,
  idx,
  onExploreProject,
  isNearActive,
}: WorkCardProps): React.JSX.Element {
  const [imgSrc, setImgSrc] = useState<string>(() =>
    work.images && work.images[0] ? getThumbnailUrl(work.images[0]) : ""
  );
  const [imgError, setImgError] = useState(false);

  React.useEffect(() => {
    setImgSrc(work.images && work.images[0] ? getThumbnailUrl(work.images[0]) : "");
    setImgError(false);
  }, [work.images]);

  const openProject = (): void => onExploreProject(work);

  return (
    <motion.article
      className="work-slide-card cursor-target"
      data-cursor="OPEN"
      role="button"
      tabIndex={0}
      aria-label={`Open case study: ${work.title}`}
      initial={{ opacity: 0, x: 50, y: idx % 2 === 0 ? -15 : 15 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      onClick={openProject}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProject();
        }
      }}
    >
      <div className="work-card-header">
        <span className="work-number">{work.num || `0${idx + 1}`}</span>
        <div className="work-card-header-meta">
          {work.status && (
            <span className={`work-status-badge status-${work.status.toLowerCase()}`}>
              {work.status}
            </span>
          )}
          <span className="work-year">{work.year || "2024"}</span>
        </div>
      </div>

      <div className="work-card-visual">
        {imgSrc && !imgError ? (
          <ProgressiveImage
            src={imgSrc}
            alt={work.title}
            className="work-card-image"
            fill
            sizes="(max-width: 768px) 70vw, 380px"
            quality={85}
            revealDelay={idx * 90}
            onError={() => {
              if (work.images && work.images[0] && imgSrc !== work.images[0]) {
                setImgSrc(work.images[0]);
              } else {
                setImgError(true);
              }
            }}
            style={{ opacity: isNearActive ? 1 : 0 }}
          />
        ) : null}

        <div
          className="work-card-placeholder"
          style={{ opacity: isNearActive && imgSrc && !imgError ? 0 : 1 }}
          aria-hidden="true"
        >
          <PlaceholderFigure label={getInitials(work.title)} />
        </div>

        {work.category && <span className="work-card-category">{work.category}</span>}
      </div>

      <div className="work-card-body">
        <h3>{work.title}</h3>
        {work.role && <p className="work-role">{work.role}</p>}
        <p className="work-details">{work.description}</p>

        <div className="work-tech-badges">
          {work.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
          {work.techStack.length > 4 && (
            <span className="tech-badge tech-badge--more">
              +{work.techStack.length - 4}
            </span>
          )}
        </div>
      </div>

      <footer className="work-card-footer">
        <span className="work-card-proof">
          {work.challenges && work.challenges.length > 0
            ? `${work.challenges.length} problems solved`
            : "Case study"}
        </span>
        <span className="work-explore-link">
          Read case study <span aria-hidden="true">→</span>
        </span>
      </footer>
    </motion.article>
  );
});

export default WorkCard;
