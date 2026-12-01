import React from "react";

export interface DetailHighlight {
  label: string;
  value: string;
  note?: string;
}

export interface DetailOutcome {
  title: string;
  detail?: string;
}

export interface DetailEvidence {
  label: string;
  href: string;
}

export interface DetailDecision {
  title: string;
  context?: string;
  options?: string[];
  chosen: string;
  why?: string;
  tradeoff?: string;
}

export interface DetailComponent {
  name: string;
  role: string;
  tech: string;
}

export interface DetailTableRow {
  label: string;
  values: string[];
  emphasis?: boolean;
}

export interface DetailTable {
  title: string;
  description?: string;
  columns: string[];
  rows: DetailTableRow[];
  footnote?: string;
  emphasisLast?: boolean;
}

export interface DetailArchitecture {
  summary?: string;
  diagram?: string;
  flow?: string[];
  components?: DetailComponent[];
  boundaries?: string[];
  recovery?: string[];
}

export interface RoadmapEntry {
  date: string;
  phase?: string;
  title: string;
  summary?: string;
  actions?: string[];
  decision?: string;
  evidence?: DetailEvidence[];
  status?: "done" | "current" | "next";
}

export interface DetailFields {
  tagline?: string;
  timeline?: string;
  context?: string[];
  scope?: string[];
  constraints?: string[];
  highlights?: DetailHighlight[];
  architecture?: DetailArchitecture;
  decisions?: DetailDecision[];
  roadmap?: RoadmapEntry[];
  outcomes?: DetailOutcome[];
  optimizationTables?: DetailTable[];
  optimizationTitle?: string;
  optimizationDescription?: string;
  learnings?: string[];
  nextSteps?: string[];
  evidence?: DetailEvidence[];
}

export interface Project extends DetailFields {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  images: string[];
  imageCaptions?: string[];
  galleryTitle?: string;
  galleryDescription?: string;
  linkGithub: string;
  linkDemo: string;
  demoLabel?: string;
  category?: string;
  year?: string;
  num?: string;
  role?: string;
  overview?: string;
  challenges?: string[];
  solutions?: string[];
  status?: "Development" | "Deployed";
}

export interface Experience extends DetailFields {
  id: number;
  title: string;
  company: string;
  description: string;
  techStack: string[];
  images: string[];
  imageCaptions?: string[];
  galleryTitle?: string;
  galleryDescription?: string;
  linkGithub?: string;
  linkDemo?: string;
  demoLabel?: string;
  category?: string;
  year?: string;
  date?: string;
  num?: string;
  role?: string;
  overview?: string;
  challenges?: string[];
  solutions?: string[];
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  year: string;
  description: string;
  category?: string;
  credentialUrl?: string;
  image?: string;
  credentialId?: string;
  validUntil?: string;
  skills?: string[];
}

export interface SlideSection3DProps {
  children: React.ReactNode;
  id: string;
  index: number;
}

export interface Coordinate3D {
  x: number;
  y: number;
  z: number;
  ry: number;
}

export interface CameraTransform {
  x: number;
  y: number;
  z: number;
  ry: number;
}

export interface GlassPod3DProps {
  isActive: boolean;
  isNearActive: boolean;
  isDark: boolean;
  index: number;
  activeSlide: number;
}

