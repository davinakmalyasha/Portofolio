"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Project } from "../../types/portfolio.types";
import { getRoadmapEntries } from "../../utils/detail";
import ProjectHeader from "./ProjectHeader";
import DetailTabs, { DetailTabItem } from "./DetailTabs";
import ProjectDetailContent, { ProjectTab } from "./ProjectDetailContent";

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<ProjectTab>("overview");
  const panelRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const idPrefix = `project-detail-${project.id}`;

  const tabs: DetailTabItem[] = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture", count: project.techStack.length },
    { id: "roadmap", label: "Roadmap", count: getRoadmapEntries(project).length },
    {
      id: "outcomes",
      label: "Outcomes",
      count:
        (project.outcomes?.length || project.solutions?.length || 0) +
        (project.optimizationTables?.length ?? 0),
    },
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
        aria-label={`${project.title} case study`}
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.99 }}
        transition={{ duration: 0.32, ease: [0.25, 1, 0.5, 1] }}
      >
        <button type="button" onClick={onClose} className="pm-close-btn" aria-label="Close case study">
          ✕
        </button>

        <ProjectHeader
          title={project.title}
          description={project.tagline ?? project.description}
          linkGithub={project.linkGithub}
          linkDemo={project.linkDemo}
          demoLabel={project.demoLabel}
          status={project.status}
        />

        <DetailTabs
          tabs={tabs}
          active={activeTab}
          onChange={(id) => setActiveTab(id as ProjectTab)}
          idPrefix={idPrefix}
          ariaLabel={`${project.title} case study sections`}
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
          <ProjectDetailContent project={project} tab={activeTab} />
        </div>
      </motion.div>
    </motion.div>
  );
}
