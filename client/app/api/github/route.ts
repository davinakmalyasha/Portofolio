import { NextResponse } from "next/server";
import { GitHubProfile, GitHubRepo, LanguageStat, GitHubStatsResponse } from "../../../types/github.types";

// Configuration
const GITHUB_USERNAME = "davinakmalyasha";
const CACHE_DURATION = 3600 * 1000; // 1 hour in milliseconds

// Language to brand color mapping
const LANGUAGE_COLORS: { [key: string]: string } = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#563d7c",
  HTML: "#e34c26",
  PHP: "#4f5d95",
  Python: "#3572A5",
  SCSS: "#c6538c",
  Vue: "#41b883",
  Go: "#00add8",
  Ruby: "#701516",
  "C++": "#f34b7d",
  "C#": "#178600",
  Java: "#b07219",
  Shell: "#89e051",
  Rust: "#dea584",
};

const DEFAULT_COLOR = "#858585";

// Curated card order: mirrors the portfolio case studies and the profile's
// pinned list, instead of raw push-date order (which surfaces mirrors like
// Stark_Rune_Releases and undescribed repos first).
const CURATED_ORDER = [
  "Stark_PersonalAgents",
  "HRAgents",
  "4Ceria-4C-",
  "AllStuff",
  "MindEase",
  "VinCommerce",
];

// Contributions are NOT available over the public REST API (they need
// GraphQL + auth), so this stays an explicitly labeled snapshot taken from
// the github.com profile page, never presented as live telemetry.
const CONTRIBUTIONS_SNAPSHOT = {
  displayTotal: "3200+",
  preciseTotal: 3243,
  period: "last year",
  asOf: "Nov 2026",
  profileUrl: "https://github.com/davinakmalyasha",
};

// Static/offline fallback in case of rate limit or network error.
// Snapshot of live API values, Nov 2026. Served only when GitHub is
// unreachable; the UI labels the snapshot explicitly.
const OFFLINE_FALLBACK: GitHubStatsResponse = {
  profile: {
    login: "davinakmalyasha",
    name: "Davin Akmal Yasha",
    avatarUrl: "https://avatars.githubusercontent.com/u/145950808?v=4",
    bio: "Passionate about Agentic Software Development | Automation",
    publicRepos: 16,
    followers: 3,
    following: 3,
  },
  repos: [
    {
      id: 1260268200,
      name: "Stark_PersonalAgents",
      fullName: "davinakmalyasha/Stark_PersonalAgents",
      description: "My Personal Agents for my daily use, help in Software Engineer stuff also daily computer and browser use",
      htmlUrl: "https://github.com/davinakmalyasha/Stark_PersonalAgents",
      language: "Rust",
      languageColor: "#dea584",
      size: 6753,
      stargazersCount: 1,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
    {
      id: 1366017621,
      name: "HRAgents",
      fullName: "davinakmalyasha/HRAgents",
      description: "Open-source HR cockpit for a one-person HR department: Tauri desktop, encrypted SQLite, agents draft while humans decide (Apache-2.0).",
      htmlUrl: "https://github.com/davinakmalyasha/HRAgents",
      language: "Rust",
      languageColor: "#dea584",
      size: 10283,
      stargazersCount: 1,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
    {
      id: 939176342,
      name: "4Ceria-4C-",
      fullName: "davinakmalyasha/4Ceria-4C-",
      description: "Construction marketplace: seven professional roles bid on one project, every rupiah moves through a milestone escrow ledger. Go API + PostgreSQL + Next.js.",
      htmlUrl: "https://github.com/davinakmalyasha/4Ceria-4C-",
      language: "Go",
      languageColor: "#00add8",
      size: 32549,
      stargazersCount: 2,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
    {
      id: 1333749294,
      name: "AllStuff",
      fullName: "davinakmalyasha/AllStuff",
      description: "Self-hostable business directory and storefront platform — search, map, rankings, bookings, chat, and owner dashboards. Go + Next.js + PostgreSQL.",
      htmlUrl: "https://github.com/davinakmalyasha/AllStuff",
      language: "Go",
      languageColor: "#00add8",
      size: 2599,
      stargazersCount: 2,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
    {
      id: 1145271274,
      name: "MindEase",
      fullName: "davinakmalyasha/MindEase",
      description: "A mental-health telehealth platform: a Go API and WebSocket hub, a Next.js 16 web app, MySQL and Redis. A deeply tested portfolio project.",
      htmlUrl: "https://github.com/davinakmalyasha/MindEase",
      language: "Go",
      languageColor: "#00add8",
      size: 27441,
      stargazersCount: 1,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
    {
      id: 0,
      name: "VinCommerce",
      fullName: "davinakmalyasha/VinCommerce",
      description: "Multi-vendor marketplace (Shopee-style) in Indonesian — Go API, Postgres escrow ledger, Midtrans payments, React storefront, seller live shopping.",
      htmlUrl: "https://github.com/davinakmalyasha/VinCommerce",
      language: "Go",
      languageColor: "#00add8",
      size: 0,
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-11-01T00:00:00Z",
    },
  ],
  languages: [
    { name: "TypeScript", size: 5360000, percentage: 53.6, color: "#3178c6" },
    { name: "Go", size: 3390000, percentage: 33.9, color: "#00add8" },
    { name: "Rust", size: 930000, percentage: 9.3, color: "#dea584" },
    { name: "JavaScript", size: 320000, percentage: 3.2, color: "#f1e05a" },
    { name: "PHP", size: 10000, percentage: 0.1, color: "#4f5d95" },
  ],
  totalStars: 11,
  contributions: CONTRIBUTIONS_SNAPSHOT,
};

// Simple in-memory cache
let cachedData: GitHubStatsResponse | null = null;
let lastFetchTime = 0;

export async function GET(): Promise<NextResponse> {
  const now = Date.now();

  // Return cached data if available and fresh
  if (cachedData && now - lastFetchTime < CACHE_DURATION) {
    return NextResponse.json(cachedData);
  }

  try {
    // 1. Fetch GitHub User Profile
    const profileUrl = `https://api.github.com/users/${GITHUB_USERNAME}`;
    const userRes = await fetch(profileUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "nextjs-portfolio-client",
      },
      next: { revalidate: 3600 }, // Fetch-level Next.js caching
    });

    if (!userRes.ok) {
      throw new Error(`Failed to fetch user profile: ${userRes.statusText}`);
    }

    const userData = await userRes.json();

    const profile: GitHubProfile = {
      login: userData.login,
      name: userData.name || userData.login,
      avatarUrl: userData.avatar_url,
      bio: userData.bio || "",
      publicRepos: userData.public_repos,
      followers: userData.followers,
      following: userData.following,
    };

    // 2. Fetch GitHub Repositories
    const reposUrl = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&per_page=100`;
    const reposRes = await fetch(reposUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "nextjs-portfolio-client",
      },
      next: { revalidate: 3600 },
    });

    if (!reposRes.ok) {
      throw new Error(`Failed to fetch repos: ${reposRes.statusText}`);
    }

    const reposData = await reposRes.json();

    if (!Array.isArray(reposData)) {
      throw new Error("Invalid repos payload from GitHub");
    }

    // Filter out forks, then curated order first (portfolio case studies),
    // remaining repos by push date. Slice keeps the 6 curated cards.
    const ownRepos = reposData.filter((r: any) => !r.fork);
    const curatedRank = (name: string): number => {
      const i = CURATED_ORDER.indexOf(name);
      return i === -1 ? CURATED_ORDER.length : i;
    };
    const ranked = [...ownRepos].sort((a: any, b: any) => {
      const ra = curatedRank(a.name);
      const rb = curatedRank(b.name);
      if (ra !== rb) return ra - rb;
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    });

    const repos: GitHubRepo[] = ranked.slice(0, 6).map((r: any) => ({
      id: r.id,
      name: r.name,
      fullName: r.full_name,
      description: r.description || null,
      htmlUrl: r.html_url,
      language: r.language || null,
      languageColor: r.language ? LANGUAGE_COLORS[r.language] || DEFAULT_COLOR : null,
      size: r.size,
      stargazersCount: r.stargazers_count,
      forksCount: r.forks_count,
      updatedAt: r.updated_at,
    }));

    // 3. Process Language Stats
    const langVolume: { [key: string]: number } = {};
    let totalSize = 0;

    ownRepos.forEach((r: any) => {
      const lang = r.language;
      if (lang) {
        langVolume[lang] = (langVolume[lang] || 0) + r.size;
        totalSize += r.size;
      }
    });

    const languages: LanguageStat[] = Object.entries(langVolume)
      .map(([name, size]) => ({
        name,
        size,
        percentage: totalSize > 0 ? parseFloat(((size / totalSize) * 100).toFixed(1)) : 0,
        color: LANGUAGE_COLORS[name] || DEFAULT_COLOR,
      }))
      .sort((a, b) => b.size - a.size);

    const totalStars = ownRepos.reduce(
      (sum: number, repo: any) => sum + (repo.stargazers_count || 0),
      0
    );

    const responseData: GitHubStatsResponse = {
      profile,
      repos,
      languages,
      totalStars,
      contributions: CONTRIBUTIONS_SNAPSHOT,
    };

    // Update in-memory cache
    cachedData = responseData;
    lastFetchTime = now;

    return NextResponse.json(responseData, {
      headers: {
        // Public, non-sensitive stats. CDN may serve for an hour; anyone
        // stale gets revalidated in the background for up to a day.
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error fetching live GitHub data:", error);

    // Resilient fallback: Return previous cache if exists, otherwise offline mock fallback
    if (cachedData) {
      console.warn("Serving stale cached data due to API error.");
      return NextResponse.json(cachedData, {
        headers: { "Cache-Control": "public, s-maxage=300" },
      });
    }

    console.warn("Serving static offline fallback data due to API error.");
    return NextResponse.json(OFFLINE_FALLBACK, {
      headers: { "Cache-Control": "public, s-maxage=300" },
    });
  }
}
