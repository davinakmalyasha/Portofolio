"use client";

import React from "react";
import ProgressiveImage from "../ProgressiveImage";
import { motion } from "framer-motion";

const MINDSETS = [
  { title: "SOFTWARE", subtitle: "ENGINEERING" },
  { title: "MULTI-AGENT", subtitle: "SYSTEMS" },
  { title: "FULL-STACK", subtitle: "DEVELOPMENT" },
];

const ACTIVITY_LOGS = [
  { index: "A1", name: "STARK" },
  { index: "A2", name: "4C" },
  { index: "A3", name: "HR AGENTS" },
  { index: "A4", name: "+1 IN PROGRESS" },
];

export default function About2D(): React.JSX.Element {
  return (
    <section id="about" className="p2d-section p2d-about">
      <div className="p2d-head">
        <span className="p2d-head-index">(01)</span>
        <h2 className="p2d-head-title">About</h2>
        <span className="p2d-head-meta">SYSTEM.IDENTITY</span>
        <span className="p2d-head-rule" />
      </div>

      <div className="p2d-about-layout">
        <motion.div
          className="p2d-about-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="p2d-photo-frame">
            <ProgressiveImage
              src="/imgOrIcon/d.avif"
              alt="Davin Akmal Yasha"
              className="p2d-photo"
              width={422}
              height={750}
              sizes="(max-width: 768px) 90vw, 420px"
              quality={85}
              loading="lazy"
            />
            <span className="p2d-photo-caption">FIG.01 — PORTRAIT</span>
          </div>

          <div className="p2d-ledger">
            <div className="p2d-ledger-row">
              <span className="p2d-ledger-k">UNIVERSITY</span>
              <span className="p2d-ledger-dots" />
              <span className="p2d-ledger-v">
                <ProgressiveImage
                  src="/imgOrIcon/logoTelkom.jpg"
                  alt="Telkom University"
                  className="p2d-university-logo"
                  width={72}
                  height={54}
                  quality={80}
                  loading="lazy"
                />
                Telkom University
              </span>
            </div>
            <div className="p2d-ledger-row">
              <span className="p2d-ledger-k">GPA</span>
              <span className="p2d-ledger-dots" />
              <span className="p2d-ledger-v">3.60 / 4.00</span>
            </div>
          </div>

          <div className="p2d-mindset-row">
            {MINDSETS.map((m) => (
              <div key={m.title} className="p2d-mindset-card">
                <span className="p2d-mindset-title">{m.title}</span>
                <span className="p2d-mindset-subtitle">{m.subtitle}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="p2d-about-right"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="p2d-about-heading">
            Software Engineer <em>building</em> autonomous agents &amp; multi-agent systems
          </h3>

          <div className="p2d-about-tags">
            <span>SOFTWARE ENGINEERING</span>
            <span>/</span>
            <span>MULTI-AGENT SYSTEMS</span>
            <span>/</span>
            <span>FULL-STACK DEVELOPMENT</span>
          </div>

          <div className="p2d-about-text">
            <p>
              I&apos;m <strong>Davin Akmal Yasha</strong>, a software engineer who builds agentic
              software — autonomous agents and multi-agent systems that automate real operational
              work, not chat demos.
            </p>
            <p>
              I engineer the parts that make agentic software dependable: sandboxed tool execution,
              provider-agnostic runtimes, stateful LangGraph workflows, MCP integrations, policy
              boundaries, and human approval gates around consequential decisions. Across Rust,
              Python, and TypeScript, I ship the full product — from the agent core to the control
              plane people actually use.
            </p>
          </div>

          <div className="p2d-focus-section">
            <span className="p2d-focus-label">ACTIVITY LOG</span>
            <div className="p2d-log-list">
              {ACTIVITY_LOGS.map((log) => (
                <div key={log.index} className="p2d-log-row">
                  <span className="p2d-log-index">{log.index}</span>
                  <span className="p2d-log-name">{log.name}</span>
                  <span className="p2d-log-bar" />
                  <span className="p2d-log-status">LOGGED</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
