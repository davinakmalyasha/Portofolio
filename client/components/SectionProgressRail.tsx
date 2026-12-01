"use client";

import React from "react";
import { SECTION_IDS } from "../hooks/useLenisScroll";
import { ViewMode } from "./ViewModeToggle";

interface SectionProgressRailProps {
  activeSlide: number;
  viewMode: ViewMode;
  onNavClick: (slideIndex: number) => void;
}

const SECTION_LABELS = [
  "Home",
  "About",
  "Works",
  "Experience",
  "GitHub",
  "Certificates",
  "Contact",
];

export default function SectionProgressRail({
  activeSlide,
  viewMode,
  onNavClick,
}: SectionProgressRailProps): React.JSX.Element {
  return (
    <nav
      className={`section-rail ${viewMode === "2d" ? "section-rail--2d" : ""}`}
      aria-label="Section navigation"
    >
      {SECTION_IDS.map((id, index) => {
        const isActive = index === activeSlide;
        const isPast = index < activeSlide;
        const label = SECTION_LABELS[index] ?? id;

        return (
          <button
            key={id}
            type="button"
            className={`section-rail-item cursor-target ${isActive ? "is-active" : ""} ${
              isPast ? "is-past" : ""
            }`}
            data-cursor="GO"
            aria-label={`Go to ${label}`}
            aria-current={isActive ? "location" : undefined}
            onClick={() => onNavClick(index)}
          >
            <span className="section-rail-label" aria-hidden="true">
              {label}
            </span>
            <span className="section-rail-line" aria-hidden="true">
              <span className="section-rail-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
