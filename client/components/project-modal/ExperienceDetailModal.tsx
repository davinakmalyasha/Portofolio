"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Experience } from "../../types/portfolio.types";
import { getRoadmapEntries } from "../../utils/detail";
import ExperienceHeader from "./ExperienceHeader";
import DetailTabs, { DetailTabItem } from "./DetailTabs";
import ExperienceDetailContent, { ExperienceTab } from "./ExperienceDetailContent";

interface ExperienceDetailModalProps {
  experience: Experience;
  onClose: () => void;
}

export default function ExperienceDetailModal({
  experience,
  onClose,
}: ExperienceDetailModalProps): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<ExperienceTab>("overview");
  const panelRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const idPrefix = `experience-detail-${experience.id}`;

  const outcomeCount =
    (experience.outcomes?.length || experience.solutions?.length || 0) +
    (experience.optimizationTables?.length ?? 0);

  const tabs: DetailTabItem[] = [
    { id: "overview", label: "Overview" },
    { id: "workstreams", label: "Workstreams", count: experience.challenges?.length ?? 0 },
    {
      id: "architecture",
      label: "Architecture",
      count: experience.architecture?.components?.length ?? experience.techStack.length,
    },
    { id: "timeline", label: "Timeline", count: getRoadmapEntries(experience).length },
    { id: "outcomes", label: "Outcomes", count: outcomeCount },
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalRef.current?.focus();
    return () => {
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [activeTab]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <motion.div
      className="pm-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={handleBackdropClick}
    >
      <motion.div
        ref={modalRef}
        className="pm-modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={`${experience.title} experience detail`}
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.99 }}
        transition={{ duration: 0.32, ease: [0.25, 1, 0.5, 1] }}
      >
        <button type="button" onClick={onClose} className="pm-close-btn" aria-label="Close experience detail">
          ✕
        </button>

        <ExperienceHeader
          title={experience.title}
          company={experience.company}
          description={experience.tagline ?? experience.description}
          linkGithub={experience.linkGithub}
          linkDemo={experience.linkDemo}
          demoLabel={experience.demoLabel}
        />

        <DetailTabs
          tabs={tabs}
          active={activeTab}
          onChange={(id) => setActiveTab(id as ExperienceTab)}
          idPrefix={idPrefix}
          ariaLabel={`${experience.title} experience sections`}
        />

        <div
          ref={panelRef}
          id={`${idPrefix}-panel-${activeTab}`}
          className="pm-panel"
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${activeTab}`}
          tabIndex={0}
          data-lenis-prevent
        >
          <ExperienceDetailContent experience={experience} tab={activeTab} />
        </div>
      </motion.div>
    </motion.div>
  );
}
