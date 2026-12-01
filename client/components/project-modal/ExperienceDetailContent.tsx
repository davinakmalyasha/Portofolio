"use client";

import React from "react";
import { Experience } from "../../types/portfolio.types";
import { getRoadmapEntries, groupTechStack } from "../../utils/detail";
import DetailSection from "./DetailSection";
import OptimizationTable from "./OptimizationTable";
import ProjectCarousel from "./ProjectCarousel";
import RoadmapTimeline from "./RoadmapTimeline";
import StackMap from "./StackMap";

export type ExperienceTab =
  | "overview"
  | "workstreams"
  | "architecture"
  | "timeline"
  | "outcomes";

interface ExperienceDetailContentProps {
  experience: Experience;
  tab: ExperienceTab;
}

function ExperienceOverview({ experience }: { experience: Experience }): React.JSX.Element {
  const context = experience.context && experience.context.length > 0
    ? experience.context
    : [experience.overview ?? experience.description];
  const hasScope =
    (experience.scope && experience.scope.length > 0) ||
    (experience.constraints && experience.constraints.length > 0);
  const galleryIndex = hasScope ? "03" : "02";

  return (
    <div className="pd-layout pd-layout--overview">
      <div className="pd-main">
        <DetailSection
          index="01"
          title="Role context"
          description="The team, the mandate and the environment."
        >
          <div className="pd-prose">
            {context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {experience.highlights && experience.highlights.length > 0 && (
            <div className="pd-proof-grid">
              {experience.highlights.map((highlight) => (
                <div key={highlight.label} className="pd-proof">
                  <span className="pd-proof-value">{highlight.value}</span>
                  <span className="pd-proof-label">{highlight.label}</span>
                  {highlight.note && <span className="pd-proof-note">{highlight.note}</span>}
                </div>
              ))}
            </div>
          )}
        </DetailSection>

        {hasScope && (
          <DetailSection
            index="02"
            title="Scope & constraints"
            description="What I owned and the conditions around the work."
          >
            <div className="pd-two-col">
              {experience.scope && experience.scope.length > 0 && (
                <div className="pd-card">
                  <span className="pd-card-label">My scope</span>
                  <ul className="pd-list">
                    {experience.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {experience.constraints && experience.constraints.length > 0 && (
                <div className="pd-card">
                  <span className="pd-card-label">Constraints</span>
                  <ul className="pd-list">
                    {experience.constraints.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </DetailSection>
        )}

        {experience.images.length > 0 && (
          <DetailSection
            index={galleryIndex}
            title={experience.galleryTitle ?? "Documentation"}
            description={experience.galleryDescription ?? "Selected material from the role."}
            className="pd-gallery-section"
          >
            <div className="pd-gallery">
              <ProjectCarousel
                images={experience.images}
                title={experience.title}
                captions={experience.imageCaptions}
              />
            </div>
          </DetailSection>
        )}
      </div>

      <aside className="pd-side" aria-label="Experience facts">
        <div className="pd-card pd-facts">
          <span className="pd-card-label">At a glance</span>
          <dl className="pd-fact-list">
            <div className="pd-fact">
              <dt>Company</dt>
              <dd>{experience.company}</dd>
            </div>
            {experience.role && (
              <div className="pd-fact">
                <dt>Role</dt>
                <dd>{experience.role}</dd>
              </div>
            )}
            {experience.date && (
              <div className="pd-fact">
                <dt>Period</dt>
                <dd>{experience.date}</dd>
              </div>
            )}
            {experience.category && (
              <div className="pd-fact">
                <dt>Type</dt>
                <dd>{experience.category}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="pd-card">
          <span className="pd-card-label">Case study</span>
          <div className="pd-stat-grid">
            <div className="pd-stat">
              <span className="pd-stat-value">{String(experience.challenges?.length ?? 0).padStart(2, "0")}</span>
              <span className="pd-stat-label">Workstreams</span>
            </div>
            <div className="pd-stat">
              <span className="pd-stat-value">{String(getRoadmapEntries(experience).length).padStart(2, "0")}</span>
              <span className="pd-stat-label">Milestones</span>
            </div>
            <div className="pd-stat">
              <span className="pd-stat-value">{String(experience.techStack.length).padStart(2, "0")}</span>
              <span className="pd-stat-label">Tools</span>
            </div>
          </div>
        </div>

        <div className="pd-card">
          <span className="pd-card-label">Core toolset</span>
          <div className="pd-chip-wrap">
            {experience.techStack.map((tech) => (
              <span key={tech} className="pd-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(experience.linkGithub || experience.linkDemo) && (
          <div className="pd-card">
            <span className="pd-card-label">Links</span>
            <div className="pd-link-list">
              {experience.linkGithub && (
                <a href={experience.linkGithub} target="_blank" rel="noopener noreferrer">
                  Relevant code ↗
                </a>
              )}
              {experience.linkDemo && (
                <a href={experience.linkDemo} target="_blank" rel="noopener noreferrer">
                  {experience.demoLabel ?? "Project site"} ↗
                </a>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function ExperienceWorkstreams({ experience }: { experience: Experience }): React.JSX.Element {
  const challenges = experience.challenges ?? [];
  const solutions = experience.solutions ?? [];

  if (challenges.length === 0) {
    return (
      <div className="pd-empty">
        <span className="pd-empty-title">Workstreams pending</span>
        <p>Responsibilities and contributions will be added with the content pass.</p>
      </div>
    );
  }

  return (
    <DetailSection
      index="01"
      title="Workstreams"
      description="The problems I worked on, and what I changed."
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
                <span>What I did</span>
                <p>{solutions[index]}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </DetailSection>
  );
}

function ExperienceArchitecture({ experience }: { experience: Experience }): React.JSX.Element {
  const layers = groupTechStack(experience.techStack);
  const components = experience.architecture?.components ?? [];
  const flow = experience.architecture?.flow ?? [];
  const boundaries = experience.architecture?.boundaries ?? [];
  const recovery = experience.architecture?.recovery ?? [];
  const decisions = experience.decisions ?? [];

  let step = 0;
  const nextIndex = (): string => String(++step).padStart(2, "0");
  const indexes = {
    layers: nextIndex(),
    components: components.length > 0 ? nextIndex() : null,
    flow: flow.length > 0 ? nextIndex() : null,
    boundaries: boundaries.length > 0 ? nextIndex() : null,
    recovery: recovery.length > 0 ? nextIndex() : null,
    decisions: decisions.length > 0 ? nextIndex() : null,
  };

  return (
    <div className="pd-stack">
      <DetailSection
        index={indexes.layers}
        title="Technology layers"
        description="The delivered stack, grouped by the role each layer played."
      >
        <StackMap
          layers={layers}
          diagram={experience.architecture?.diagram}
          summary={experience.architecture?.summary}
        />
      </DetailSection>

      {components.length > 0 && (
        <DetailSection
          index={indexes.components ?? undefined}
          title="Runtime components"
          description="The pieces that owned each boundary, and what implemented them."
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
          description="How one human-started SDLC run moved through the graph."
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
          description="What the prototype did not do."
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
          description="What happened when a role, call or handoff failed."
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
          description="The trade-offs behind four different approaches."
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
    </div>
  );
}

function ExperienceTimeline({ experience }: { experience: Experience }): React.JSX.Element {
  const entries = getRoadmapEntries(experience);

  return (
    <DetailSection
      index="01"
      title="Role timeline"
      description="A build log of the workstreams, from onboarding to the current release."
    >
      <RoadmapTimeline entries={entries} ariaLabel={`${experience.title} role timeline`} />
    </DetailSection>
  );
}

function ExperienceOutcomes({ experience }: { experience: Experience }): React.JSX.Element {
  const outcomes = experience.outcomes ?? [];
  const solutions = experience.solutions ?? [];
  const metrics = experience.optimizationTables ?? [];
  const hasMetrics = metrics.length > 0;
  const hasOutcomes = outcomes.length > 0 || solutions.length > 0;

  let step = 0;
  const nextIndex = (): string => String(++step).padStart(2, "0");
  const indexes = {
    metrics: hasMetrics ? nextIndex() : null,
    outcomes: hasOutcomes ? nextIndex() : null,
    learnings: experience.learnings?.length ? nextIndex() : null,
    next: experience.nextSteps?.length ? nextIndex() : null,
    evidence: experience.evidence?.length ? nextIndex() : null,
  };

  return (
    <div className="pd-outcomes">
      {hasMetrics && (
        <DetailSection
          index={indexes.metrics ?? undefined}
          title={experience.optimizationTitle ?? "Proof of work"}
          description={
            experience.optimizationDescription ??
            "What the record supports — and what it does not."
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
          description="What changed, what worked and what was learned."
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
          description="The concrete pieces delivered during the role."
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
          <p>Results and evidence will be added with the content pass.</p>
        </div>
      ) : null}

      {experience.learnings && experience.learnings.length > 0 && (
        <DetailSection
          index={indexes.learnings ?? undefined}
          title="What I took from it"
          description="Skills, patterns and lessons that carried forward."
        >
          <ul className="pd-list pd-list--spacious">
            {experience.learnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {experience.nextSteps && experience.nextSteps.length > 0 && (
        <DetailSection
          index={indexes.next ?? undefined}
          title="Carried forward"
          description="Where the work went after the internship."
        >
          <ul className="pd-list">
            {experience.nextSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailSection>
      )}

      {experience.evidence && experience.evidence.length > 0 && (
        <DetailSection
          index={indexes.evidence ?? undefined}
          title="Evidence"
          description="Source material you can inspect directly."
        >
          <div className="pd-evidence-list">
            {experience.evidence.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </DetailSection>
      )}
    </div>
  );
}

export default function ExperienceDetailContent({
  experience,
  tab,
}: ExperienceDetailContentProps): React.JSX.Element {
  if (tab === "workstreams") return <ExperienceWorkstreams experience={experience} />;
  if (tab === "architecture") return <ExperienceArchitecture experience={experience} />;
  if (tab === "timeline") return <ExperienceTimeline experience={experience} />;
  if (tab === "outcomes") return <ExperienceOutcomes experience={experience} />;
  return <ExperienceOverview experience={experience} />;
}
