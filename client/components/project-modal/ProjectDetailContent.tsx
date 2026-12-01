"use client";

import React from "react";
import { Project } from "../../types/portfolio.types";
import { getRoadmapEntries, groupTechStack } from "../../utils/detail";
import DetailSection from "./DetailSection";
import OptimizationTable from "./OptimizationTable";
import ProjectCarousel from "./ProjectCarousel";
import RoadmapTimeline from "./RoadmapTimeline";
import StackMap from "./StackMap";

export type ProjectTab = "overview" | "architecture" | "roadmap" | "outcomes";

interface ProjectDetailContentProps {
  project: Project;
  tab: ProjectTab;
}

function ProjectOverview({ project }: { project: Project }): React.JSX.Element {
  const stackLayers = groupTechStack(project.techStack);
  const roadmap = getRoadmapEntries(project);
  const context = project.context && project.context.length > 0
    ? project.context
    : [project.overview ?? project.description];

  return (
    <div className="pd-layout pd-layout--overview">
      <div className="pd-main">
        <DetailSection
          index="01"
          title="Context"
          description="What the product is, who it serves and why it exists."
        >
          <div className="pd-prose">
            {context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="pd-proof-grid">
              {project.highlights.map((highlight) => (
                <div key={highlight.label} className="pd-proof">
                  <span className="pd-proof-value">{highlight.value}</span>
                  <span className="pd-proof-label">{highlight.label}</span>
                  {highlight.note && <span className="pd-proof-note">{highlight.note}</span>}
                </div>
              ))}
            </div>
          )}
        </DetailSection>

        {((project.scope && project.scope.length > 0) ||
          (project.constraints && project.constraints.length > 0)) && (
          <DetailSection
            index="02"
            title="Scope & constraints"
            description="What was inside the brief — and what shaped the build."
          >
            <div className="pd-two-col">
              {project.scope && project.scope.length > 0 && (
                <div className="pd-card">
                  <span className="pd-card-label">My scope</span>
                  <ul className="pd-list">
                    {project.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.constraints && project.constraints.length > 0 && (
                <div className="pd-card">
                  <span className="pd-card-label">Constraints</span>
                  <ul className="pd-list">
                    {project.constraints.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </DetailSection>
        )}

        {project.images.length > 0 && (
          <DetailSection
            index="03"
            title={project.galleryTitle ?? "Product views"}
            description={project.galleryDescription ?? "Selected screens from the shipped product."}
            className="pd-gallery-section"
          >
            <div className="pd-gallery">
              <ProjectCarousel
                images={project.images}
                title={project.title}
                captions={project.imageCaptions}
              />
            </div>
          </DetailSection>
        )}
      </div>

      <aside className="pd-side" aria-label="Project facts">
        <div className="pd-card pd-facts">
          <span className="pd-card-label">At a glance</span>
          <dl className="pd-fact-list">
            {project.role && (
              <div className="pd-fact">
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {(project.timeline || project.year) && (
              <div className="pd-fact">
                <dt>Timeline</dt>
                <dd>{project.timeline ?? project.year}</dd>
              </div>
            )}
            {project.status && (
              <div className="pd-fact">
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
            )}
            {project.category && (
              <div className="pd-fact">
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="pd-card">
          <span className="pd-card-label">Case study</span>
          <div className="pd-stat-grid">
            <div className="pd-stat">
              <span className="pd-stat-value">{String(project.challenges?.length ?? 0).padStart(2, "0")}</span>
              <span className="pd-stat-label">Hard problems</span>
            </div>
            <div className="pd-stat">
              <span className="pd-stat-value">{String(stackLayers.reduce((total, layer) => total + layer.items.length, 0)).padStart(2, "0")}</span>
              <span className="pd-stat-label">Technologies</span>
            </div>
            <div className="pd-stat">
              <span className="pd-stat-value">{String(roadmap.length).padStart(2, "0")}</span>
              <span className="pd-stat-label">Milestones</span>
            </div>
          </div>
        </div>

        <div className="pd-card">
          <span className="pd-card-label">Core stack</span>
          <div className="pd-chip-wrap">
            {project.techStack.map((tech) => (
              <span key={tech} className="pd-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.linkGithub || project.linkDemo) && (
          <div className="pd-card">
            <span className="pd-card-label">Links</span>
            <div className="pd-link-list">
              {project.linkGithub && (
                <a href={project.linkGithub} target="_blank" rel="noopener noreferrer">
                  GitHub repository ↗
                </a>
              )}
              {project.linkDemo && (
                <a href={project.linkDemo} target="_blank" rel="noopener noreferrer">
                  {project.demoLabel ?? "Live application"} ↗
                </a>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function ProjectArchitecture({ project }: { project: Project }): React.JSX.Element {
  const layers = groupTechStack(project.techStack);
  const challenges = project.challenges ?? [];
  const solutions = project.solutions ?? [];
  const components = project.architecture?.components ?? [];
  const flow = project.architecture?.flow ?? [];
  const boundaries = project.architecture?.boundaries ?? [];
  const recovery = project.architecture?.recovery ?? [];
  const decisions = project.decisions ?? [];

  let step = 0;
  const nextIndex = (): string => String(++step).padStart(2, "0");
  const indexes = {
    layers: nextIndex(),
    components: components.length > 0 ? nextIndex() : null,
    flow: flow.length > 0 ? nextIndex() : null,
    boundaries: boundaries.length > 0 ? nextIndex() : null,
    recovery: recovery.length > 0 ? nextIndex() : null,
    decisions: decisions.length > 0 ? nextIndex() : null,
    challenges: challenges.length > 0 ? nextIndex() : null,
  };

  return (
    <div className="pd-stack">
      <DetailSection
        index={indexes.layers}
        title="Technology layers"
        description="The declared stack, grouped by the role each layer plays."
      >
        <StackMap
          layers={layers}
          diagram={project.architecture?.diagram}
          summary={project.architecture?.summary}
        />
      </DetailSection>

      {components.length > 0 && (
        <DetailSection
          index={indexes.components ?? undefined}
          title="Runtime components"
          description="The pieces that own each boundary, and the code that implements them."
        >
          <div className="pd-component-list">
            {components.map((component) => (
              <div key={component.name} className="pd-component-row">
                <span className="pd-component-name">{component.name}</span>
                <span className="pd-component-tech">{component.tech}</span>
                <p className="pd-component-role">{component.role}</p>
              </div>
            ))}
          </div>
        </DetailSection>
      )}

      {flow.length > 0 && (
        <DetailSection
          index={indexes.flow ?? undefined}
          title="Request flow"
          description="How one request moves through the system."
        >
          <ol className="pd-flow">
            {flow.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </DetailSection>
      )}

      {boundaries.length > 0 && (
        <DetailSection
          index={indexes.boundaries ?? undefined}
          title="System boundaries"
          description="What each layer is not allowed to do."
        >
          <ul className="pd-list pd-list--spacious">
            {boundaries.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {recovery.length > 0 && (
        <DetailSection
          index={indexes.recovery ?? undefined}
          title="Failure & recovery"
          description="What happens when a request, process, provider or update fails."
        >
          <ul className="pd-list pd-list--spacious">
            {recovery.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {decisions.length > 0 && (
        <DetailSection
          index={indexes.decisions ?? undefined}
          title="Engineering decisions"
          description="The trade-offs behind the implementation."
        >
          <div className="pd-decision-list">
            {decisions.map((decision) => (
              <article key={decision.title} className="pd-decision">
                <h4>{decision.title}</h4>
                {decision.context && <p className="pd-decision-context">{decision.context}</p>}
                {decision.options && decision.options.length > 0 && (
                  <div className="pd-decision-options">
                    <span>Options considered</span>
                    <ul>
                      {decision.options.map((option) => (
                        <li key={option}>{option}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="pd-decision-choice">
                  <span>Chosen</span>
                  <p>{decision.chosen}</p>
                </div>
                {decision.why && (
                  <div className="pd-decision-note">
                    <span>Why</span>
                    <p>{decision.why}</p>
                  </div>
                )}
                {decision.tradeoff && (
                  <div className="pd-decision-note">
                    <span>Trade-off</span>
                    <p>{decision.tradeoff}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </DetailSection>
      )}

      {challenges.length > 0 && (
        <DetailSection
          index={indexes.challenges ?? undefined}
          title="Hard problems"
          description="The constraints that shaped the architecture."
        >
          <div className="pd-problem-list">
            {challenges.map((challenge, index) => (
              <article key={challenge} className="pd-problem">
                <div className="pd-problem-head">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h4>{challenge}</h4>
                </div>
                {solutions[index] && (
                  <div className="pd-solution">
                    <span>Response</span>
                    <p>{solutions[index]}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </DetailSection>
      )}
    </div>
  );
}

function ProjectRoadmap({ project }: { project: Project }): React.JSX.Element {
  const entries = getRoadmapEntries(project);

  return (
    <DetailSection
      index="01"
      title="Build roadmap"
      description="The sequence behind the product — milestones, decisions and evidence."
    >
      <RoadmapTimeline entries={entries} ariaLabel={`${project.title} build roadmap`} />
    </DetailSection>
  );
}

function ProjectOutcomes({ project }: { project: Project }): React.JSX.Element {
  const outcomes = project.outcomes ?? [];
  const solutions = project.solutions ?? [];
  const metrics = project.optimizationTables ?? [];
  const hasMetrics = metrics.length > 0;
  const hasOutcomes = outcomes.length > 0 || solutions.length > 0;

  let step = 0;
  const nextIndex = (): string => String(++step).padStart(2, "0");
  const indexes = {
    metrics: hasMetrics ? nextIndex() : null,
    outcomes: hasOutcomes ? nextIndex() : null,
    learnings: project.learnings?.length ? nextIndex() : null,
    next: project.nextSteps?.length ? nextIndex() : null,
    evidence: project.evidence?.length ? nextIndex() : null,
  };

  return (
    <div className="pd-outcomes">
      {hasMetrics && (
        <DetailSection
          index={indexes.metrics ?? undefined}
          title={project.optimizationTitle ?? "Proof of optimization"}
          description={
            project.optimizationDescription ??
            "Measured results on the same tests, dataset and machine."
          }
        >
          <div className="pd-metric-stack">
            {metrics.map((table) => (
              <OptimizationTable key={table.title} table={table} />
            ))}
          </div>
        </DetailSection>
      )}

      {outcomes.length > 0 ? (
        <DetailSection
          index={indexes.outcomes ?? undefined}
          title="Outcomes"
          description="What changed as a result of the work."
        >
          <div className="pd-outcome-grid">
            {outcomes.map((outcome) => (
              <article key={outcome.title} className="pd-outcome">
                <h4>{outcome.title}</h4>
                {outcome.detail && <p>{outcome.detail}</p>}
              </article>
            ))}
          </div>
        </DetailSection>
      ) : solutions.length > 0 ? (
        <DetailSection
          index={indexes.outcomes ?? undefined}
          title="What shipped"
          description="The concrete pieces delivered by the project."
        >
          <div className="pd-outcome-grid">
            {solutions.map((solution) => (
              <article key={solution} className="pd-outcome pd-outcome--solution">
                <span className="pd-outcome-check" aria-hidden="true">
                  ✓
                </span>
                <p>{solution}</p>
              </article>
            ))}
          </div>
        </DetailSection>
      ) : !hasMetrics ? (
        <div className="pd-empty">
          <span className="pd-empty-title">Outcomes pending</span>
          <p>Results and evidence will be added with the project content pass.</p>
        </div>
      ) : null}

      {project.learnings && project.learnings.length > 0 && (
        <DetailSection
          index={indexes.learnings ?? undefined}
          title="What I would do differently"
          description="The reflection layer: decisions, misses and the next iteration."
        >
          <ul className="pd-list pd-list--spacious">
            {project.learnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {project.nextSteps && project.nextSteps.length > 0 && (
        <DetailSection
          index={indexes.next ?? undefined}
          title="Next"
          description="What the project is moving toward."
        >
          <ul className="pd-list">
            {project.nextSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {project.evidence && project.evidence.length > 0 && (
        <DetailSection
          index={indexes.evidence ?? undefined}
          title="Evidence"
          description="Source material you can inspect directly."
        >
          <div className="pd-evidence-list">
            {project.evidence.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </DetailSection>
      )}

      {(project.linkGithub || project.linkDemo) && (
        <aside className="pd-cta" aria-label="Explore this project">
          <div className="pd-cta-copy">
            <span className="pd-card-label">Explore further</span>
            <p>Read the source, release feed and commit history behind this case study.</p>
          </div>
          <div className="pd-cta-actions">
            {project.linkGithub && (
              <a href={project.linkGithub} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.linkDemo && (
              <a href={project.linkDemo} target="_blank" rel="noopener noreferrer">
                {project.demoLabel ?? "Live app"} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}

export default function ProjectDetailContent({
  project,
  tab,
}: ProjectDetailContentProps): React.JSX.Element {
  if (tab === "architecture") return <ProjectArchitecture project={project} />;
  if (tab === "roadmap") return <ProjectRoadmap project={project} />;
  if (tab === "outcomes") return <ProjectOutcomes project={project} />;
  return <ProjectOverview project={project} />;
}
