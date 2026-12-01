"use client";

import React, { useRef } from "react";

export interface DetailTabItem {
  id: string;
  label: string;
  count?: number;
}

interface DetailTabsProps {
  tabs: DetailTabItem[];
  active: string;
  onChange: (id: string) => void;
  idPrefix: string;
  ariaLabel: string;
}

export default function DetailTabs({
  tabs,
  active,
  onChange,
  idPrefix,
  ariaLabel,
}: DetailTabsProps): React.JSX.Element {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number): void => {
    const next = tabs[index];
    if (!next) return;
    onChange(next.id);
    buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusTab((index + 1) % tabs.length);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTab((index - 1 + tabs.length) % tabs.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusTab(tabs.length - 1);
    }
  };

  return (
    <div className="pm-tabs" role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, index) => {
        const selected = active === tab.id;
        return (
          <button
            key={tab.id}
            ref={(element) => {
              buttonRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={`pm-tab ${selected ? "is-active" : ""}`}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && tab.count > 0 && (
              <span className="pm-tab-count" aria-hidden="true">
                {String(tab.count).padStart(2, "0")}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
