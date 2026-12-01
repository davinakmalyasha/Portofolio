"use client";

import React from "react";

export default function AboutTab(): React.JSX.Element {
  return (
    <div className="about-tab-content">
      <span className="section-kicker">01 / Profile</span>

      <div className="about-header-group">
        <h2 className="about-title">Software Engineer</h2>
        <h4 className="about-subtitle-text">Building autonomous agents &amp; multi-agent systems</h4>
      </div>

      <div className="about-tags-row">
        <span>SOFTWARE ENGINEERING</span>
        <span className="separator">/</span>
        <span>MULTI-AGENT SYSTEMS</span>
        <span className="separator">/</span>
        <span>FULL-STACK DEVELOPMENT</span>
      </div>

      <div className="about-meta-row">
        <div className="meta-item">
          <span className="meta-label">Location</span>
          <span className="meta-value">Bandung, ID</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Status</span>
          <span className="meta-value">Open to work</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Focus</span>
          <span className="meta-value">Multi-agent systems</span>
        </div>
      </div>

      <div className="about-description">
        <p>
          I&apos;m <strong>Davin Akmal Yasha</strong>, a software engineer who builds agentic
          software — autonomous agents and multi-agent systems that automate real operational work,
          not chat demos.
        </p>
        <p>
          I engineer the parts that make agentic software dependable: sandboxed tool execution,
          provider-agnostic runtimes, stateful LangGraph workflows, MCP integrations, policy
          boundaries, and human approval gates around consequential decisions. Across Rust, Python,
          and TypeScript, I ship the full product — from the agent core to the control plane people
          actually use.
        </p>
      </div>

      <div className="about-focus-section">
        <span className="focus-label">ACTIVITY LOGS</span>
        <div className="focus-cards-grid activity-logs-grid">
          <div className="focus-card">
            <span className="focus-card-title">STARK</span>
            <span className="focus-card-meta">Multi-agent desktop · 2026</span>
          </div>
          <div className="focus-card">
            <span className="focus-card-title">4C</span>
            <span className="focus-card-meta">Construction suite · 2026</span>
          </div>
          <div className="focus-card">
            <span className="focus-card-title">HR AGENTS</span>
            <span className="focus-card-meta">Autonomous HR team · 2026</span>
          </div>
          <div className="focus-card more-card">
            <span className="focus-card-title">+7</span>
            <span className="focus-card-meta">More selected work</span>
          </div>
        </div>
      </div>
    </div>
  );
}
