"use client";

import React, { useMemo } from "react";
import ProgressiveImage from "../ProgressiveImage";
import { GitHubProfile, LanguageStat, ContributionsSnapshot } from "../../types/github.types";

interface ProfilePanelProps {
  profile: GitHubProfile;
  languages: LanguageStat[];
  totalStars: number;
  contributions: ContributionsSnapshot;
}

export default function ProfilePanel({
  profile,
  languages,
  totalStars,
  contributions,
}: ProfilePanelProps): React.JSX.Element {
  const topLanguages = useMemo(() => {
    return languages.slice(0, 4);
  }, [languages]);

  return (
    <div className="github-profile-panel">
      {/* HUD corner brackets */}
      <div className="tech-corner tech-top-left" style={{ top: "6px", left: "6px" }} aria-hidden="true" />
      <div className="tech-corner tech-top-right" style={{ top: "6px", right: "6px" }} aria-hidden="true" />
      <div className="tech-corner tech-bottom-left" style={{ bottom: "6px", left: "6px" }} aria-hidden="true" />
      <div className="tech-corner tech-bottom-right" style={{ bottom: "6px", right: "6px" }} aria-hidden="true" />

      <div className="github-user-info">
        <div className="github-avatar-wrapper">
          <ProgressiveImage
            src={profile.avatarUrl}
            alt={`${profile.name}'s Avatar`}
            className="github-avatar"
            width={90}
            height={90}
            sizes="90px"
            loading="lazy"
          />
        </div>
        <div className="github-profile-meta">
          <h3>{profile.name}</h3>
          <div className="github-login">@{profile.login}</div>
        </div>
        <p className="github-bio">{profile.bio}</p>
      </div>

      <div className="github-stats-grid">
        <div className="github-stat-card">
          <span className="github-stat-value">{profile.publicRepos}</span>
          <span className="github-stat-label">Repos</span>
        </div>
        <div className="github-stat-card">
          <span className="github-stat-value">{profile.followers}</span>
          <span className="github-stat-label">Followers</span>
        </div>
        <div className="github-stat-card">
          <span className="github-stat-value">{totalStars}</span>
          <span className="github-stat-label">Stars Received</span>
        </div>
        <a
          className="github-stat-card github-stat-card--link cursor-target"
          data-cursor="VISIT"
          href={contributions.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`${contributions.preciseTotal.toLocaleString("en-US")} contributions in the ${contributions.period} · profile snapshot ${contributions.asOf} · live graph on GitHub`}
          aria-label={`${contributions.displayTotal} contributions in the ${contributions.period}, snapshot ${contributions.asOf}. Open live contribution graph on GitHub.`}
        >
          <span className="github-stat-value">{contributions.displayTotal}</span>
          <span className="github-stat-label">Contributions</span>
        </a>
      </div>

      <div className="github-languages-wrapper">
        <span className="github-languages-title">Code Distribution</span>
        
        {/* Progress Bar Segmented Map */}
        <div className="github-languages-bar">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="github-lang-segment"
              style={{
                width: `${lang.percentage}%`,
                backgroundColor: lang.color,
              }}
              title={`${lang.name}: ${lang.percentage}%`}
            />
          ))}
        </div>

        {/* Chips List */}
        <div className="github-languages-list">
          {topLanguages.map((lang) => (
            <div key={lang.name} className="github-lang-chip">
              <span
                className="github-lang-dot"
                style={{
                  backgroundColor: lang.color,
                }}
              />
              <span>{lang.name}</span>
              <span className="github-lang-percentage">{lang.percentage}%</span>
            </div>
          ))}
        </div>

        <span className="github-source-note">PROFILE + REPOS LIVE · CONTRIBUTIONS {contributions.asOf.toUpperCase()} SNAPSHOT</span>
      </div>
    </div>
  );
}
