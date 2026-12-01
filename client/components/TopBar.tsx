"use client";

import React from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import ViewModeToggle, { ViewMode } from "./ViewModeToggle";

interface TopBarProps {
  ready: boolean;
  isMobile: boolean;
  viewMode: ViewMode;
  onModeSwitch: (mode: ViewMode) => void;
  onPrefetch2D: () => void;
}

export default function TopBar({
  ready,
  isMobile,
  viewMode,
  onModeSwitch,
  onPrefetch2D,
}: TopBarProps): React.JSX.Element {
  return (
    <motion.header
      className="topBar topBar--minimal"
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
    >
      <div className="topbar-controls">
        {/* 3D access is disabled on small screens — mode is locked to 2D there */}
        {!isMobile && (
          <ViewModeToggle mode={viewMode} onSwitch={onModeSwitch} onPrefetch2D={onPrefetch2D} />
        )}
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
