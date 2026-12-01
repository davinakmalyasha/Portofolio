"use client";

import React, { memo } from "react";
import ProgressiveImage from "./ProgressiveImage";
import { motion } from "framer-motion";
import { Experience } from "../types/portfolio.types";
import { getThumbnailUrl } from "../utils/image";
import PlaceholderFigure from "./project-modal/PlaceholderFigure";
import { getInitials } from "../utils/initials";

interface ExperienceCardProps {
  experience: Experience;
  idx: number;
  onExploreExperience: (exp: Experience) => void;
  isNearActive: boolean;
}

const ExperienceCard = memo(function ExperienceCard({
  experience,
  idx,
  onExploreExperience,
  isNearActive,
}: ExperienceCardProps): React.JSX.Element {
  const [imgSrc, setImgSrc] = React.useState<string>(() =>
    experience.images && experience.images[0] ? getThumbnailUrl(experience.images[0]) : ""
  );
  const [imgError, setImgError] = React.useState<boolean>(false);

  React.useEffect(() => {
    setImgSrc(experience.images && experience.images[0] ? getThumbnailUrl(experience.images[0]) : "");
    setImgError(false);
  }, [experience.images]);

  const openExperience = (): void => onExploreExperience(experience);
  const isCurrent = experience.date?.toLowerCase().includes("now") ?? false;

  return (
    <motion.article
      className="experience-slide-card cursor-target"
      data-cursor="VIEW"
      role="button"
      tabIndex={0}
      aria-label={`Open experience: ${experience.title} at ${experience.company}`}
      initial={{ opacity: 0, x: 50, y: idx % 2 === 0 ? -15 : 15 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      onClick={openExperience}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openExperience();
        }
      }}
    >
      <div className="experience-card-header">
        <span className="experience-number">{experience.num || `0${idx + 1}`}</span>
        <span className="experience-year">{experience.year || "2024"}</span>
      </div>

      <div className="experience-card-visual">
        {imgSrc && !imgError ? (
          <ProgressiveImage
            src={imgSrc}
            alt={experience.title}
            className="experience-card-image"
            fill
            sizes="(max-width: 768px) 70vw, 380px"
            quality={85}
            onError={() => {
              if (experience.images && experience.images[0] && imgSrc !== experience.images[0]) {
                setImgSrc(experience.images[0]);
              } else {
                setImgError(true);
              }
            }}
            style={{ opacity: isNearActive ? 1 : 0 }}
          />
        ) : null}

        <div
          className="experience-card-placeholder"
          style={{ opacity: isNearActive && imgSrc && !imgError ? 0 : 1 }}
          aria-hidden="true"
        >
          <PlaceholderFigure label={getInitials(experience.title)} />
        </div>

        {experience.category && (
          <span className="experience-card-category">{experience.category}</span>
        )}
      </div>

      <div className="experience-card-body">
        <div className="experience-meta-line">
          <span className={`status-chip ${isCurrent ? "status-current" : ""}`}>
            {isCurrent ? "Current" : "Completed"}
          </span>
          {experience.date && <span className="experience-date">{experience.date}</span>}
        </div>

        <h3>{experience.title}</h3>
        <p className="experience-company">{experience.company}</p>
        <p className="experience-details">{experience.description}</p>

        <div className="experience-tech-badges">
          {experience.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
          {experience.techStack.length > 4 && (
            <span className="tech-badge tech-badge--more">
              +{experience.techStack.length - 4}
            </span>
          )}
        </div>
      </div>

      <footer className="experience-card-footer">
        <span className="experience-card-proof">
          {experience.challenges && experience.challenges.length > 0
            ? `${experience.challenges.length} workstreams`
            : "Experience"}
        </span>
        <span className="experience-explore-link">
          View experience <span aria-hidden="true">→</span>
        </span>
      </footer>
    </motion.article>
  );
});

export default ExperienceCard;
