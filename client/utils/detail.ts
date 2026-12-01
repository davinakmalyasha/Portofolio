import {
  Experience,
  Project,
  RoadmapEntry,
} from "../types/portfolio.types";

export interface StackLayer {
  id: string;
  label: string;
  description: string;
  items: string[];
}

interface StackRule {
  id: string;
  label: string;
  description: string;
  match: string[];
}

const STACK_RULES: StackRule[] = [
  {
    id: "ai",
    label: "AI & Agents",
    description: "Agent runtime, tools, MCP and policy.",
    match: [
      "langchain",
      "langgraph",
      "pydantic ai",
      "crewai",
      "mcp",
      "google adk",
      "deepseek",
      "deep agents",
      "antigravity",
      "jules",
      "rig 0.46",
      "openai",
      "anthropic",
      "gpt",
      "llama",
      "bert",
      "agentic",
      "rag",
      "onnx",
      "moonshine",
    ],
  },
  {
    id: "data",
    label: "Data",
    description: "Persistence, caching and shared contracts.",
    match: [
      "postgresql",
      "postgres",
      "mysql",
      "redis",
      "sqlite",
      "sqlcipher",
      "supabase",
      "prisma",
      "zod",
      "pgx",
      "json",
    ],
  },
  {
    id: "services",
    label: "Services",
    description: "Application logic, APIs and background work.",
    match: [
      "golang",
      "go",
      "go 1.",
      "chi",
      "rust",
      "python",
      "fastapi",
      "axum",
      "express",
      "websocket",
      "jwt",
      "livekit",
      "tauri",
      "camunda",
      "formsflow",
      "bpmn",
      "keycloak",
      "form.io",
      "telegram",
      "rest api",
      "tokio",
      "sse",
    ],
  },
  {
    id: "client",
    label: "Client",
    description: "What people see and interact with.",
    match: [
      "next.js",
      "nextjs",
      "react",
      "typescript",
      "tailwind",
      "vite",
      "pwa",
      "three.js",
      "framer motion",
      "lenis",
      "tanstack",
      "json-ld",
      "seo",
      "rune",
    ],
  },
  {
    id: "delivery",
    label: "Delivery",
    description: "Build, deploy and external integrations.",
    match: [
      "docker",
      "vercel",
      "railway",
      "cloudinary",
      "web push",
      "midtrans",
      "stripe",
      "clamav",
      "oauth",
      "apache-2.0",
      "whatsapp",
      "nsis",
      "minisign",
      "github actions",
      "sparc",
    ],
  },
];

const LAYER_ORDER = ["client", "services", "data", "ai", "delivery", "other"];

function matchesRule(value: string, rule: StackRule): boolean {
  return rule.match.some((token) => {
    if (value === token) return true;
    // Short tokens such as "go" must not match unrelated words like "Google".
    return token.length > 3 && value.includes(token);
  });
}

/**
 * Groups a declared tech stack into readable architecture layers. This is a
 * UI aid, not a claim about the project internals: unknown tools fall into an
 * explicit "Tooling" layer instead of being hidden.
 */
export function groupTechStack(techStack: string[]): StackLayer[] {
  const buckets = new Map<string, string[]>();

  for (const tech of techStack) {
    const normalized = tech.toLowerCase();
    const rule = STACK_RULES.find((candidate) => matchesRule(normalized, candidate));
    const id = rule?.id ?? "other";
    const bucket = buckets.get(id) ?? [];
    bucket.push(tech);
    buckets.set(id, bucket);
  }

  const layers: StackLayer[] = [];

  for (const id of LAYER_ORDER) {
    const items = buckets.get(id);
    if (!items || items.length === 0) continue;

    const rule = STACK_RULES.find((candidate) => candidate.id === id);
    layers.push({
      id,
      label: rule?.label ?? "Tooling",
      description: rule?.description ?? "Supporting tools and project metadata.",
      items,
    });
  }

  return layers;
}

function isExperience(item: Project | Experience): item is Experience {
  return "company" in item;
}

/**
 * Builds a presentable timeline before the project-specific content pass is
 * authored. Existing challenge/solution pairs become undated build-log
 * milestones; when real roadmap entries are added they take priority.
 */
export function getRoadmapEntries(item: Project | Experience): RoadmapEntry[] {
  if (item.roadmap && item.roadmap.length > 0) return item.roadmap;

  const challenges = item.challenges ?? [];
  const solutions = item.solutions ?? [];
  const date = item.year ?? "—";
  const projectStatus = isExperience(item) ? undefined : item.status;
  const experienceDate = isExperience(item) ? item.date : undefined;
  const current =
    projectStatus === "Development" ||
    (experienceDate ?? "").toLowerCase().includes("now");

  if (challenges.length === 0) {
    return [
      {
        date,
        phase: "Build log",
        title: "Project build",
        summary: item.overview ?? item.description,
        status: "done",
      },
    ];
  }

  return challenges.map((challenge, index) => ({
    date,
    phase: "Build log",
    title: `Milestone ${String(index + 1).padStart(2, "0")}`,
    summary: challenge,
    actions: solutions[index] ? [solutions[index]] : undefined,
    status: current && index === challenges.length - 1 ? "current" : "done",
  }));
}

export function getCaseStudyTagline(item: Project | Experience): string {
  return item.tagline ?? item.description;
}
