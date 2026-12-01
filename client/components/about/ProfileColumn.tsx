"use client";

import React from "react";
import ProgressiveImage from "../ProgressiveImage";

interface ProfileColumnProps {
  isNearActive: boolean;
}

export default function ProfileColumn({ isNearActive }: ProfileColumnProps): React.JSX.Element {
  return (
    <div className="profile-column">
      {/* Portrait Image Container */}
      <div className="profile-photo-container">
        <div className="hud-corner hud-top-left" />
        <ProgressiveImage
          src="/imgOrIcon/d.avif"
          alt="Davin Akmal Yasha"
          className="profile-photo"
          fill
          sizes="240px"
          quality={85}
          priority
          style={{ opacity: isNearActive ? 1 : 0.05 }}
        />
      </div>

      {/* University & GPA Row */}
      <div className="profile-details-grid">
        <div className="detail-box">
          <span className="detail-label">UNIVERSITY</span>
          <span className="detail-value">
            <ProgressiveImage
              src="/imgOrIcon/logoTelkom.jpg"
              alt="Telkom University"
              className="university-logo"
              width={48}
              height={36}
              quality={80}
              loading="lazy"
            />
            <span className="university-name">Telkom University</span>
          </span>
        </div>
        <div className="detail-box">
          <span className="detail-label">GPA</span>
          <span className="detail-value">
            3.60 <span className="gpa-scale">/ 4.00</span>
          </span>
        </div>
      </div>

      {/* Mini Mindset Cards */}
      <div className="profile-mindset-row">
        <div className="mindset-card">
          <span className="mindset-title">SOFTWARE</span>
          <span className="mindset-subtitle">ENGINEERING</span>
        </div>
        <div className="mindset-card">
          <span className="mindset-title">MULTI-AGENT</span>
          <span className="mindset-subtitle">SYSTEMS</span>
        </div>
        <div className="mindset-card">
          <span className="mindset-title">FULL-STACK</span>
          <span className="mindset-subtitle">DEVELOPMENT</span>
        </div>
      </div>
    </div>
  );
}
