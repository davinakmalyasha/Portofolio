import { SITE_URL } from "../constants/site";
import { Project } from "../types/portfolio.types";

export const PROJECTS_DATA: Project[] = [
  {
    id: 3,
    title: "Stark — Local-First Multi-Agent Desktop",
    category: "Agentic Desktop Runtime",
    year: "2026",
    num: "01",
    status: "Deployed",
    description:
      "A local-first multi-agent desktop harness: Rust agent runtime, 49 tools, MCP, sandboxed execution, durable sessions and a native Rune UI.",
    tagline:
      "Five months, 500 commits, three rewrites — and a local-first agent workspace that ships as a signed Windows app.",
    techStack: [
      "Rust 2024",
      "Rune",
      "Axum 0.8",
      "Tokio",
      "SQLite",
      "MCP",
      "SSE",
      "Moonshine STT",
      "ONNX Runtime",
      "NSIS"
    ],
    images: [
      "/imgOrIcon/projects/stark/stark-cover.svg",
      "/imgOrIcon/projects/stark/stark-group-canvas.png",
      "/imgOrIcon/projects/stark/stark-agent-trace.png",
      "/imgOrIcon/projects/stark/stark-island.png",
      "/imgOrIcon/projects/stark/stark-architecture.svg"
    ],
    imageCaptions: [
      "The Stark mark. The product ships as a signed Windows installer and follows a rolling master feed.",
      "Group projects run on a shared canvas: one chat per agent, a deterministic board and a composer for the next task.",
      "The agent trace shows the managed-agent actions behind a run: delegation, subagents and verification, not just a chat reply.",
      "Stark Island keeps running agents, elapsed time and approvals one hover away on the desktop.",
      "Two Rust programs, one HTTP + SSE contract. The Rune UI never executes a tool; the server owns policy, state and the agent loop."
    ],
    galleryTitle: "Inside the build",
    galleryDescription: "The product mark, the system shape, and the screens that ship.",
    linkGithub: "https://github.com/davinakmalyasha/Stark_PersonalAgents",
    linkDemo: "https://github.com/davinakmalyasha/Stark_PersonalAgents/releases/tag/rune-master",
    demoLabel: "Installer",
    role: "Creator & Systems Engineer",
    timeline: "Jun — Nov 2026",
    overview:
      "Stark is a local-first multi-agent desktop workspace: a Rust agent runtime, 49 tools, MCP, policy and sandbox boundaries, SQLite/JSONL persistence and a native Rune UI that also compiles to wasm. It began as a three-file scaffold on 10 June 2026 and shipped as a signed Windows app after three rewrites.",
    context: [
      "Stark is a local-first multi-agent desktop workspace. It is two Rust programs and one HTTP + SSE contract: a Rune UI that compiles native and wasm, and an Axum server that owns the agent loop, provider streaming, tools, MCP, policy, sandbox, SQLite/JSONL state and local voice. The model is a component, not the product.",
      "It began on 10 June 2026 as a three-file scaffold. The first system was Python/FastAPI/Electron with a multi-tier agent graph. Over five months it went through three replacements: LangChain to a native Pydantic AI loop, Python to Rust, and React/Tauri to Rune. Each rewrite removed a layer that was hiding a contract.",
      "The role graph and tool/memory model continue the six-role SDLC prototype built during a six-month internship at PT Len Industri. Stark keeps the shape and replaces the prototype's fixed pipeline with a supervisor, policy, sandbox and durable sessions.",
      "The current runtime is contract-first: a frozen 49-tool JSON schema, a dispatcher that owns policy, an append-only event log for group projects, replayable sessions, signed updates and rollback. The installed build is 2.7.1-master.29.1 and follows a rolling master feed.",
      "The result is not a chat wrapper. It is the harness around the model: provider streaming, tool execution, approvals, sandboxing, persistence and a desktop surface that survives restarts and updates."
    ],
    scope: [
      "Agent runtime: hand-rolled streaming loop, tool calls, cancellation, compaction, subagents, delegation and durable group projects.",
      "Tool system: 49 tools across 9 scopes, MCP stdio/HTTP, plan mode, approval gates and bounded output.",
      "Persistence: SQLite state, JSONL sessions and rollouts, snapshots and rewind, replay, backups and a harness lock.",
      "Desktop: Rune native/wasm UI, canvas, transcript, titlebar, tray, island, live voice and global shortcuts.",
      "Delivery: versioned installs, signed updates, rollback and an API-only Linux server deploy."
    ],
    constraints: [
      "Solo build: architecture, implementation, tests, desktop packaging and release infrastructure.",
      "Windows-first: native window chrome, process control, tray, global shortcuts and an NSIS installer.",
      "No agent framework: the loop, retries, compaction and tool dispatch are hand-rolled.",
      "Local-first: the core product has no cloud dependency; remote access is loopback plus a pairing token.",
      "Model output is untrusted: tools must be gated, sandboxed, bounded and auditable.",
      "Three migrations had to preserve the API, persistence and tool contract without losing data."
    ],
    challenges: [
      "Running untrusted model-generated tool calls without giving the model unrestricted machine access.",
      "Keeping streaming, cancellation, retries and compaction predictable across providers and reconnects.",
      "Making multi-day group projects survive crashes without duplicating external writes.",
      "Shipping signed desktop updates and rollback while replacing the UI underneath."
    ],
    solutions: [
      "Policy and sandbox live outside the tool loop; the dispatcher classifies every action and approvals gate external writes.",
      "One HTTP + SSE contract with durable event sequences, active-run checks and replay from JSONL.",
      "An append-only event log, one deterministic supervisor, leases and idempotency keys.",
      "Versioned installs, minisign payloads, a launcher switch after UI exit and automatic rollback."
    ],
    highlights: [
      { label: "Commits", value: "500", note: "10 Jun → 28 Nov 2026" },
      { label: "Rust crates", value: "15", note: "10 backend + 5 Rune" },
      { label: "Tool contract", value: "49", note: "9 scopes" },
      { label: "Eval cost", value: "−81.1%", note: "v25 vs v12, 183 tasks" }
    ],
    architecture: {
      summary:
        "Stark is two Rust programs and one shared HTTP contract. The Rune UI (native + wasm) talks JSON + SSE to a loopback Axum server. The server owns a hand-rolled agent loop, OpenAI-compatible streaming providers, a frozen 49-tool contract, MCP, policy and sandbox, SQLite/JSONL persistence and local voice. The launcher owns versioned installs, signed updates and rollback. There is no Python, Electron/Tauri, web client or server-rendered SPA.",
      diagram: "/imgOrIcon/projects/stark/stark-architecture.svg",
      components: [
        {
          name: "Rune UI",
          tech: "stark-rune-app · stark-rune-web · stark-kit · stark-theme",
          role: "The only client. Shell, canvas, transcript, composer, settings, group projects, cloud and voice. The same views compile native and wasm."
        },
        {
          name: "Launcher",
          tech: "stark-launcher",
          role: "Windows GUI supervisor: versioned installs, server lifecycle, pending updates, atomic version switch and rollback."
        },
        {
          name: "Server",
          tech: "stark-server",
          role: "Axum routes, SSE, run admission, pairing, harness lock and the API-only boundary. It serves no browser application."
        },
        {
          name: "Agent core",
          tech: "stark-core · stark-providers",
          role: "Hand-rolled agent loop, delegation, compaction, cancellation, rollout traces and OpenAI-compatible streaming with retries."
        },
        {
          name: "Tools and safety",
          tech: "stark-tools · stark-policy · stark-sandbox · stark-contract",
          role: "49-tool inventory, MCP, command policy, approvals, process containment, secret filtering and the frozen tool contract."
        },
        {
          name: "State and voice",
          tech: "stark-store · stark-voice",
          role: "SQLite state, JSONL sessions/rollouts, snapshots, backups, Moonshine STT/TTS and lazy speech-model ownership."
        }
      ],
      flow: [
        "Rune sends POST /api/chats/{chat_id}/run. The server admits the run and returns { accepted, run_id, after_seq }.",
        "The server builds context from SQLite and JSONL, resolves providers and starts one Tokio task for the run.",
        "Provider deltas stream over SSE: text, reasoning, usage, tool_started and tool_finished.",
        "Tool calls pass through the dispatcher: contract validation, policy and approval, sandbox, execution, bounded output.",
        "Durable events are appended with durable.seq; GET /log?after=&follow=1 replays them.",
        "A live done is terminal. EOF is not success: the client checks /api/runs/active and rebuilds from the log when needed.",
        "Group projects: the deterministic supervisor owns state transitions; agents only propose operations.",
        "The launcher exits the UI, switches current.json to the staged version and rolls back if the new build fails to start."
      ],
      boundaries: [
        "The UI never executes a tool; it renders server events and sends commands.",
        "Policy lives outside tools: the dispatcher classifies every action before execution.",
        "stark-store owns all SQL; no other crate writes tables directly.",
        "Group projects have one writer: the supervisor owns transitions and projections; the model only proposes ops.",
        "The server binds loopback by default; remote access needs a pairing token, and a harness lock prevents two servers on one data root.",
        "The launcher switches versions only after the UI exits; a failed launch returns to the previous version."
      ],
      recovery: [
        "SSE drop: the client checks /api/runs/active, rebuilds completed items from /log, then resumes /events.",
        "Crash: session JSONL and rollout replay reconstruct the turn; durable events carry durable.seq as the only cursor.",
        "Group-project restart: the supervisor rebuilds projections from the append-only event log.",
        "Provider failure: retry and fallback honor Retry-After deadlines, with stream idle timeouts and per-run cancellation.",
        "Update failure: the launcher records the blocked version and rolls back to the previous current.json entry."
      ]
    },
    decisions: [
      {
        title: "Remove the agent framework",
        context:
          "The first system used LangChain and then native Pydantic AI. Framework transport hid retry, streaming, cancellation and tool-call semantics that the product needed to control.",
        options: ["Keep LangChain", "Stay on Pydantic AI", "Hand-roll the loop"],
        chosen:
          "A hand-rolled loop on Tokio, reqwest and eventsource-stream, with no agent framework in the hot path.",
        why:
          "The loop, retries, compaction, tool dispatch and provider behavior become explicit and testable. The contract is ours.",
        tradeoff:
          "More code to maintain, and every failure mode in streaming or retry has to be designed rather than inherited."
      },
      {
        title: "Port the contract, not the code",
        context:
          "The Python system already had a working product, 42 tools and real persistence. A big-bang Rust rewrite would have replaced behavior and architecture at the same time.",
        options: ["Big-bang rewrite", "Keep Python", "Parallel contract-first port"],
        chosen:
          "Freeze the tool specs, run Python on :8123 and Rust on :8124, port phase by phase, then flip the port.",
        why:
          "The old system becomes the specification. Parity is measurable, every phase has a rollback point, and the UI stays usable during migration.",
        tradeoff:
          "Two runtimes and strict schema discipline during the port; the migration estimated 6–9 months for full parity."
      },
      {
        title: "Keep policy outside the tools",
        context:
          "Agents can read and write files, run commands, call MCP servers and trigger external writes. A tool must never decide whether it is allowed.",
        options: ["Prompt-only rules", "Per-tool checks", "Central dispatcher policy"],
        chosen:
          "The dispatcher classifies every action. Group projects declare an autonomy envelope (autonomous / needs_approval / blocked / never) with default-deny.",
        why:
          "The blast radius is inspectable before work starts. A tool cannot opt out, and unanticipated actions fall back to approval.",
        tradeoff:
          "The project manifest has to be extended for new action shapes; declarative policy is less adaptive than per-action inference."
      },
      {
        title: "Make the event log the source of truth",
        context:
          "Multi-day projects cannot rely on mutable tables or a chat transcript. A crash must not lose work or repeat an external write.",
        options: ["Mutable project tables", "Chat history as state", "Append-only events with projections"],
        chosen:
          "An append-only event log; SQLite tables are projections; one deterministic supervisor owns transitions; leases and idempotency keys protect external writes.",
        why:
          "Crash recovery, audit and replay come from the log. The model can propose changes without writing the board directly.",
        tradeoff:
          "More machinery: projections must be rebuilt, and the supervisor has to be correct independently of the model."
      },
      {
        title: "Own the desktop in Rust and Rune",
        context:
          "The UI moved from React/Electron to React/Tauri and then to Rune. Each step reduced the web runtime but kept the desktop shell as a separate problem.",
        options: ["Electron", "Tauri plus a WebView", "Rune native plus wasm"],
        chosen:
          "One Rune UI in Rust, compiled native for Windows and wasm for the browser build.",
        why:
          "No webview or JavaScript runtime; direct control over layout, text, focus, window chrome, overlays, tray and the island. One language across the UI and server.",
        tradeoff:
          "Rune primitives had to be learned and sometimes built; the project vendored a pinned Rune fork for the border-sweep paint primitive, and Windows was the first target."
      },
      {
        title: "Make updates atomic and reversible",
        context:
          "The desktop app bundles a server, a UI and local speech models. A bad update cannot leave the installed app unusable.",
        options: ["Manual reinstall", "In-place update", "Versioned installs with signed rollback"],
        chosen:
          "Versioned app/<version> payloads, minisign signatures, current.json / pending.json / blocked.json and a launcher that switches only after the UI exits.",
        why:
          "Every master push can ship safely. A failed launch returns to the last good version without a terminal or a reinstall.",
        tradeoff:
          "Full payloads instead of deltas, extra release infrastructure, and Windows staging-lock handling."
      }
    ],
    roadmap: [
      {
        date: "10 JUN 2026",
        phase: "Phase 00 · Scaffold",
        title: "A three-file first commit",
        summary:
          "The repository starts with .gitignore and two batch launchers. The first real agent code follows within days: state sync, provider fallbacks, a tool registry, developer and SDET agents, memory and local services.",
        actions: [
          "Root commit a53f409: .gitignore, start_desktop.bat, start_web.bat",
          "The first direction is a personal agent harness, not a single script"
        ],
        decision: "Build a harness around the model: tools, memory, workspaces and a UI.",
        evidence: [
          {
            label: "First commit",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/a53f409"
          }
        ],
        status: "done"
      },
      {
        date: "11–20 JUN 2026",
        phase: "Phase 01 · Python core",
        title: "Providers, tools, agents and memory",
        summary:
          "Ten days of core work: thread-safe state, workspace management, provider fallback chains, a tool registry with schemas and cache, Developer/SDET/BSA/designer agents, project memory, compaction tiers and vision/voice services.",
        actions: [
          "0a51bc0 state sync and workspace manager",
          "b68226a provider config, stats and fallback chains",
          "597cdcb tool registry, schemas and code cache",
          "70529e4 project memory, code map and embeddings",
          "170b446 vision, transcription, voice and document automation"
        ],
        decision: "Multi-tier from the start: orchestrator, workspace agents, specialists and subagents.",
        evidence: [
          {
            label: "Core commit",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/0a51bc0"
          },
          {
            label: "Service layer",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/170b446"
          }
        ],
        status: "done"
      },
      {
        date: "07 AUG 2026",
        phase: "Phase 02 · Verification",
        title: "Measure before polishing the UI",
        summary:
          "The project adds an SSE run endpoint, trace and markdown surfaces, a token/cost logger, an adaptive verification gate, a failure-to-fix pattern library and the first Electron shell. Evaluation becomes part of the product loop.",
        actions: [
          "43b56fc evaluation token logger",
          "b9be722 adaptive verification gate and SDET-FIX builder",
          "4b577d2 verified failure-to-fix pattern library",
          "49200fb Electron desktop shell and voice page"
        ],
        decision: "Measure pass rate, cost and latency before optimizing the interface.",
        evidence: [
          {
            label: "Evaluation logger",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/43b56fc"
          },
          {
            label: "Verification gate",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/b9be722"
          }
        ],
        status: "done"
      },
      {
        date: "18 AUG 2026",
        phase: "Phase 03 · Modularization",
        title: "v0.30.1: one package per subsystem",
        summary:
          "The flat Python tree becomes agents, llm, memory, sync, tools, server, Desktop, Voice, Telegram and Testing_Log. The release notes describe 32 atomic commits and 116 cross-module wiring assertions.",
        actions: [
          "Release v0.30.1",
          "9e3898f repo cleanup and final .gitignore",
          "a4b541a FastAPI server package",
          "7f9ea80 Desktop, Voice, Telegram and Testing_Log modules"
        ],
        decision: "Split by responsibility and make the tool/agent registry the shared wiring point.",
        evidence: [
          {
            label: "v0.30.1 release",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/releases/tag/v0.30.1"
          },
          {
            label: "Modularization",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/9e3898f"
          }
        ],
        status: "done"
      },
      {
        date: "24–27 AUG 2026",
        phase: "Phase 04 · House and delegation",
        title: "v0.38.4: durable jobs and a second workspace",
        summary:
          "House control tools, general and house agents, delegation and orchestration tools, pairing and remote auth, and the first durable group-project design notes. Delegation becomes a runtime primitive rather than a prompt trick.",
        actions: [
          "f550967 v0.38.4",
          "8368dd9 house manager, event bus and remote auth",
          "b32db11 general/house agents, delegation and specialist prompts",
          "44bbd8e HouseTool, delegation and orchestration tools"
        ],
        decision: "Different work needs different scopes; delegation must survive a single turn.",
        evidence: [
          {
            label: "v0.38.4",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/f550967"
          },
          {
            label: "Delegation tools",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/44bbd8e"
          }
        ],
        status: "done"
      },
      {
        date: "30–31 AUG 2026",
        phase: "Phase 05 · Native loop",
        title: "Delete LangChain, own the loop",
        summary:
          "The Python transport moves to native Pydantic AI, then the LangChain transport, converters and legacy compaction engine are deleted. Tool calls, cancellation, retries and history are now explicit code.",
        actions: [
          "f3d4bdf native Pydantic AI execution with preserved schemas",
          "ed273c5 native tool path becomes the default",
          "22562d1 delete LangChain transport, converters and legacy compaction"
        ],
        decision: "No framework in the hot path; the model contract is ours.",
        evidence: [
          {
            label: "Native execution",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/f3d4bdf"
          },
          {
            label: "LangChain removed",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/22562d1"
          }
        ],
        status: "done"
      },
      {
        date: "07–13 SEP 2026",
        phase: "Phase 06 · Voice and long horizon",
        title: "v0.39.0 and local voice",
        summary:
          "Live screen-share, vision, continuable subagents, a single specialist loop, project.md v2 identity and a native voice overlay with TTS cache. The Python system is still expanding while the Rust design set is being written.",
        actions: [
          "978f80a v0.39.0",
          "2fb0cb8 continuable subagents and dev gates",
          "a8559cd live screen-share and vision channel",
          "509321a voice overlay, TTS cache and audio engine"
        ],
        decision: "Voice and screen context are product surfaces, not add-ons.",
        evidence: [
          {
            label: "v0.39.0",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/releases/tag/v0.39.0"
          },
          {
            label: "Screen and vision",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/a8559cd"
          }
        ],
        status: "done"
      },
      {
        date: "13–20 OCT 2026",
        phase: "Phase 07 · Durable groups",
        title: "Plans as data, events as truth",
        summary:
          "Group projects become a durable runtime: project folders, an append-only event log, a deterministic supervisor, leases, acceptance criteria and a declared autonomy envelope. The first real run exposes and fixes the gaps.",
        actions: [
          "189deb6 event log, projections and deterministic supervisor",
          "75a3b64 durable job store, delegation cache, scoped scheduler",
          "d37ec55 make the envelope enforceable and withhold the shell",
          "b07ba7d fixes from the first real group run"
        ],
        decision: "The orchestrator decides what work exists; the supervisor decides when it happens.",
        evidence: [
          {
            label: "Event log",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/189deb6"
          },
          {
            label: "Autonomy envelope",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/d37ec55"
          }
        ],
        status: "done"
      },
      {
        date: "21–22 OCT 2026",
        phase: "Phase 08 · Rust design",
        title: "Freeze the contract before the rewrite",
        summary:
          "A full Rust design set locks the decisions: hand-rolled loop, no agent framework, 42-tool schema frozen, existing SQLite/JSONL formats, Python/Rust side-by-side. Phase 0 creates stark-contract; Phase 1 proves a vertical slice.",
        actions: [
          "b09fd4d design set: architecture, tools, runtime, persistence, migration",
          "Tag pre-rust-rewrite at 8b40ce4",
          "ca36e0b Phase 0: stark-contract and a frozen 42-tool contract",
          "b923368 Phase 1: provider, loop, tools, store and SSE server"
        ],
        decision: "Port the contract, not the code; cut over only after parity.",
        evidence: [
          {
            label: "Rust design set",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/blob/b09fd4da/docs/rust-rewrite/README.md"
          },
          {
            label: "Phase 0",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/ca36e0b"
          }
        ],
        status: "done"
      },
      {
        date: "22–24 OCT 2026",
        phase: "Phase 09 · Rust phases 2A–2Z",
        title: "26 phase PRs in three days",
        summary:
          "Command policy, background processes, unified exec and ConPTY, checkpoints and rewind, steering, attachments, subagent lifecycle, approvals, pairing, session JSONL, group routes and history land as separate PRs.",
        actions: [
          "Branches rust-phase-0 through rust-phase-2z",
          "PRs #5–#30, each with its own branch and rollback point",
          "9af37a8 command policy and edit_file Mode C",
          "cf41123 unified exec sessions and ConPTY",
          "f493a368 synchronous subagents",
          "0e2ce4b session history with tool pairs"
        ],
        decision: "One phase per contract surface; no phase removes the Python fallback.",
        evidence: [
          {
            label: "Phase 2A",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/pull/5"
          },
          {
            label: "Phase 2Z",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/pull/30"
          }
        ],
        status: "done"
      },
      {
        date: "25 OCT 2026",
        phase: "Phase 10 · Tauri shell",
        title: "A desktop shell, then a pivot",
        summary:
          "Tauri 2 and React 19 wrap the Rust backend with custom window controls, screen capture and native voice. The shell is merged the same day as the Rust group and house routes. It is a useful release, not the final UI architecture.",
        actions: [
          "Branch frontend-tauri",
          "fba7cc5 Tauri desktop shell with window controls",
          "1282bf4 merge Tauri and rust-rewrite branches",
          "67949da complete the Tauri migration",
          "b20917d group project store, tools and routes"
        ],
        decision: "Use a webview wrapper for the first Rust desktop release while keeping the backend API-only.",
        evidence: [
          {
            label: "Tauri shell",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/fba7cc5"
          },
          {
            label: "Tauri merge",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/pull/32"
          }
        ],
        status: "done"
      },
      {
        date: "28–29 OCT 2026",
        phase: "Phase 11 · Integration and zero-Python",
        title: "Live voice, groups, and the Python tree deleted",
        summary:
          "The integration branch merges live voice and group-project polish. The Python tree is deleted; Rust is the only backend. The SPA is served from Rust, and the first Rust-native desktop release follows.",
        actions: [
          "Branch feat/live-voice",
          "0a53c9c merge feat/live-voice into integration/latest",
          "Tag pre-python-removal at cacf549",
          "571781c delete the Python tree; Rust becomes the only backend",
          "6fb049b zero-Python repository and rewritten docs",
          "cacf549 remove Agents Admin and serve the SPA from Rust"
        ],
        decision: "After parity, remove the old backend instead of keeping a permanent fallback.",
        evidence: [
          {
            label: "Python deleted",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/571781c"
          },
          {
            label: "Live voice merge",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/0a53c9c"
          }
        ],
        status: "done"
      },
      {
        date: "30–31 OCT 2026",
        phase: "Phase 12 · Tools, safety, updates",
        title: "v2.1.1 and the permission engine",
        summary:
          "The Developer surface is simplified to 18 tools, the Rust inventory becomes the source of truth, MCP tool search is deferred, run budgets are removed, a sandbox crate lands, and signed auto-update ships in 2.1.0/2.1.1.",
        actions: [
          "5ef9a8b Developer Pi-simplify to 18 tools",
          "174df65 unified built-in inventory and generated labels",
          "72c1305 sandbox crate, mode/approval config and spawn hooks",
          "3171433 signed auto-update plus 2.1.0 bundle",
          "16ecbdd v2.1.1"
        ],
        decision: "Fewer, better tools; policy and sandbox outside the model; updates are signed and reversible.",
        evidence: [
          {
            label: "Sandbox",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/72c1305"
          },
          {
            label: "Signed update",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/3171433"
          }
        ],
        status: "done"
      },
      {
        date: "01–08 NOV 2026",
        phase: "Phase 13 · Release train",
        title: "v2.2 to v2.6.4",
        summary:
          "Declarative provider config, OpenCode-parity permissions, Linux/VPS deploy, portable data and backups, device pairing, cloud handoffs, canvas cards and a rapid run of Tauri releases. v2.6.4 is the last Tauri build.",
        actions: [
          "59e24cf declarative provider and per-agent config",
          "dbdb74f OpenCode permission parity",
          "39d7608 Linux deploy unit and VPS pipeline",
          "Tag train v2.2.0 through v2.6.4",
          "35e6756 v2.6.4, the last Tauri build"
        ],
        decision: "Ship signed desktop releases while the Rune port is developed in parallel.",
        evidence: [
          {
            label: "Provider config",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/59e24cf"
          },
          {
            label: "v2.6.4",
            href: "https://github.com/davinakmalyasha/Stark_Releases/releases/tag/v2.6.4"
          }
        ],
        status: "done"
      },
      {
        date: "09–19 NOV 2026",
        phase: "Phase 14 · Rune port",
        title: "Parity, not a redesign",
        summary:
          "The Rune UI is built beside the React/Tauri app: canvas, transcript, settings, markdown, tables, diff, provider sheet, voice and mobile shell. Parity passes converge on the same screens, then the wasm build and on-device dictation close the loop.",
        actions: [
          "ab47d06 rune-rewrite branch",
          "28e6b9f parity pass 1: canvas, tokens, routes",
          "d11f088 parity pass 2: abort, projects, camera, tables",
          "c552b92 backend-assisted dictation over /api/voice/ws",
          "5f543e0 on-device STT producer (Moonshine streaming-en)"
        ],
        decision: "Replace the UI only after the Rune build matches the React surface.",
        evidence: [
          {
            label: "Rune branch",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/tree/rune-rewrite"
          },
          {
            label: "Parity pass 1",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/28e6b9f"
          }
        ],
        status: "done"
      },
      {
        date: "22–23 NOV 2026",
        phase: "Phase 15 · Rune cutover",
        title: "React/Tauri removed, one Rust UI",
        summary:
          "The chat event contract moves to POST /run, /events and /log. React/Tauri and the parity harness are deleted. The backend becomes API-only. The Rune app gains a signed updater, border sweep and inline audio; every master push publishes a signed payload.",
        actions: [
          "Branch chat-event-contract",
          "PR #33 chat-event-contract",
          "b718061 Rune cutover; remove React/Tauri and parity harness",
          "85b8cc6 border sweep, signed updater and inline audio",
          "afe7e48 PR #34 rolling master feed and VPS deploy"
        ],
        decision: "One Rust UI, native and wasm; the server serves no web client.",
        evidence: [
          {
            label: "Rune cutover PR #33",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/pull/33"
          },
          {
            label: "Cutover commit",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/b718061"
          }
        ],
        status: "done"
      },
      {
        date: "23–25 NOV 2026",
        phase: "Phase 16 · Desktop identity",
        title: "Launcher, titlebar and session tabs",
        summary:
          "The Windows launcher becomes a GUI-subsystem supervisor with current.json, pending.json and blocked.json. The Rune titlebar gets session tabs, search, caption buttons and a jumpable six-mark rail; subagent sessions dock beside the chat.",
        actions: [
          "df2ba87 native launcher shell, Stark icon and taskbar identity",
          "57f79f8 merge session tabs into one Rune titlebar",
          "19522c9 jumpable six-mark rail and full canvas",
          "642cef6 dock subagent sessions beside the chat"
        ],
        decision: "Own the Windows shell, not just the content inside it.",
        evidence: [
          {
            label: "Native launcher",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/df2ba87"
          },
          {
            label: "Unified titlebar",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/57f79f8"
          }
        ],
        status: "done"
      },
      {
        date: "26–28 NOV 2026",
        phase: "Phase 17 · Presence",
        title: "Stark Island and per-chat live voice",
        summary:
          "The app becomes a background desktop surface: a click-through island, tray, global shortcuts, live mode with Moonshine STT and local TTS, an overview/work shelf and per-chat live voice. The installed build is 2.7.1-master.29.1.",
        actions: [
          "c5a3708 Stark Island, tray and background presence",
          "f0f642b live mode owns the island and speech models",
          "4d0077a overview dashboard and per-chat live voice",
          "Current installed build: 2.7.1-master.29.1"
        ],
        decision: "Desktop presence is the product; opening the main window is optional.",
        evidence: [
          {
            label: "Island",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/c5a3708"
          },
          {
            label: "Live voice",
            href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/4d0077a"
          }
        ],
        status: "current"
      }
    ],
    optimizationTitle: "Proof of optimization",
    optimizationDescription:
      "Agent quality and cost on the same 183-task suite, plus the desktop renderer footprint measured on the same machine.",
    optimizationTables: [
      {
        title: "Agent evaluation · 183-task suite",
        description:
          "Same prompts and hidden tests across every version. v25 is the latest measured build; the cost curve falls while Pass@1 rises.",
        columns: ["Metric", "v12 · original", "v13", "v14", "v16", "v22", "v25 · latest", "Total optimization"],
        rows: [
          {
            label: "Pass@final",
            values: ["183 / 183", "183 / 183", "183 / 183", "183 / 183", "182 / 183", "176 / 183", "96.2% held"]
          },
          {
            label: "Pass@1",
            values: ["157 / 183", "157 / 183", "157 / 183", "157 / 183", "177 / 183", "176 / 183", "+12.1% (+19)"],
            emphasis: true
          },
          {
            label: "Total cost",
            values: ["$0.8340", "$0.4312", "$0.4262", "$0.2978", "$0.2060", "$0.1579", "−81.1%"],
            emphasis: true
          },
          {
            label: "Cost / task",
            values: ["$0.00456", "$0.00238", "$0.00233", "$0.00163", "$0.00113", "$0.00086", "−81.1%"]
          },
          {
            label: "Total calls",
            values: ["3,254", "2,043", "1,988", "1,759", "1,403", "1,011", "−68.9%"]
          },
          {
            label: "Input tokens",
            values: ["40.1M", "28.9M", "29.2M", "13.7M", "10.76M", "4.09M", "−89.8%"]
          },
          {
            label: "Cache miss",
            values: ["2,240k", "1,051k", "1,015k", "920k", "872k", "380k", "−83.0%"]
          },
          {
            label: "Cache hit rate",
            values: ["94.4%", "96.4%", "96.5%", "93.3%", "91.9%", "90.7%", "−3.7 pp"]
          },
          {
            label: "Output tokens",
            values: ["1,480k", "736k", "733k", "476k", "201k", "337k", "−77.2%"]
          },
          {
            label: "Reasoning tokens",
            values: ["759k", "397k", "367k", "211k", "8.1k", "201k", "−73.5%"]
          }
        ],
        footnote:
          "183-task coding suite. Pass@final counts tasks completed after repairs; Pass@1 counts first-attempt passes. Costs are provider-reported. Pass@1 improved 12.1% (+19 tasks); cost and token rows are reductions.",
        emphasisLast: true
      },
      {
        title: "Desktop footprint · idle",
        description:
          "Measured on the same Windows machine after 30 seconds idle. The Rune build removes the WebView2 process tree.",
        columns: ["Metric", "Tauri 2.6.2", "Rune 2.7.1", "Change"],
        rows: [
          {
            label: "Resident memory (working set)",
            values: ["487.2 MB", "50.7 MB", "−89.6%"],
            emphasis: true
          },
          {
            label: "Processes (app + server + webview)",
            values: ["8", "3", "−5"]
          }
        ],
        footnote:
          "Resident memory is the working set; GPU allocations are not part of this number. The installed Tauri 2.6.2 build used six WebView2 processes; the Rune 2.7.1 build uses one native UI process and one API server.",
        emphasisLast: true
      }
    ],
    outcomes: [
      {
        title: "Signed desktop release",
        detail:
          "Every master push builds and signs a Rune payload. The installed app checks on launch and every five minutes, stages updates, and rolls back if the new build fails to start."
      },
      {
        title: "One Rust product",
        detail:
          "10 backend crates and 5 Rune crates. Python, Electron, React and Tauri are gone; the same UI compiles native and wasm."
      },
      {
        title: "Tool contract, not tool sprawl",
        detail:
          "49 tools in 9 scopes, one inventory as the source of truth, MCP stdio/HTTP, policy and approvals outside the model."
      },
      {
        title: "Durable multi-agent runtime",
        detail:
          "Event-sourced group projects with one deterministic supervisor, leases, acceptance criteria and idempotent external writes."
      },
      {
        title: "Verified cutover",
        detail:
          "507 backend tests and 538 Rune tests passed at the Rune cutover. The repository history starts at a three-file root and reaches 500 commits."
      },
      {
        title: "Measured optimization",
        detail:
          "183-task eval: cost per task down 81.1%, input tokens down 89.8%, total calls down 68.9%, Pass@1 up 12.1%."
      }
    ],
    learnings: [
      "A framework hides the contract you need to own. Only after LangChain and then Python were removed did retries, streaming, compaction and tool dispatch become explicit.",
      "A rewrite needs an oracle. Freezing the tool contract and running the old system side-by-side turned the Rust rewrite into a parity exercise instead of a redesign.",
      "Agent safety is architecture, not prompt text. Policy, approvals, sandboxing and the declared autonomy envelope live outside the model.",
      "Durability is a schema. The event log is the source of truth; SQLite tables are projections; replay and idempotency keys make multi-day work survivable.",
      "Desktop distribution is part of the product. Signed updates, versioned installs, rollback and the launcher took as much care as the agent loop."
    ],
    nextSteps: [
      "macOS and Linux native builds; Windows x86_64 is the only installed target today.",
      "Cloud runs with the same project folder; the VPS already ships the API-only server from the same commit.",
      "Evaluation as a CI gate; the 183-task suite is the baseline, not a one-off benchmark.",
      "A public extension surface around skills and MCP; there is still no arbitrary plugin runtime."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents"
      },
      {
        label: "Architecture reference",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/blob/master/docs/architecture.md"
      },
      {
        label: "First commit",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commit/a53f409"
      },
      {
        label: "Rust rewrite design set",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/blob/b09fd4da/docs/rust-rewrite/README.md"
      },
      {
        label: "Rune cutover PR #33",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/pull/33"
      },
      {
        label: "Signed update feed",
        href: "https://github.com/davinakmalyasha/Stark_Rune_Releases"
      },
      {
        label: "Rolling installer",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/releases/tag/rune-master"
      },
      {
        label: "500-commit history",
        href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/commits/master"
      }
    ]
  },
  {
    id: 1,
    title: "4Ceria — Construction Ecosystem",
    category: "Construction & Proptech",
    year: "2026",
    num: "02",
    status: "Deployed",
    description:
      "Construction coordination and property marketplace: seven roles bid, contracts gate milestones, every rupiah moves through a PostgreSQL escrow ledger.",
    tagline:
      "A Laravel marketplace became a contract-bound construction platform — then a contract-first rewrite put the API, the money and the agent on Go and PostgreSQL.",
    techStack: [
      "Golang",
      "Next.js 16",
      "React 19",
      "TypeScript 7",
      "PostgreSQL 17",
      "pgx v5",
      "Google ADK v2",
      "DeepSeek",
      "MCP",
      "SSE",
      "Tailwind CSS 4",
      "PWA",
      "Docker",
      "GitHub Actions"
    ],
    images: [
      "/imgOrIcon/projects/4ceria/4ceria-cover.svg",
      "/imgOrIcon/projects/4ceria/4ceria-dashboard.png",
      "/imgOrIcon/projects/4ceria/4ceria-project.png",
      "/imgOrIcon/projects/4ceria/4ceria-marketplace.png",
      "/imgOrIcon/projects/4ceria/4ceria-houses.png",
      "/imgOrIcon/projects/4ceria/4ceria-admin.png",
      "/imgOrIcon/projects/4ceria/4ceria-architecture.svg"
    ],
    imageCaptions: [
      "The 4Ceria mark. Two application runtimes, one route contract and a PostgreSQL ledger behind every project.",
      "The owner dashboard: active projects, open tenders, proposals and hire records in one view.",
      "A project workspace: brief, proposals, budget, process, interviews, payments, files and the escrow summary.",
      "The materials marketplace: supplier catalogue, quotes and orders. Delivery continues into the courier Job Radar.",
      "The property marketplace: listings, rooms, questions and favourites share the same identity and storage rules.",
      "The admin console: platform counts, the role breakdown and the account directory used for verification and moderation.",
      "Seven roles, one escrow boundary. Next.js is the browser origin; Go owns the API; PostgreSQL owns identity, money and AI memory."
    ],
    galleryTitle: "Inside the workspace",
    galleryDescription: "The product surface, the money boundary, and the system that connects them.",
    linkGithub: "https://github.com/davinakmalyasha/4Ceria-4C-",
    linkDemo: "https://4construction.vercel.app/",
    demoLabel: "Vercel demo",
    role: "Creator & Fullstack Engineer",
    timeline: "Mar 2024 — Nov 2026",
    overview:
      "4Ceria is a construction-coordination and property marketplace in one workspace. An owner publishes a project, seven separately licensed roles — architect, contractor, MEP, structural, interior, notary and project manager — bid, negotiate their own contract and sign a milestone schedule. Materials move through suppliers and couriers, and every payment is recorded in a PostgreSQL escrow ledger. It is a contract-bound system, not a listing site.",
    context: [
      "4Ceria is a construction-coordination and property marketplace in one workspace. An owner publishes a project, seven separately licensed roles — architect, contractor, MEP, structural, interior, notary and project manager — bid, negotiate their own contract and sign a milestone schedule. Materials move through suppliers and couriers, and every payment is recorded in a PostgreSQL escrow ledger. It is a contract-bound system, not a listing site.",
      "The project began in March 2024 as a plain HTML/CSS/JavaScript buy-and-sell site on a Laravel backend. It was formalized as a repository in February 2025: a Laravel/Blade house marketplace, 189 files and 31,386 lines in the first commit, with listings, rooms, photos, roles, authentication and a MySQL schema. It grew into 4C 2.0, then into a full construction platform: a seven-role tender, interviews, contracts, termins, daily logs, snags, change orders, disputes, handover and a supplier/courier marketplace. By August 2026 it was a Laravel 13 + MySQL + React 19 SPA. The route manifest exported in October captured 296 API routes.",
      "A September 2026 audit changed the direction. The review found migration drift, money columns that disagreed, authorization bypasses and a client that could not test itself. I fixed the defects, moved money onto an exact integer value object, added SQL behaviour suites, and then rewrote the backend in Go and the frontend in Next.js 16. The Laravel route manifest and screenshots became the oracle: 296 route contracts and visual baselines were captured before the new system replaced the old one.",
      "The current build is Go 1.27 + Next.js 16 + PostgreSQL 17. The route manifest declares 325 endpoints, PostgreSQL holds 94 tables across 32 forward-only migrations, and Ceria AI runs on Google ADK v2 with DeepSeek, 12 read-only tools, six embedded skills, two specialist agents, per-user memory and a read-only MCP boundary. The repository describes itself as a portfolio reference, not a hosted service; the public Vercel link is the pre-rewrite Vite SPA, while the Go + Next.js build runs from source."
    ],
    scope: [
      "Domain: seven licensed roles, a per-role bidding board, interviews, negotiation, contracts, termins, milestones, change orders, daily logs, documents, snags, disputes, handover and warranty.",
      "Money: integer minor units, project ceiling, available balance, retention, platform fee, refunds and reversals in one append-only ledger, with an open-dispute freeze.",
      "Marketplace and logistics: supplier storefronts, catalogue, quotes, orders, payment proof, delivery jobs, courier status and reviews.",
      "Platform: Go gateway, 325-route manifest, opaque token auth, role and project-party authorization, HMAC/S3 storage, notifications, web push, PWA shell and scheduler.",
      "AI: ADK v2 assistant, 12 caller-scoped read-only tools, six skills, two specialists, PostgreSQL memory and a read-only MCP server.",
      "Delivery: from-scratch PostgreSQL CI, SQL behaviour suites, Go and web tests, coverage ratchets, Docker image and rewritten documentation."
    ],
    constraints: [
      "Solo build: product, schema, Go API, Next.js app, migration, tests, CI and documentation.",
      "Seven roles with different bid shapes, fee models and phase permissions; authorization is per project and per role, not per page.",
      "Money cannot be recomputed from a balance; every movement needs an audit row, an idempotency key and a freeze check.",
      "The rewrite had to preserve 296 captured route contracts and the existing UI without a big-bang cutover.",
      "PostgreSQL is the only database: identity, tokens, ledger, AI memory, outbox, rate limits and push subscriptions.",
      "The assistant is read-only by design; money, bids, contracts and disputes stay in the normal API behind FreezeGate."
    ],
    challenges: [
      "Coordinating seven separately licensed roles on one project without letting one role act for another.",
      "Making every payment conditional: a milestone unlocks it, a dispute freezes it, retention withholds part of it, and handover closes it.",
      "Replacing a WhatsApp-and-notebook workflow with a shared record that survives negotiation, change orders and termination.",
      "Rewriting a working Laravel/MySQL app without losing route behaviour, UI state or money history.",
      "Giving an LLM useful project context without giving it the ability to move money or sign a contract.",
      "Keeping list endpoints fast when a page fans out across profiles, bids, ledger rows, reviews and delivery jobs."
    ],
    solutions: [
      "Role-specific profile tables, one bidding board per role, project-party authorization and a state machine for bids and contracts.",
      "An append-only escrow ledger with a ceiling, available balance, retention and platform-fee rows; FreezeGate checks an open dispute before every disbursement.",
      "One project workspace covering brief, proposals, interviews, contract, termins, milestones, documents, daily logs, snags, change orders, disputes and handover.",
      "Captured 296 Laravel route contracts and visual baselines, ported domain services to Go, loaded PostgreSQL through an ETL, then retired 275,494 lines of Laravel/Vite after parity.",
      "A read-only tool catalog scoped to the caller, prompt-injection screening, output redaction, quotas and a separate MCP boundary; writes stay on the normal API.",
      "Batched list loaders, one-query aggregates, a 100k-row index audit, JSON v2, gzip and per-response deadlines."
    ],
    highlights: [
      { label: "Commits", value: "466", note: "Feb 2025 → Nov 2026" },
      { label: "API routes", value: "325", note: "296 captured at cutover" },
      { label: "PostgreSQL tables", value: "94", note: "32 forward migrations" },
      { label: "Tests", value: "889", note: "792 Go + 97 web" }
    ],
    architecture: {
      summary:
        "4Ceria is two application runtimes and one contract. The browser talks only to Next.js 16, which renders server components, runs server actions and proxies /api/* and /storage/* with a server-held bearer token. The Go 1.27 gateway owns every API route declared in routing/routes.yaml: auth, gates, handlers, escrow, storage, SSE and the scheduler. PostgreSQL 17 is the only database — identity, tokens, the project graph, the ledger, AI memory, mail outbox and rate limits. Uploaded bytes live on local disk or S3. There is no PHP, MySQL, Redis or ORM in the runtime.",
      diagram: "/imgOrIcon/projects/4ceria/4ceria-architecture.svg",
      components: [
        {
          name: "Next.js 16 PWA",
          tech: "web/ · App Router · React 19 · TypeScript 7",
          role: "The only browser origin. Server components, server actions, the /api and /storage proxies, the installable PWA shell, push prompts and the 401 redirect flow."
        },
        {
          name: "Go gateway",
          tech: "cmd/gateway · internal/httpapi · routing/routes.yaml",
          role: "Net/http server, manifest router, auth and admin gates, freeze gate, throttles, JSON wire, gzip, SSE, storage and request IDs. One static binary."
        },
        {
          name: "Domain and escrow",
          tech: "internal/domain/money · escrow · authz · terminplan",
          role: "Exact integer money, ceiling/available arithmetic, retention, platform fee, idempotent ledger movements, the dispute freeze gate and project-party authorization."
        },
        {
          name: "PostgreSQL",
          tech: "db/postgres · 32 migrations · 94 tables",
          role: "The only database. Identity and token hashes, the project graph, append-only ledger, AI memory with FTS, mail outbox, rate limits and push subscriptions."
        },
        {
          name: "Ceria AI",
          tech: "internal/ai · cmd/ceria-mcp · Google ADK v2 · DeepSeek",
          role: "A read-only assistant over the caller's data: 12 tools, six embedded skills, two specialist agents, persistent memory, SSE streaming and an MCP boundary."
        },
        {
          name: "Scheduler and delivery",
          tech: "internal/httpapi/scheduler.go · Dockerfile · GitHub Actions",
          role: "Retention, auto-complete, snag escalation, prune, mail and push under PostgreSQL advisory locks; a from-scratch database CI job and a standalone Next build."
        }
      ],
      flow: [
        "The browser requests a page from the Next.js origin. Server components call sessionToken() and apiFetch(); neither runs in the browser.",
        "apiFetch() sends Authorization: Bearer <token> to API_ORIGIN with cache: no-store. The token is read from the httpOnly 4ceria_session cookie.",
        "Next proxies /api/* and /storage/* so the browser stays same-origin and never learns the API host.",
        "The Go router resolves the method and URI in routing/routes.yaml and applies the route's chain: auth, admin, freeze, route throttle and coarse API throttle.",
        "The handler uses pgx. A money write goes through internal/domain/escrow; the service checks the freeze gate, the ceiling and the idempotency key before one ledger row is written.",
        "Responses are encoded by internal/jsonwire on encoding/json/v2, set no-store, and pass through one gzip middleware. Public GETs opt into a weak ETag.",
        "For AI, POST /api/ai/chat/stream resolves the session and quota, replays the last 20 stored turns into a fresh ADK session, runs read-only tools, and streams tool, delta, replace and done events.",
        "The transcript and memory sync after the stream, detached from the request. The scheduler runs retention, auto-complete, snag escalation, prune, mail and push under PostgreSQL advisory locks."
      ],
      boundaries: [
        "The browser never holds the API bearer token; only the Next server does.",
        "The route manifest is the contract. A manifest route without a handler answers 501 and fails the contract test.",
        "Money arithmetic lives only in internal/domain/money and internal/domain/escrow; handlers never do ad-hoc SQL arithmetic.",
        "Every disbursement checks FreezeGate; a refund is the only exception because it is the arbitration outcome.",
        "AI tools are read-only and caller-scoped. They cannot move money, bid, sign, terminate or file a dispute.",
        "PostgreSQL is the only database. Uploaded bytes live on local disk or S3; there is no Redis, MySQL or second database.",
        "The service worker never caches /api/*, authenticated HTML or /storage/*."
      ],
      recovery: [
        "A 401 during a server render redirects to /auth/expire, clears the cookie and sends the visitor to /login; no stale-cookie loop.",
        "A duplicate ledger movement is an idempotent success: the partial unique index returns the existing row instead of writing a second one.",
        "An open dispute freezes every disbursement before the write; a refund stays available because it resolves the dispute.",
        "If the model key is absent, the JSON turn returns 503 and the SSE stream returns a one-chunk notice; history and memory still work.",
        "If the scheduler overlaps, the advisory lock elects one winner on one connection and every sweep logs counts and duration.",
        "Expired tokens are rejected on every request; reset tokens are hashed and expire in 60 minutes; private storage links expire in 15 minutes."
      ]
    },
    decisions: [
      {
        title: "Rewrite behind an oracle",
        context:
          "The Laravel app already had 296 routes and behaviour worth preserving. A big-bang replacement would have changed the API and the UI at the same time.",
        options: ["Big-bang rewrite", "Keep patching Laravel", "Capture contracts, then port"],
        chosen:
          "Export the route manifest, capture 296 response contracts and visual baselines, build Go and Next beside the old app, and cut over only after parity.",
        why:
          "The old system became the specification. Every port had a diffable target, and the rewrite became measurable instead of aspirational.",
        tradeoff:
          "Two runtimes and a visual harness during the migration, plus the discipline of keeping the contract capture honest."
      },
      {
        title: "Make PostgreSQL the only database",
        context:
          "The old stack used MySQL, Redis and a separate identity path. Every additional store is another place where a transaction can disagree with the ledger.",
        options: ["Keep MySQL + Redis", "Add a new database", "Move everything into PostgreSQL"],
        chosen:
          "PostgreSQL for identity, tokens, projects, the ledger, AI memory, outbox, rate limits and push subscriptions.",
        why:
          "One transactional boundary and one backup. The ledger, the project row and the audit row can commit together.",
        tradeoff:
          "PostgreSQL carries more load, and features that were a Redis primitive become a table, an index and a sweep."
      },
      {
        title: "Put money in a ledger, not a balance",
        context:
          "The audit found 37 migrations that claimed a change and did nothing, plus 63 money columns with inconsistent precision. A balance column cannot explain itself.",
        options: ["Keep balance columns", "Add a second ledger", "One append-only movement ledger"],
        chosen:
          "An append-only project_budget_transactions ledger with a ceiling, available balance, retention, platform fee, refunds and voided duplicates.",
        why:
          "Every figure can be recomputed and reconciled. The partial unique index makes a duplicate payment idempotent instead of a second row.",
        tradeoff:
          "More rows and joins, and every money path has to know the movement type and reference."
      },
      {
        title: "Freeze money inside the escrow service",
        context:
          "A dispute must stop payments, but a handler can forget a check. The rule has to live where the money moves.",
        options: ["UI-only warning", "Per-handler checks", "A required FreezeGate"],
        chosen:
          "The escrow service requires a FreezeGate for every disbursement and fails closed when no gate is wired. Refunds are the explicit exception.",
        why:
          "A new payment path cannot quietly skip the freeze. The protection is part of the domain API, not a convention.",
        tradeoff:
          "The escrow package depends on a gate interface, and tests must provide one to exercise the money path."
      },
      {
        title: "Keep the assistant read-only",
        context:
          "An LLM with write access to money, bids or contracts would create a second authorization path and a new audit problem.",
        options: ["Full write tools", "Human-approved write tools", "Read-only tools only"],
        chosen:
          "Twelve read-only tools, caller-scoped queries, prompt-injection screening and a read-only MCP endpoint. Writes stay in the normal API behind FreezeGate.",
        why:
          "The assistant can explain, search, estimate and audit without becoming a payment actor. The existing authorization and audit rules remain the only write path.",
        tradeoff:
          "The assistant cannot complete a transaction for the user; it guides them to the form that can."
      },
      {
        title: "Make Next.js the only browser origin",
        context:
          "A browser-held bearer token is exposed to JavaScript, extensions and any XSS. The API also needs a stable server-side origin.",
        options: ["Browser calls Go directly", "Put the token in localStorage", "Proxy through Next"],
        chosen:
          "The browser sees only Next. An httpOnly cookie holds the opaque token; server components, actions and two proxy handlers attach it to Go requests.",
        why:
          "The API host and token stay server-side. The browser remains same-origin, and a 401 can clear the cookie before redirecting.",
        tradeoff:
          "Next is an extra network hop, and every new proxy route has to preserve the session and no-store semantics."
      }
    ],
    roadmap: [
      {
        date: "26 FEB 2025",
        phase: "Phase 00 · Origin",
        title: "A Laravel house marketplace",
        summary:
          "The first commit is already a working Laravel house marketplace: 189 files, 31,386 insertions, Blade views, auth, roles, listing photos and a MySQL schema. The construction domain does not exist yet.",
        actions: [
          "013708a first commit: Laravel + Blade + MySQL",
          "Listings, rooms, photos, profiles and admin",
          "4c-builduy.sql carries the first schema"
        ],
        decision: "Start from the property marketplace; construction coordination comes later.",
        evidence: [
          {
            label: "First commit",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/013708a"
          }
        ],
        status: "done"
      },
      {
        date: "17 MAR 2025",
        phase: "Phase 01 · 4C 2.0",
        title: "Architects, roles and the professional side",
        summary:
          "The second commit adds architect profiles and the first professional surface. The app is now a marketplace with licensed roles, not only listings.",
        actions: [
          "0d2b388 60% 4C 2.0",
          "Architect model, controller and profile",
          "Admin and authentication updates"
        ],
        decision: "The professional side is the bridge from listings to projects.",
        evidence: [
          {
            label: "4C 2.0",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/0d2b388"
          }
        ],
        status: "done"
      },
      {
        date: "21 JAN 2026",
        phase: "Phase 02 · Laravel base",
        title: "Final Web: the monolith that becomes the oracle",
        summary:
          "Final Web consolidates the Laravel monolith: admin, architect and contractor dashboards, bids, projects, ratings and profiles. This is the base the 2026 construction build starts from.",
        actions: [
          "5905be9 Final Web",
          "Admin, bids, projects and ratings",
          "Blade + Laravel monolith"
        ],
        decision: "Keep the working Laravel product as the specification.",
        evidence: [
          {
            label: "Final Web",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/5905be9"
          }
        ],
        status: "done"
      },
      {
        date: "31 MAR–2 APR 2026",
        phase: "Phase 03 · Product UI",
        title: "Dashboard, verification and the marketplace frontend",
        summary:
          "A premium dashboard, property comparison, notification center, professional verification and a redesigned landing/login flow land in four days. The UI becomes a product surface, not a set of CRUD screens.",
        actions: [
          "3bd634a Explore Houses comparison and stats",
          "c930c3c projects dashboard redesign",
          "0898303 Kanban, milestones, Q&A, vault, audit trail",
          "e06da27 marketplace frontend and notification center",
          "dfb7bbe professional verification; e81c30e landing/login redesign"
        ],
        decision: "Put the owner's decisions and the professional's evidence on the same screen.",
        evidence: [
          {
            label: "Dashboard upgrade",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/0898303"
          },
          {
            label: "Marketplace frontend",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/e06da27"
          }
        ],
        status: "done"
      },
      {
        date: "3–6 APR 2026",
        phase: "Phase 04 · Supply chain",
        title: "Chat, maps, suppliers and couriers",
        summary:
          "In-app chat, interactive maps, supplier profiles, material inventory, quotes, orders, reviews and the first delivery-job tracker turn the marketplace into a supply chain.",
        actions: [
          "9ce0412 in-app chat",
          "ed40553 interactive maps",
          "cded2f7 supplier and profile foundation",
          "727c9bd inventory; 69f1c8a orders and reviews",
          "1dbe8f3 delivery jobs and courier tracking"
        ],
        decision: "The marketplace needs its own supply chain, not a link to one.",
        evidence: [
          {
            label: "Material orders",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/69f1c8a"
          },
          {
            label: "Delivery jobs",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/1dbe8f3"
          }
        ],
        status: "done"
      },
      {
        date: "8–30 APR 2026",
        phase: "Phase 05 · Project domain",
        title: "The seven-role project workspace",
        summary:
          "Core infrastructure, project controllers, migrations, notary and interior roles and the Commit 53–64/100 slices add lifecycle, financial infrastructure, engineering and PM bidding. The project workspace becomes the centre of the product.",
        actions: [
          "24a7fe8 core infrastructure",
          "1ac3ea2 project migrations and services",
          "5eab909 auth and notary/interior roles",
          "2698983 specialized profiles and bidding",
          "db64630–3e364a4 Commit 53–64/100"
        ],
        decision: "Model the project as a state machine with one workspace per role.",
        evidence: [
          {
            label: "Project infrastructure",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/1ac3ea2"
          },
          {
            label: "Financial infrastructure",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/db64630"
          }
        ],
        status: "done"
      },
      {
        date: "13–20 MAY 2026",
        phase: "Phase 06 · Contract",
        title: "Negotiation, termins and phase workspaces",
        summary:
          "Commit 65–73/100 add reports, schedules, structured bidding, multi-party negotiation, team management and phase workspaces. The termin builder turns a contract into a payable schedule.",
        actions: [
          "d8d8785 reports, schedules and milestones",
          "f45b365 structured bidding",
          "e264efc multi-party negotiation engine",
          "f057c80 team management and kickoff gates",
          "26a57bb interactive termin builder"
        ],
        decision: "A contract is a schedule of payable stages, not a PDF.",
        evidence: [
          {
            label: "Negotiation engine",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/e264efc"
          },
          {
            label: "Termin builder",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/26a57bb"
          }
        ],
        status: "done"
      },
      {
        date: "18–20 MAY 2026",
        phase: "Phase 07 · Firms and BOM",
        title: "Firms, BOM, subcontractors and interviews",
        summary:
          "Commit 74–83/100 add the firm hub, BOM folders, sub-contractor hierarchies, addenda, procurement quantities, handover sign-off, payment gateways and interview scheduling. The same week ships a new landing page and phase authorization locks.",
        actions: [
          "5cf2d74 firm hub and join requests",
          "a5a64e0 BOM folders and material logs",
          "59b6614 sub-contractor hierarchies",
          "b7e6ee6 interviews, payment gateways, PM collaboration",
          "5c54443 landing page; ee73ac4 phase lock"
        ],
        decision: "Specialists need a firm/roster model; the owner needs one accountable team.",
        evidence: [
          {
            label: "Interviews and gateways",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/b7e6ee6"
          },
          {
            label: "Landing redesign",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/5c54443"
          }
        ],
        status: "done"
      },
      {
        date: "23 MAY–1 JUL 2026",
        phase: "Phase 08 · Exit paths",
        title: "Termination, legal gates and v1.5.x",
        summary:
          "Mutual termination, soft-delete gates, sub-professional activation and PBG gates land; tags v1.5 and v1.5.03 mark the Laravel release line.",
        actions: [
          "4ec83d2 mutual termination and workspace freeze",
          "9255706 soft delete and multi-gate safety",
          "b41e144 sub-professional activation and PBG gate",
          "Tag v1.5 at 0898fad",
          "Tag v1.5.03 at 48eea05"
        ],
        decision: "A project needs a legal exit, not only a happy path.",
        evidence: [
          {
            label: "Mutual termination",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/4ec83d2"
          },
          {
            label: "v1.5.03 release",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/releases/tag/v1.5.03"
          }
        ],
        status: "done"
      },
      {
        date: "24–25 AUG 2026",
        phase: "Phase 09 · Hardening",
        title: "Security pass and v1.6.01",
        summary:
          "A 20-commit pass adds IDOR gates, payment-verify authorization, token expiry and reset revocation, admin self-registration blocks, state-machine guards and 20+ indexes. v1.6.01 is the last Laravel GitHub release.",
        actions: [
          "1cf63df project-domain IDOR/authz sweep",
          "5ae4332 payment verify and markPaid idempotency",
          "5245402 auth hardening",
          "3ff98ea OPcache, queue worker and scheduler",
          "Release v1.6.01"
        ],
        decision: "Fix the security boundary before changing the runtime.",
        evidence: [
          {
            label: "v1.6.01 release",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/releases/tag/v1.6.01"
          },
          {
            label: "Payment integrity",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/5ae4332"
          }
        ],
        status: "done"
      },
      {
        date: "28 SEP–1 OCT 2026",
        phase: "Phase 10 · Audit",
        title: "The audit: money becomes exact",
        summary:
          "A full audit finds 37 migrations that claimed a change and did nothing, 63 money columns to normalize, 46 conditional hook calls and a set of authorization bypasses. Money moves to an integer value object; escrow arithmetic gets its own package; the test suite gets a real database harness.",
        actions: [
          "dedb661 37 migrations that did nothing",
          "3d40a58 exact integer Money",
          "8328f18 normalize 63 money columns",
          "e5ab728 escrow arithmetic on Money",
          "7bf92de remove 46 conditional hooks"
        ],
        decision: "Stop patching a balance; make the ledger the source of truth.",
        evidence: [
          {
            label: "Integer money",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/3d40a58"
          },
          {
            label: "Migration audit",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/dedb661"
          }
        ],
        status: "done"
      },
      {
        date: "1–2 OCT 2026",
        phase: "Phase 11 · Ledger proof",
        title: "Retention, fees and SQL behaviour suites",
        summary:
          "Retention is actually withheld and released; the platform fee is itemised beside a payment; a reconcile command checks the ledger; four SQL suites drive the real PostgreSQL functions; the SPA gets its first test runner.",
        actions: [
          "d2a5533 retention withheld and released",
          "208e1a0 platform fee itemised",
          "5b94221 retention writes a release row",
          "5144e5e money:reconcile",
          "76e34db client test runner; 8c08e59 screenshots"
        ],
        decision: "Test the database function, not a Go mirror of it.",
        evidence: [
          {
            label: "Retention release",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/5b94221"
          },
          {
            label: "Ledger reconcile",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/5144e5e"
          }
        ],
        status: "done"
      },
      {
        date: "25–26 OCT 2026",
        phase: "Phase 12 · Contract capture",
        title: "Freeze the contract before the rewrite",
        summary:
          "The Laravel app is instrumented to export its route manifest and capture 296 response contracts and visual baselines. The Go domain, PostgreSQL baseline and Next.js port are built beside it; CI gets a parity gate.",
        actions: [
          "a71f88d route manifest and 296 captured contracts",
          "08c2ec7 fix live defects B20–B32",
          "0824494 Go services",
          "97f38be PostgreSQL baseline and ETL",
          "ab00f05 Next.js port and visual harness",
          "900a61b CI matrix and toolchain pins"
        ],
        decision: "The old system is the oracle; parity is measured, not assumed.",
        evidence: [
          {
            label: "Contract capture",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/a71f88d"
          },
          {
            label: "Next.js port",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/ab00f05"
          }
        ],
        status: "done"
      },
      {
        date: "2 NOV 2026",
        phase: "Phase 13 · Cutover",
        title: "The cutover: Go + Next.js 16",
        summary:
          "The rewrite lands in one 700-file commit (+102,836 / −72,544), then the Laravel/Vite oracle is retired in another 1,451-file commit (−275,494). The tag laravel-final marks the last Laravel tree.",
        actions: [
          "72bdfb2 complete Go + Next.js rewrite",
          "3484869 retire the Laravel/Vite oracle",
          "Tag laravel-final at 72bdfb2",
          "Branch rewrite/week-1-2",
          "700 files +102,836 / −72,544; 1,451 files removed after cutover"
        ],
        decision: "Delete the fallback after parity; do not run two products forever.",
        evidence: [
          {
            label: "Rewrite commit",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/72bdfb2"
          },
          {
            label: "Laravel retired",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/3484869"
          }
        ],
        status: "done"
      },
      {
        date: "4–5 NOV 2026",
        phase: "Phase 14 · Native runtime",
        title: "PostgreSQL-native runtime and Ceria AI",
        summary:
          "Identity moves fully into PostgreSQL; list endpoints get batched; the marketplace money path is hardened; then the ADK v2 + DeepSeek assistant lands with tools, memory and guards.",
        actions: [
          "3e5fa3c PostgreSQL-native runtime and batched lists",
          "b709050 houses pagination and my-houses",
          "5bdfc6e admin routes and gofmt",
          "1793293 Ceria AI: ADK v2 + DeepSeek tools, memory, guards"
        ],
        decision: "One database, one identity system, one assistant boundary.",
        evidence: [
          {
            label: "PostgreSQL runtime",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/3e5fa3c"
          },
          {
            label: "Ceria AI",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/1793293"
          }
        ],
        status: "done"
      },
      {
        date: "23–24 NOV 2026",
        phase: "Phase 15 · Product and proof",
        title: "PWA, ADK memory, MCP and the performance pass",
        summary:
          "The product becomes a portfolio-ready PWA with resilient UI, offline/update flow and push. Ceria AI gains long-term memory, six embedded skills, two specialists and a read-only MCP server. The JSON, query and index pass lands.",
        actions: [
          "c8dad89 PWA, bid/contract/payment flows, docs",
          "38d759c ADK memory, skills, MCP, specialists",
          "bef668c JSON v2, gzip, deadlines, query collapse",
          "1f27a5c one-query limiter and per-turn profile cache",
          "8970b5c self-hosted font and split bundles"
        ],
        decision: "The assistant is a product surface, but never a second write path.",
        evidence: [
          {
            label: "ADK upgrade",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/38d759c"
          },
          {
            label: "Performance pass",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/bef668c"
          }
        ],
        status: "done"
      },
      {
        date: "25–26 NOV 2026",
        phase: "Phase 16 · Verification",
        title: "Product bugs, resilience and tests",
        summary:
          "Five test-surfaced product bugs, auth/money/notification fixes and a web test suite land. CI gets coverage ratchets and the database job builds PostgreSQL from scratch.",
        actions: [
          "11e5820 five product bugs",
          "5bbb391 auth fail-closed limiter and 401 logout",
          "a3574cc single-ledger marketplace payments",
          "3b172e7 97 web tests",
          "27c1964 coverage ratchets and database job"
        ],
        decision: "A green build must have executed a query and a browser test.",
        evidence: [
          {
            label: "Five product bugs",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/11e5820"
          },
          {
            label: "Web test suite",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/3b172e7"
          }
        ],
        status: "done"
      },
      {
        date: "27 NOV 2026",
        phase: "Phase 17 · Ratchet",
        title: "Coverage ratchet at 466 commits",
        summary:
          "The final commits raise httpapi coverage from 60.7% to 71.3% with a real database, then ratchet the CI bar to 70%. The repository ends at 466 commits with 792 Go tests, 97 web tests and four SQL behaviour suites.",
        actions: [
          "4aee0cb Round D: 63.4 → 69.1%",
          "9801ef4 Round E: 69.1 → 71.3%",
          "79f8731 ratchet httpapi bar 68 → 70",
          "466 commits; 792 Go tests; 97 web tests"
        ],
        decision: "Make coverage a ratchet, not a badge.",
        evidence: [
          {
            label: "Coverage round E",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/9801ef4"
          },
          {
            label: "Ratchet",
            href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/79f8731"
          }
        ],
        status: "done"
      }
    ],
    optimizationTitle: "Proof of optimization",
    optimizationDescription:
      "Query counts, query plans and wire throughput from the rewrite; each table states its dataset.",
    optimizationTables: [
      {
        title: "Query count · per request",
        description:
          "Same handlers, measured with pgx.QueryTracer and BatchTracer; a count+page SendBatch is measured as its two logical queries. The tests fail if a count regresses.",
        columns: ["Path", "Before", "After", "Change"],
        rows: [
          {
            label: "Admin projects list",
            values: ["64", "9", "−86%"],
            emphasis: true
          },
          {
            label: "Admin users list",
            values: ["59", "2", "−97%"]
          },
          {
            label: "Owner project list (8 projects)",
            values: ["28", "16", "−43%"]
          },
          {
            label: "Conversations inbox (100 chats)",
            values: ["~500", "5", "−99%"],
            emphasis: true
          },
          {
            label: "Public directory (24 rows)",
            values: ["~98", "3–4", "−96%"]
          },
          {
            label: "Material orders (25+ rows)",
            values: ["7–8 per order", "10 total", "bounded"]
          },
          {
            label: "AI turn setup",
            values: ["5", "3", "−40%"]
          },
          {
            label: "GET /api/ai/status",
            values: ["4", "1", "−75%"]
          }
        ],
        footnote:
          "Counts are pinned by TestStatsHandlerIsOneQuery, TestProjectBudgetSummaryIsOneQuery, TestProjectsHandlerQueryCountIsRowInvariant and byte-equivalence tests for the batched loaders. The owner list stays flat at 17 queries for 40+ projects.",
        emphasisLast: true
      },
      {
        title: "Query plan · 100k houses / 50k projects / 50k users",
        description:
          "EXPLAIN (ANALYZE, BUFFERS) on a synthetic database, one warm request each, same host. The strict plan gate passes.",
        columns: ["Query", "Before", "After", "Change"],
        rows: [
          {
            label: "Houses price sort",
            values: ["213.96 ms", "2.02 ms", "−99.1%"],
            emphasis: true
          },
          {
            label: "Admin houses",
            values: ["116.11 ms", "2.55 ms", "−97.8%"]
          },
          {
            label: "Admin users",
            values: ["86.28 ms", "0.82 ms", "−99.0%"]
          },
          {
            label: "Admin projects",
            values: ["69.45 ms", "0.54 ms", "−99.2%"]
          },
          {
            label: "Owner projects",
            values: ["15.15 ms", "0.73 ms", "−95.2%"]
          },
          {
            label: "Conversation unread counts",
            values: ["51.72 ms", "1.18 ms", "−97.7%"]
          },
        ],
        footnote:
          "Plan execution times from perf.json on 100,006 houses / 50,008 projects / 50,019 users. Three indexes in 0030 and the list indexes in 0031; timings never gate CI, plans and query counts do.",
        emphasisLast: true
      },
      {
        title: "JSON wire and compression",
        description:
          "Go benchmarks at -count=5 on Go 1.27.3, Windows amd64, GOMAXPROCS=8, plus the live gzip measurement.",
        columns: ["Metric", "Before", "After", "Change"],
        rows: [
          {
            label: "MarshalList500",
            values: ["12.9 ms / 40,457 allocs", "1.43 ms / 3 allocs", "~9× faster"],
            emphasis: true
          },
          {
            label: "MarshalMessage",
            values: ["2.9 µs / 520 B / 14 allocs", "1.19 µs / 80 B / 3 allocs", "~2.5× faster"]
          },
          {
            label: "DecodeReaderSmall",
            values: ["15.4 µs / 4.16 kB", "9.4 µs / 1.80 kB", "~1.7×, −57% bytes"]
          },
          {
            label: "Houses list gzip",
            values: ["8,210 B", "2,344 B", "−71.5%"]
          },
        ],
        footnote:
          "JSON benchmarks are medians from the compatibility suite. The live gzip figure is GET /api/houses?per_page=12 on the seeded database.",
        emphasisLast: true
      }
    ],
    outcomes: [
      {
        title: "A complete construction domain",
        detail:
          "Seven licensed roles, 325 API routes and 94 tables cover brief, bids, interviews, contracts, termins, milestones, change orders, daily logs, snags, disputes, handover and warranty."
      },
      {
        title: "Money that reconciles",
        detail:
          "Every rupiah is an integer minor unit in one append-only ledger with a ceiling, available balance, retention, platform fee, refunds and a FreezeGate. Four SQL suites — 1,308 lines — drive the real PostgreSQL functions."
      },
      {
        title: "A rewrite with receipts",
        detail:
          "296 Laravel route contracts and visual baselines became the parity oracle. The cutover changed 700 files (+102,836 / −72,544); retiring the old tree changed 1,451 files and deleted 275,494 lines."
      },
      {
        title: "Measured backend",
        detail:
          "Admin projects fell from 64 to 9 queries and 448 to 158 ms on 50k rows. The price-sort query fell from 213.96 to 2.02 ms. The live houses list compresses 71.5%, and the first-party bundle is 1,212.2 kB (384.6 kB gzip) against a 2,048 kB budget."
      },
      {
        title: "An assistant with no write path",
        detail:
          "Ceria AI has 12 read-only tools, six skills, two specialists, per-user memory and a read-only MCP endpoint. Money, bids, contracts and disputes stay on the normal API behind FreezeGate."
      },
      {
        title: "A build that executes",
        detail:
          "792 Go tests, 97 web tests, four SQL behaviour suites, a from-scratch PostgreSQL CI job, coverage bars of 70% for httpapi and 92% for ai, and a Docker API image."
      }
    ],
    learnings: [
      "A running product is the best specification. Capturing 296 route contracts and visual baselines turned the rewrite into parity work instead of a redesign.",
      "Money is a schema problem. The audit found 37 migrations that did nothing and 63 money columns that needed normalizing before the arithmetic could be trusted.",
      "Authorization is a property of the route and the resource. The IDOR sweep found bypasses that a role check on the page would never catch.",
      "An assistant should not have a write path to money. Read-only tools plus the normal API keep FreezeGate, audit and retries in one place.",
      "Query count is a product feature. Batching and indexes changed the tail latency more than a faster JSON encoder did.",
      "A test suite that never touches PostgreSQL can be green and wrong. The from-scratch database job is the most valuable CI step."
    ],
    nextSteps: [
      "Host the Go + Next.js build. The Vercel link is the pre-rewrite Vite SPA; the current stack runs from source.",
      "Replace manual payment proof with a real gateway and e-signature integration.",
      "Move uploads to S3 in production; the storage interface already supports it.",
      "Add a larger dataset to the perf harness before adding more indexes.",
      "Keep the route manifest, SQL suites and coverage ratchets as the contract for future changes."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-"
      },
      {
        label: "Architecture reference",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/blob/main/docs/ARCHITECTURE.md"
      },
      {
        label: "Money and escrow invariants",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/blob/main/docs/MONEY.md"
      },
      {
        label: "Ceria AI and MCP",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/blob/main/docs/AI.md"
      },
      {
        label: "Route manifest",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/blob/main/routing/routes.yaml"
      },
      {
        label: "First commit",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/013708a"
      },
      {
        label: "Go + Next.js rewrite",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/72bdfb2"
      },
      {
        label: "Laravel retirement",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/commit/3484869"
      },
      {
        label: "Performance record",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/blob/main/docs/history/PERFORMANCE.md"
      },
      {
        label: "v1.6.01 release",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/releases/tag/v1.6.01"
      },
      {
        label: "466-commit history",
        href: "https://github.com/davinakmalyasha/4Ceria-4C-/commits/main"
      }
    ]
  },
  {
    id: 2,
    title: "MindEase — Telehealth Platform",
    category: "Health Tech",
    year: "2026",
    num: "03",
    status: "Development",
    description:
      "Mental-health telehealth: booking, video, screening and a clinician risk queue where a disclosure becomes a named task. AI is labelled, scoped and never escalates.",
    tagline:
      "A mental-health telehealth platform where a worrying message becomes a named clinician's task — and the AI is never allowed to act on its own.",
    techStack: [
      "Golang",
      "Next.js 16",
      "React 19",
      "TypeScript 5.9",
      "MySQL 8.4",
      "Redis 7",
      "JWT",
      "WebSockets",
      "Google ADK v2",
      "DeepSeek",
      "LiveKit",
      "Midtrans",
      "TanStack Query",
      "Docker",
      "GitHub Actions",
      "PWA"
    ],
    images: [
      "/imgOrIcon/projects/mindease/mindease-cover.svg",
      "/imgOrIcon/projects/mindease/mindease-triage.png",
      "/imgOrIcon/projects/mindease/mindease-dashboard.png",
      "/imgOrIcon/projects/mindease/mindease-directory.png",
      "/imgOrIcon/projects/mindease/mindease-mood.png",
      "/imgOrIcon/projects/mindease/mindease-safety-plan.png",
      "/imgOrIcon/projects/mindease/mindease-assessments.png",
      "/imgOrIcon/projects/mindease/mindease-architecture.svg"
    ],
    imageCaptions: [
      "The MindEase mark. Three deployables and one safety loop.",
      "The clinician risk queue: every row is a disclosure that reached a person. Acknowledge and resolve are separate acts.",
      "The patient dashboard: mood, assessments, journal, care plan, safety plan and booked sessions in one place.",
      "The clinician directory: stated availability, credentials and an AI match that suggests rather than books.",
      "Mood tracker: 14 days of history, factor correlations and an explicit insufficient-data state.",
      "Safety plan: written by the patient and their clinician, never generated. It stays their document.",
      "PHQ-9 and GAD-7 screening: item 9 feeds the same risk queue as the SOS button and crisis wording in a message.",
      "Three services, one safety loop. Next.js is the browser origin; Go owns the API and the socket; MySQL holds the record; Redis carries events."
    ],
    galleryTitle: "Inside the care loop",
    galleryDescription: "The patient surface, the clinician worklist, and the system that connects them.",
    linkGithub: "https://github.com/davinakmalyasha/MindEase",
    linkDemo: "",
    role: "Creator & Fullstack Engineer",
    timeline: "Jan — Nov 2026",
    overview:
      "MindEase is a mental-health telehealth platform built around one safety property: a disclosure of self-harm must reach a named clinician, and the code says out loud when it cannot. Patients find a psychologist, book a video, voice or chat session, keep mood, journal and screening records, and write a care plan and a safety plan. Clinicians work a risk queue, read a pre-session briefing and keep a caseload. Admins verify profiles and audit actions.",
    context: [
      "MindEase is a mental-health telehealth platform built around one safety property: a disclosure of self-harm must reach a named clinician, and the code says out loud when it cannot. Patients find a psychologist, book a video, voice or chat session, keep mood, journal and screening records, and write a care plan and a safety plan. Clinicians work a risk queue, read a pre-session briefing and keep a caseload. Admins verify profiles and audit actions.",
      "It began on 29 January 2026 as a Next.js + Express/Prisma project: a landing page, auth, doctor pages and a Node API. July 2026 turned it into a real platform: JWT role claims, CSRF, TOTP, audit logs, booking idempotency, IDOR checks, a Go realtime hub, and a Next.js client with TanStack Query, EN/ID internationalisation and dark mode. By August it was v0.2.0 with the full patient, clinician and admin surface.",
      "September and October were the clinical and correctness pass. The risk queue became a worklist with acknowledge/resolve and an admin fallback; care plans became patient-owned and safety plans became a shared, never-generated document; screening trajectories, LiveKit rooms and AI provenance landed. A five-way review then found privacy, safety and honesty gaps, and the fixes shipped as v0.5.2. The API was ported from Express/Prisma to Go/chi in October: the Go cutover added 37 files and 21,465 lines; retiring server/ changed 235 files and removed 42,859 lines, with the same 148-route contract and the browser suite as the oracle.",
      "The current build is three deployables: Next.js 16, a Go 1.27 API and a Go realtime hub, with MySQL 8.4 and Redis 7. It has 32 tables, 23 migrations, 148 routes and 250 tests (152 Go API, 52 client, 32 realtime, 14 Playwright). The support agent runs on Google ADK v2 with DeepSeek V4.1 Flash and four scoped tools. The repository is a portfolio build, not deployed; the payment path defaults to a simulator, and crisis triage is keyword matching, not a model. Those boundaries are stated in the product and the docs."
    ],
    scope: [
      "Patient: directory and filters, real slots, booking/reschedule/cancel, video/voice/chat, mood and journal, PHQ-9/GAD-7, care plan, safety plan, packages, notifications and push.",
      "Clinician: risk queue, pre-session briefing, copilot draft, caseload, schedule, analytics, reviews and replies, away mode and waitlist.",
      "Admin: clinician verification, review moderation, user and audit views, CSV exports, broadcast and platform statistics.",
      "Safety: four disclosure sources, one RiskAlert queue, acknowledge and resolve as separate acts, admin fallback, audit trail and anonymised retention.",
      "Platform: three services, 148 routes, 32 tables, 23 forward migrations, UUIDv7 identifiers, purpose-scoped JWTs, CSRF, rate limits, Redis pub/sub, S3, push, in-process jobs and GDPR export/deletion.",
      "Verification: four test suites, six CI jobs plus security workflows, ten static gates, five ADRs and a documented-numbers check."
    ],
    constraints: [
      "Solo build: product, three services, schema, tests, CI, documentation and deployment design.",
      "Clinical safety: the product does not diagnose, does not contact an emergency service, and never lets a model decide what happens next.",
      "PHI and data residency: the model provider is a disclosed processor, and a third-party realtime broker was rejected for the same reason.",
      "Three processes and a browser: sessions, rate limits, jobs and realtime fan-out have to stay correct when a second API replica exists.",
      "Local development has to work on Windows without Docker or Make; the npm task runner is part of the product surface.",
      "There are no deployment credentials: the repository is public and honest about not being a hosted service.",
      "The AI provider can time out or fail; every surface needs a deterministic fallback that says it is a fallback.",
      "The payment gateway is not configured; the simulator is local-only and refused in production unless explicitly opted into."
    ],
    challenges: [
      "Making a disclosure reach a named human reliably, through every source and every failure path.",
      "Keeping crisis safety deterministic when the model is unavailable, wrong or too slow.",
      "Keeping four credentials and three processes consistent without turning the session chain into a bypass.",
      "Rewriting Express/Prisma to Go without changing the 148-route contract or losing browser coverage.",
      "Keeping the care plan patient-owned and the safety plan shared, without letting either become generated copy.",
      "Proving performance and safety without a deployment, a real gateway or a large production dataset."
    ],
    solutions: [
      "One RiskAlert queue for PHQ-9 item 9, the SOS button, crisis phrasing in messages and a sustained mood decline; acknowledge and resolve are separate, and unassigned alerts page admins.",
      "AiResult provenance with a reason for every fallback; a circuit breaker at five failures and 60 seconds; regex crisis triage before the model, never a model decision.",
      "Purpose-scoped access, refresh, 2FA and ws-ticket tokens; hashed refresh tokens; refresh rotation; a 30-second WebSocket ticket; room-scoped LiveKit tokens.",
      "Ported the API to Go/chi behind the same HTTP contract: 37 files and 21,465 lines added, then server/ changed 235 files and removed 42,859 lines. The browser suite stayed green.",
      "CarePlan is owned by the patient; SafetyPlan is one row written by the patient or their clinician together and never generated. A clinician can add a goal to the care plan but cannot rewrite it.",
      "k6 load and pool experiments, Prometheus metrics, coverage reporting and a from-scratch Docker CI job; the numbers gate keeps the README honest."
    ],
    highlights: [
      { label: "Commits", value: "471", note: "Jan → Nov 2026" },
      { label: "API routes", value: "148", note: "32 tables / 23 migrations" },
      { label: "Tests", value: "250", note: "152 Go API + 52 client + 32 realtime + 14 e2e" },
      { label: "Throughput", value: "1,024", note: "req/s at p95 89 ms" }
    ],
    architecture: {
      summary:
        "MindEase is three deployables and one safety loop. Next.js 16 is the browser origin: proxy.ts verifies the access JWT for dashboard routes, TanStack Query owns the data layer and one WebSocket carries live events. The Go 1.27 API owns the 148-route HTTP surface, MySQL, Redis, the jobs and every AI surface; a separate Go realtime hub holds WebSockets and fans out Redis pub/sub. MySQL is the record; Redis is transport, cache and shared rate limits. Every authorization check lives in a service, the WebSocket is authenticated before upgrade, and the model is a dependency with typed provenance and deterministic fallbacks.",
      diagram: "/imgOrIcon/projects/mindease/mindease-architecture.svg",
      components: [
        {
          name: "Next.js 16 client",
          tech: "client/ · App Router · React 19 · TanStack Query · next-intl",
          role: "The browser origin. Server-rendered shell, client dashboards, proxy.ts role gate, one shared WebSocket, PWA install/offline/push, EN/ID and dark mode."
        },
        {
          name: "Go API",
          tech: "server-go/ · chi · database/sql · 148 routes",
          role: "REST surface, auth, CSRF, rate limits, services, jobs, OpenAPI, metrics and the AI surfaces. Controllers carry the HTTP shape; services carry every authorization check."
        },
        {
          name: "Go realtime hub",
          tech: "server-realtime/ · gorilla/websocket · Redis pub/sub",
          role: "Authenticates the socket before upgrade, verifies the token purpose, holds per-user and total caps, and fans out events from Redis. Drop counters separate critical from cosmetic events."
        },
        {
          name: "MySQL 8.4",
          tech: "server-go/migrations · 32 tables · 23 forward migrations",
          role: "The record: UUIDv7 keys, users and clinicians, appointments, risk alerts, care and safety plans, assessments, payments, audit and jobs. No enums; legal values live in comments."
        },
        {
          name: "Redis 7",
          tech: "pub/sub · shared rate limits · directory cache",
          role: "Event transport and shared counters. An outage degrades the API and fails the realtime service loudly; it does not rewrite state or silently disable a limit."
        },
        {
          name: "Clinical safety",
          tech: "internal/server/routes_wellness.go · routes_care.go · jobs.go",
          role: "Four disclosure sources into one RiskAlert queue, acknowledge/resolve as separate transitions, priority on the server, admin fallback when no clinician is assigned, and an audit trail."
        },
        {
          name: "AI surfaces",
          tech: "internal/server/ai.go · agent_adk.go · OpenCode Go / DeepSeek",
          role: "Six advisory surfaces plus the Ease support agent. Every call returns model/fallback provenance, a circuit breaker bounds failure, and crisis text is intercepted before the model."
        }
      ],
      flow: [
        "The browser requests a page from Next.js. For dashboard routes, proxy.ts verifies the access JWT and role; the API still enforces the real authorization.",
        "Axios sends the httpOnly cookies and a CSRF header on mutations. The access token lives 15 minutes; the refresh token rotates and has a single-flight refresh with a generation check.",
        "The Go API middleware adds a request id, security headers, CORS, a body limit, a 45-second deadline and a recoverer before the route runs.",
        "The route resolves to a service. Every authorization check lives in a service, so a forgotten middleware cannot leak a record; typed AppError decides the status.",
        "MySQL is the source of truth. Redis receives the event, holds the shared rate-limit counters and caches the public directory; it is not the record.",
        "The realtime hub authenticates the ws-ticket before the upgrade, verifies the purpose claim, subscribes to Redis and fans out to every socket for that user.",
        "Every AI call returns AiResult with source model or fallback and a degradedReason. The breaker opens after five failures for 60 seconds; the UI renders the badge.",
        "A disclosure creates a RiskAlert. The assigned clinician acknowledges, then resolves with a note; unassigned alerts page admins, and every transition is audited."
      ],
      boundaries: [
        "Every authorization check lives in a service; a route guard is UX, not security.",
        "The WebSocket authenticates before the upgrade, and a refresh token or a pending 2FA ticket cannot open a socket.",
        "AI is advisory: it never diagnoses, never auto-escalates and never writes a safety plan.",
        "CarePlan is patient-owned; SafetyPlan is written by the patient or their clinician together and is never generated. A clinician can contribute, not rewrite the care plan.",
        "MySQL is the source of truth; Redis is transport, cache and shared limits, and losing it degrades rather than corrupts.",
        "Jobs run in-process, but claims and sentinels make replicas safe; an outage can still lose a reminder window.",
        "S3 is required for multi-replica uploads; local disk is a single-instance development choice."
      ],
      recovery: [
        "Redis down: the API reports degraded, the rate limiter falls back per process, realtime fails to boot loudly, and the client polls instead of pretending the socket is live.",
        "WebSocket drop: exponential reconnect, a thread refetch on return, and risk alerts also travel by in-app notification and email.",
        "AI failure: the circuit opens after five failures for 60 seconds; the fallback is deterministic and labelled with the reason.",
        "Refresh race: one refresh is in flight, every 401 waits on it, and a generation check prevents a stale request from replaying twice.",
        "Job crash: a failed nudge hands its claim back, the weekly report catches up per patient, and a missed tick becomes a delay rather than a loss.",
        "Schema drift: /api/health/db answers 503 with schema: drift so the deploy probe fails before traffic reaches a half-migrated database."
      ]
    },
    decisions: [
      {
        title: "Isolate realtime in its own Go service",
        context:
          "The product needs live chat, notifications and risk alerts. SSE would be simpler, and a managed broker would be less work still.",
        options: ["SSE from the API", "A managed broker", "A separate Go WebSocket hub"],
        chosen:
          "A separate Go service that authenticates before upgrade and fans out one Redis pub/sub channel.",
        why:
          "Realtime has a different failure domain and a different connection profile. A broker would put private chat and risk-alert payloads in a third party, which is a data-residency disclosure the product does not need.",
        tradeoff:
          "A second language and a second deployable; a slow socket drops events rather than blocking the hub, so chat refetches and alerts also use notification and email."
      },
      {
        title: "Make AI provenance a type",
        context:
          "The AI surfaces fall back to deterministic output when the provider fails. A plausible string looked exactly like a model answer.",
        options: ["A convention in comments", "Log the source", "A typed AiResult on every call"],
        chosen:
          "Every AI call returns data, source model or fallback, and a degradedReason; the UI renders the provenance badge.",
        why:
          "A patient or clinician reading a synthesis needs to know whether it was personalised. The compiler enforces it at every call site, and the fallback cannot be silent.",
        tradeoff:
          "Every feature pays verbosity at the boundary, and the reasons have to stay meaningful rather than becoming a taxonomy."
      },
      {
        title: "Make the risk queue a worklist",
        context:
          "A disclosure has to reach a person, not a toast that disappears. A model deciding what happens next would be both unsafe and unauditable.",
        options: ["A notification only", "A model triage score", "One queue with acknowledge and resolve"],
        chosen:
          "One RiskAlert queue for four sources, with separate acknowledge and resolve transitions, server-side priority, admin fallback and an audit row.",
        why:
          "Acknowledging is not resolving. A worklist that hides an alert when someone glances at it is the opposite of a worklist, and an assigned human is the safety property.",
        tradeoff:
          "More states, more tests and a queue that over-matches by design; the product accepts false positives to avoid a silent false negative."
      },
      {
        title: "Use UUIDv7 as the only identifier",
        context:
          "The original schema exposed sequential integers. The roadmap required UUIDv7 in every external id, and a second public id would create a mapping layer where a nested field can leak.",
        options: ["Keep integer keys", "Add a publicId beside the integer", "Make UUIDv7 the primary key"],
        chosen:
          "Every primary key is UUIDv7, every id-typed scalar is a string, and route parameters validate UUIDv7 specifically.",
        why:
          "There is no production data to preserve, so one identifier is smaller and safer than two. A numeric id is a 400, not a translated lookup.",
        tradeoff:
          "The migration is destructive and requires reseeding; the change touched 94 route parse sites and 73 client annotations."
      },
      {
        title: "Rewrite the API behind the same contract",
        context:
          "Express/Prisma was the reference implementation. A Go port could easily become a redesign of the HTTP surface.",
        options: ["Keep Express", "Big-bang Go rewrite", "Port behind the same contract"],
        chosen:
          "Build the Go API against the same routes and response shapes, keep the browser suite as the oracle, then delete server/.",
        why:
          "The Playwright journeys exercise the real client against the real stack. A green browser suite made the cutover a parity exercise, not a hope.",
        tradeoff:
          "Two runtimes during the port and a large deletion commit; the Go service carries the same 148-route surface, now with 152 tests and typed errors."
      },
      {
        title: "Treat the connection pool as a queue",
        context:
          "The local API can serve about 1,000 requests per second, but the database pool is per process and the fleet total is replicas times MaxOpen.",
        options: ["Add replicas first", "Use a bigger pool", "Measure pool waits and size from the ceiling"],
        chosen:
          "Expose the pool in metrics, make it configurable, run k6 with 5 and 20 connections, and document the fleet arithmetic.",
        why:
          "At 150 VUs the 20-connection pool cut p99 from 212 to 152 ms and wait time from 599.5 to 4 seconds without changing throughput. The host was saturated; the pool was a queue control, not a multiplier.",
        tradeoff:
          "More operational knobs and a documented ceiling; read replicas and sharding remain deliberately unbuilt until measurements justify them."
      },
      {
        title: "Make paidAt the payment boundary",
        context:
          "Therapy packages grant sessions. Checkout was read-before-create, so two concurrent requests could create two orders and a callback could grant twice.",
        options: ["A state machine", "Client idempotency keys", "A unique live-checkout claim plus paidAt"],
        chosen:
          "An entitlement is legitimate only with a verified paidAt or an explicit admin grant; PackagePurchase.liveKey holds one live checkout until settlement.",
        why:
          "The provider's confirmation is the thing that must not be forgeable. The unique claim closes the race without a distributed transaction, and the simulator is refused in production unless explicitly opted into.",
        tradeoff:
          "One live order per user and package; the real Midtrans path is tested against a fake Snap provider, not a live merchant account."
      }
    ],
    roadmap: [
      {
        date: "29 JAN 2026",
        phase: "Phase 00 · Origin",
        title: "A Next.js and Express first commit",
        summary:
          "The repository starts with a Next.js client and an Express/Prisma server: 21 files and 8,916 lines. The first product idea is already the patient journey, not a generic admin panel.",
        actions: [
          "12d8a4e new project mind ease",
          "Next.js App Router + Express 5 + Prisma",
          "Landing page, auth and doctor pages"
        ],
        decision: "Build the patient journey before the platform.",
        evidence: [
          {
            label: "First commit",
            href: "https://github.com/davinakmalyasha/MindEase/commit/12d8a4e"
          }
        ],
        status: "done"
      },
      {
        date: "31 JAN–24 FEB 2026",
        phase: "Phase 01 · First app",
        title: "Landing, auth and the first vertical slice",
        summary:
          "The first working app takes shape: backend progress, a landing page, auth and the first doctor and patient screens. The last commit of the stretch removes secrets and fixes the frontend before the July rebuild.",
        actions: [
          "1b54149 Backend Progress",
          "749e195 landing page progress",
          "a0448b5 a lot of progress",
          "65e5258 final frontend fix and remove secrets"
        ],
        decision: "Ship a vertical slice, then rebuild the API around it.",
        evidence: [
          {
            label: "Backend progress",
            href: "https://github.com/davinakmalyasha/MindEase/commit/1b54149"
          },
          {
            label: "First slice",
            href: "https://github.com/davinakmalyasha/MindEase/commit/a0448b5"
          }
        ],
        status: "done"
      },
      {
        date: "5 JUL 2026",
        phase: "Phase 02 · Typed backend",
        title: "Remove the legacy server, own the API",
        summary:
          "The old JavaScript server is deleted, the Express app becomes a testable factory with pino logging, and JWT role claims plus a typed request user replace ad-hoc auth.",
        actions: [
          "1f15505 remove legacy JavaScript server",
          "3bc98db extract testable app factory with pino",
          "660edcc JWT role claims, ban check and typed user"
        ],
        decision: "One typed API boundary instead of a growing set of route scripts.",
        evidence: [
          {
            label: "Legacy server removed",
            href: "https://github.com/davinakmalyasha/MindEase/commit/1f15505"
          },
          {
            label: "Typed auth",
            href: "https://github.com/davinakmalyasha/MindEase/commit/660edcc"
          }
        ],
        status: "done"
      },
      {
        date: "7–9 JUL 2026",
        phase: "Phase 03 · Security baseline",
        title: "CSRF, TOTP, audit and the first IDOR sweep",
        summary:
          "The security surface lands in three days: CSRF double-submit, login lockout and email verification, TOTP 2FA, an admin audit trail, HTML sanitisation, booking idempotency, role-based appointment authorization and appointment-bound reviews.",
        actions: [
          "f338fa5 CSRF double-submit protection",
          "69427fa login lockout and email verification",
          "e7c69e9 TOTP two-factor authentication",
          "d01219a admin audit log trail",
          "1d6427a role-based appointment authorization",
          "2edfd64 booking idempotency keys"
        ],
        decision: "Security belongs in the service boundary, not in a route convention.",
        evidence: [
          {
            label: "TOTP",
            href: "https://github.com/davinakmalyasha/MindEase/commit/e7c69e9"
          },
          {
            label: "IDOR protection",
            href: "https://github.com/davinakmalyasha/MindEase/commit/1d6427a"
          }
        ],
        status: "done"
      },
      {
        date: "12–15 JUL 2026",
        phase: "Phase 04 · Delivery and realtime",
        title: "Mail, AI fallbacks and a Go realtime hub",
        summary:
          "Mail delivery, AI fallbacks, timezone-safe mood streaks, a demo seed and rate-limited auth land. The realtime service becomes a Go WebSocket hub with JWT authentication and a Redis pub/sub consumer.",
        actions: [
          "c86d5b9 SMTP mailer with console fallback",
          "11f53a9 AI fallbacks when Gemini is unavailable",
          "6fbf5a4 baseline migration and demo seed",
          "f986a01 Go WebSocket hub with JWT auth",
          "8c94ceb Redis pub/sub consumer and shutdown"
        ],
        decision: "Realtime is a separate failure domain, even before the clinical surface exists.",
        evidence: [
          {
            label: "Go hub",
            href: "https://github.com/davinakmalyasha/MindEase/commit/f986a01"
          },
          {
            label: "Redis events",
            href: "https://github.com/davinakmalyasha/MindEase/commit/8c94ceb"
          }
        ],
        status: "done"
      },
      {
        date: "18–30 JUL 2026",
        phase: "Phase 05 · Client platform",
        title: "TanStack Query, i18n, booking and the dashboard",
        summary:
          "The client becomes a platform: auth context, TanStack Query, EN/ID internationalisation, dark mode, a real slot-based booking wizard, doctor directory, mood tracker, clinical briefing and notifications. Compose, CI and the first architecture docs follow.",
        actions: [
          "5097b60 auth context with session persistence",
          "9d3b03d TanStack Query data layer",
          "2801962 EN/ID internationalisation",
          "050d936 real slot-based booking wizard",
          "3355d48 compose stack and CI matrix",
          "d253369 architecture and product docs"
        ],
        decision: "The UI is the product surface, not a CRUD skin.",
        evidence: [
          {
            label: "Booking wizard",
            href: "https://github.com/davinakmalyasha/MindEase/commit/050d936"
          },
          {
            label: "Client data layer",
            href: "https://github.com/davinakmalyasha/MindEase/commit/9d3b03d"
          }
        ],
        status: "done"
      },
      {
        date: "2–22 AUG 2026",
        phase: "Phase 06 · Full platform",
        title: "v0.2.0: the whole surface in one wave",
        summary:
          "A 184-file platform wave adds the remaining features and security remediation; the realtime hub gets origin and JWT hardening; Playwright journeys land. v0.2.0 is the first release with the full patient, clinician and admin surface.",
        actions: [
          "f6aabbd full platform wave — 184 files, +14,443",
          "8f96235 realtime origin allowlist and prod JWT guard",
          "991346e Playwright booking, admin and reset journeys",
          "Tag v0.2.0"
        ],
        decision: "Release the whole product, then spend the next months making it honest.",
        evidence: [
          {
            label: "v0.2.0",
            href: "https://github.com/davinakmalyasha/MindEase/releases/tag/v0.2.0"
          },
          {
            label: "Platform wave",
            href: "https://github.com/davinakmalyasha/MindEase/commit/f6aabbd"
          }
        ],
        status: "done"
      },
      {
        date: "28 SEP–1 OCT 2026",
        phase: "Phase 07 · Clinical surface",
        title: "The risk queue, care plans and LiveKit",
        summary:
          "The clinical differentiator lands: free-text crisis triage, the SOS button and PHQ-9 item 9 in one queue, patient-owned care plans and a shared safety plan, screening trajectories, room-scoped LiveKit tokens and AI provenance.",
        actions: [
          "69cde02 triage free-text disclosures and SOS",
          "70c8ac4 care plan, safety plan and risk queue",
          "d96be3e screening trajectory",
          "d5c1e5f scoped video session tokens",
          "12886c0 client room and disclosure",
          "6d439bc AI provenance on every call"
        ],
        decision: "A disclosure is a task for a person, not a message from a bot.",
        evidence: [
          {
            label: "Risk queue",
            href: "https://github.com/davinakmalyasha/MindEase/commit/70c8ac4"
          },
          {
            label: "LiveKit tokens",
            href: "https://github.com/davinakmalyasha/MindEase/commit/d5c1e5f"
          }
        ],
        status: "done"
      },
      {
        date: "1 OCT 2026",
        phase: "Phase 08 · Audit",
        title: "Fix the product, correct the prose",
        summary:
          "A 129-test sweep and a five-way review fix privacy, safety and correctness defects: a public directory leaking bank details, a triage queue that dropped alerts, a schema that was never green, and a README that claimed things the code did not do. Three ADRs land with the fixes.",
        actions: [
          "22c3733 129 tests for the newest features",
          "e32ba60 public directory no longer returns bank details",
          "840d0fd three schema bugs and the reason the suite was never green",
          "9fd07f9 ARCHITECTURE.md and three ADRs",
          "ce95ff8 correct every README claim that is not true"
        ],
        decision: "Fix the product before polishing the story.",
        evidence: [
          {
            label: "Schema bugs",
            href: "https://github.com/davinakmalyasha/MindEase/commit/840d0fd"
          },
          {
            label: "ADRs",
            href: "https://github.com/davinakmalyasha/MindEase/commit/9fd07f9"
          }
        ],
        status: "done"
      },
      {
        date: "5–17 OCT 2026",
        phase: "Phase 09 · Identity and durability",
        title: "CSP, UUIDv7, durable claims and atomic checkout",
        summary:
          "The CSP that blocked the API is fixed, every key becomes UUIDv7, job claims come back on failure, the weekly report catches up per patient, and the live checkout claim becomes atomic.",
        actions: [
          "e3e3724 fix the CSP that blocked the API",
          "ccd74ba UUIDv7 primary keys",
          "4fe5823 failed nudge hands its claim back",
          "5e26aee a worker can own the schedule",
          "d5cd12a atomic live-checkout claim"
        ],
        decision: "Identifiers, jobs and payments are schema decisions before they are UI decisions.",
        evidence: [
          {
            label: "UUIDv7",
            href: "https://github.com/davinakmalyasha/MindEase/commit/ccd74ba"
          },
          {
            label: "Atomic checkout",
            href: "https://github.com/davinakmalyasha/MindEase/commit/d5cd12a"
          }
        ],
        status: "done"
      },
      {
        date: "18–20 OCT 2026",
        phase: "Phase 10 · Go cutover",
        title: "Express/Prisma becomes Go/chi",
        summary:
          "The Go API runs the full browser suite, then server/ is deleted in a 235-file change with 42,859 lines removed; the Go cutover itself added 37 files and 21,465 lines. The OpenAPI document is generated from the live router, S3/Sentry and mail/push are wired, and the DeepSeek provider is the only model path.",
        actions: [
          "6e91575 the backend runs in Go; e2e suite passes",
          "1629ab6 server/ is gone; 235 files changed",
          "239052c DeepSeek V4.1 Flash provider",
          "b4b437c S3 uploads and Sentry capture",
          "af7eab3 OpenAPI generated from the router"
        ],
        decision: "Same contract, new runtime; the browser suite is the oracle.",
        evidence: [
          {
            label: "Go cutover",
            href: "https://github.com/davinakmalyasha/MindEase/commit/6e91575"
          },
          {
            label: "server/ deleted",
            href: "https://github.com/davinakmalyasha/MindEase/commit/1629ab6"
          }
        ],
        status: "done"
      },
      {
        date: "22–24 OCT 2026",
        phase: "Phase 11 · Measurement",
        title: "Pools, metrics and v0.5.0",
        summary:
          "The API gets a configurable MySQL pool, private Prometheus metrics, pprof, a 45-second deadline and k6 load scripts. The 50/150-VU runs and the 5-vs-20 connection experiment become the scaling evidence; v0.5.0 ships with the demo recording.",
        actions: [
          "7f3d73a bounded pools, private metrics and measured load",
          "67c7542 cover reminder hand-back and weekly catch-up",
          "d568782 v0.5.0",
          "207733a recorded product tour"
        ],
        decision: "Measure the pool, not the marketing claim.",
        evidence: [
          {
            label: "v0.5.0",
            href: "https://github.com/davinakmalyasha/MindEase/releases/tag/v0.5.0"
          },
          {
            label: "Performance record",
            href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/performance.md"
          }
        ],
        status: "done"
      },
      {
        date: "28 OCT 2026",
        phase: "Phase 12 · Final sweep",
        title: "v0.5.2: safety, privacy and honesty",
        summary:
          "A five-way review closes the unassigned-disclosure hole, stops public profiles leaking reviewer identity, makes delivery receipts honest, fixes the TOTP step and CD, and leaves the repository with the review closed. v0.5.2 is the last sweep before the copilot.",
        actions: [
          "8a59eba close unassigned-disclosure, review and video holes",
          "d51fbed docs truth pass, TOTP step and CD repair",
          "93c8186 chore(release): 0.5.2",
          "Tag v0.5.2"
        ],
        decision: "Safety, privacy and honesty before another feature.",
        evidence: [
          {
            label: "v0.5.2",
            href: "https://github.com/davinakmalyasha/MindEase/releases/tag/v0.5.2"
          },
          {
            label: "Safety fixes",
            href: "https://github.com/davinakmalyasha/MindEase/commit/8a59eba"
          }
        ],
        status: "done"
      },
      {
        date: "30–31 OCT 2026",
        phase: "Phase 13 · Copilot and payments",
        title: "v0.6.1: a copilot that drafts, and a real payment path",
        summary:
          "The clinician copilot returns ephemeral prep bullets with citations and an insufficient-data flag. The hardening matrix covers payment outcomes, join/ICS/reschedule and jobs; the Midtrans path is exercised end to end; v0.6.0 and v0.6.1 ship.",
        actions: [
          "c55f7ea clinician copilot drafts with grounding",
          "b5f1b85 risk-queue matrix, payment outcomes and jobs",
          "d691c3f live Midtrans path end to end",
          "a206ca2 v0.6.0; aa97cda v0.6.1"
        ],
        decision: "The copilot drafts; it never decides, never diagnoses and never pages.",
        evidence: [
          {
            label: "v0.6.1",
            href: "https://github.com/davinakmalyasha/MindEase/releases/tag/v0.6.1"
          },
          {
            label: "Copilot ADR",
            href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/adr/0005-copilot-drafts.md"
          }
        ],
        status: "done"
      },
      {
        date: "1–2 NOV 2026",
        phase: "Phase 14 · Sweep",
        title: "Keyset pagination, UNION ALL and a green browser suite",
        summary:
          "The measured sweep fixes the list endpoints: keyset cursors for reviews, UNION ALL over composite indexes for message threads and conversations, batched appointment includes, one pagination contract and cached directory pages. npm scripts replace the Makefile and the Playwright journeys become rerunnable.",
        actions: [
          "b2218eb keyset cursor for the review list",
          "384d56d message thread as UNION ALL",
          "0de2572 conversation list on per-direction indexes",
          "9adbba0 npm scripts replace the Makefile",
          "394d25e make the journeys pass on a rerunnable stack"
        ],
        decision: "Fix the query and the gate in the same change.",
        evidence: [
          {
            label: "Message UNION ALL",
            href: "https://github.com/davinakmalyasha/MindEase/commit/384d56d"
          },
          {
            label: "Rerunnable e2e",
            href: "https://github.com/davinakmalyasha/MindEase/commit/394d25e"
          }
        ],
        status: "done"
      },
      {
        date: "3 NOV 2026",
        phase: "Phase 15 · Ease agent",
        title: "Ease becomes a real ADK v2 agent",
        summary:
          "The custom tool loop is replaced by Google ADK v2: one LlmAgent on DeepSeek V4.1 Flash, four scoped tools (memory search/get/note and doctor search), streaming thinking/tool states, and a browser journey that covers the support chat.",
        actions: [
          "50735cd memory and doctor-search tools with streaming",
          "413a125 real Go ADK v2 agent; delete custom loop",
          "b70b955 premium support chat with tool states",
          "a3c6b1c Journey 11 covers the support agent"
        ],
        decision: "One agent with four scoped tools, not a home-grown loop with unbounded tools.",
        evidence: [
          {
            label: "ADK agent",
            href: "https://github.com/davinakmalyasha/MindEase/commit/413a125"
          },
          {
            label: "Agent journey",
            href: "https://github.com/davinakmalyasha/MindEase/commit/a3c6b1c"
          }
        ],
        status: "done"
      },
      {
        date: "3 NOV 2026",
        phase: "Phase 16 · Provider",
        title: "OpenCode Go and DeepSeek V4.1 Flash",
        summary:
          "The model provider moves to OpenCode Go's OpenAI-compatible gateway, the session header is sent, and the local key placement is documented. Every AI surface reports model or fallback through the same typed result.",
        actions: [
          "fb4ebb2 use OpenCode Go with DeepSeek V4.1 Flash",
          "b48d021 send x-opencode-session",
          "4aad2d6 document local key placement"
        ],
        decision: "One OpenAI-compatible provider behind the existing provenance boundary.",
        evidence: [
          {
            label: "Provider switch",
            href: "https://github.com/davinakmalyasha/MindEase/commit/fb4ebb2"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 17 · Final",
        title: "Docs refresh and the last fallback fixes",
        summary:
          "The README gets a plain-language top, stale numbers are corrected, and the support fallbacks route psychologist questions to doctor search and save please-remember forms. The repository ends at 471 commits with the numbers gate green.",
        actions: [
          "a93d8b6 plain-language README and refreshed visuals",
          "8ae8ff3 trim the docs and delink the rest",
          "39d7ae2 fallback saves please-remember forms",
          "66dc5b9 fallback routes psychologist questions",
          "151a407 final dependency bump"
        ],
        decision: "The prose is part of the build; it is checked against the tree.",
        evidence: [
          {
            label: "README refresh",
            href: "https://github.com/davinakmalyasha/MindEase/commit/a93d8b6"
          },
          {
            label: "Fallback fix",
            href: "https://github.com/davinakmalyasha/MindEase/commit/39d7ae2"
          }
        ],
        status: "done"
      }
    ],
    optimizationTitle: "Proof of optimization",
    optimizationDescription:
      "Load, pool and plan evidence from the running stack, plus the test surface that keeps the claims honest.",
    optimizationTables: [
      {
        title: "Load profile · k6 mixed reads",
        description:
          "Four requests per iteration against a seeded stack; API, MySQL, Redis and k6 shared one 4-core laptop. Every run had zero failed requests and 100% checks.",
        columns: ["Run", "Throughput", "p95 / p99", "Pool waits"],
        rows: [
          {
            label: "50 VUs · 20 conn",
            values: ["448 req/s", "12.0 / 27.7 ms", "69"]
          },
          {
            label: "50 VUs · 5 conn",
            values: ["445 req/s", "11.8 / 25.6 ms", "584"]
          },
          {
            label: "150 VUs · 20 conn",
            values: ["1,024 req/s", "89.0 / 152.4 ms", "1,034"],
            emphasis: true
          },
          {
            label: "150 VUs · 5 conn",
            values: ["1,012 req/s", "96.5 / 212.0 ms", "61,002"]
          }
        ],
        footnote:
          "Per-process pool waits. The 5-connection process had served the 50-VU run first, so its 150-VU row uses the delta. At about 1,000 req/s the host was saturated; this is a comparative result, not a capacity guarantee.",
        emphasisLast: false
      },
      {
        title: "Query-support indexes · plan shape",
        description:
          "Every index came from reading the where/orderBy against the schema, then checking the plan. No timing claim here; the migration comments record the problem each index removes.",
        columns: ["Path", "Before", "After"],
        rows: [
          {
            label: "Admin appointments",
            values: ["full sort + count", "(appointmentDate, startTime)"]
          },
          {
            label: "Reminder / check-in jobs",
            values: ["NULL-block scan", "(status, reminderSentAt, appointmentDate)"]
          },
          {
            label: "Message thread keyset",
            values: ["whole-thread filesort", "(senderId, receiverId, id) + reverse"]
          },
          {
            label: "Conversation list",
            values: ["gather + sort every poll", "(senderId, createdAt) + receiver leg"]
          },
          {
            label: "Admin users",
            values: ["full scan + filesort", "(role, createdAt)"]
          },
          {
            label: "Notifications",
            values: ["filesort on ties", "(userId, createdAt, id)"]
          }
        ],
        footnote:
          "From 20260930000000_query_support_indexes and 20261103000000_message_receiver_createdat. The timings in this repository are the load profile above; the index work is evidenced by the plan shape and the migration comments.",
        emphasisLast: false
      },
      {
        title: "Verification surface · four suites",
        description:
          "Counts are produced by npm run numbers and checked by scripts/check-numbers.js, so a stale number fails the build.",
        columns: ["Suite", "Count", "Coverage / role"],
        rows: [
          {
            label: "Go API",
            values: ["152 tests", "32.9% statements"],
            emphasis: true
          },
          {
            label: "Go realtime",
            values: ["32 tests", "62.2% statements"]
          },
          {
            label: "Client",
            values: ["52 tests", "75.6% branches / 69.27% functions"]
          },
          {
            label: "Playwright",
            values: ["14 tests / 12 journeys", "no coverage claim"]
          },
          {
            label: "Static gates",
            values: ["10 scripts", "self-tested; fail the build"]
          }
        ],
        footnote:
          "Go coverage is statement-only; Vitest reports statements/branches/functions/lines; Playwright has no instrumentation. Client floors are 2/75/69/2 and may only rise. The e2e suite is a required Docker job.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "A disclosure becomes a named task",
        detail:
          "PHQ-9 item 9, the SOS button, crisis wording in a message and a sustained mood decline all land in one RiskAlert queue. Acknowledge and resolve are separate, priority is server-side, unassigned alerts page admins, and every transition is audited."
      },
      {
        title: "AI with provenance, not vibes",
        detail:
          "Every AI surface returns AiResult with model or fallback and a degradedReason; the support agent runs on ADK v2 with four scoped tools (memory search/get/note and doctor search). A circuit breaker opens after five failures, and crisis text never reaches the model."
      },
      {
        title: "Three services, replica-safe",
        detail:
          "JWT sessions, Redis rate limits, claim-based jobs, a separate realtime hub and S3 uploads are the replica contract. A two-process k6 run accepted sessions minted by the other process: 153/153 checks, p95 95.6 ms."
      },
      {
        title: "Measured throughput",
        detail:
          "448 req/s at 50 VUs (p95 12 ms) and 1,024 req/s at 150 VUs (p95 89 ms), with zero failures. At 150 VUs the 20-connection pool cut p99 from 212 to 152 ms and wait time from 599.5 to 4 seconds."
      },
      {
        title: "A rewrite with a browser oracle",
        detail:
          "Express/Prisma became Go/chi without changing the 148-route contract. The cutover added 37 files and 21,465 lines; retiring server/ changed 235 files and removed 42,859 lines. The browser suite stayed green."
      },
      {
        title: "Honest boundaries",
        detail:
          "The repository is not deployed, has no live payment gateway, runs its jobs in-process and uses keyword triage rather than a model. Those gaps are named in the README and the ADRs instead of hidden behind a demo."
      }
    ],
    learnings: [
      "A safety feature is a worklist with transitions, not a notification. The difference between saw it and dealt with it is the whole product.",
      "AI provenance has to be a type. A convention or a log entry is not a disclosure to the person reading the answer.",
      "Separate the realtime failure domain, but keep the data boundary: a third-party broker would have moved private chat and risk alerts off the infrastructure.",
      "A rewrite is safe when the browser suite is the oracle and the HTTP contract is fixed. The Go port was a parity exercise, not a redesign.",
      "Patient ownership belongs in the schema. A care plan that a clinician can rewrite is not the patient's document; a safety plan is shared, but it is never generated.",
      "Pool waits and p99 are the measurement. Throughput alone hides the queue that makes a slow request slow.",
      "Honest limitations are part of the product. Not deployed, no live gateway and keyword triage are decisions, not omissions."
    ],
    nextSteps: [
      "Deploy the three services: Railway for the Go API and realtime hub, Vercel for Next.js, managed MySQL/Redis, S3, LiveKit and real SMTP.",
      "Point the payment abstraction at a real Midtrans merchant account; the simulator stays local-only.",
      "Move the scheduled jobs to an external scheduler or durable queue; the claims are already written for it.",
      "Add a read replica only when the measured read ratio justifies it, and keep read-your-writes on the primary.",
      "Raise Go handler coverage and add the concurrent backup-code CAS test; the browser suite is not coverage.",
      "Keep auto-escalation out. A match prompting a human is the product decision, not a missing integration."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/MindEase"
      },
      {
        label: "Architecture reference",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/ARCHITECTURE.md"
      },
      {
        label: "Security model",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/security.md"
      },
      {
        label: "AI provenance ADR",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/adr/0002-ai-provenance.md"
      },
      {
        label: "Realtime ADR",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/adr/0001-realtime-transport.md"
      },
      {
        label: "Data model",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/data-model.md"
      },
      {
        label: "Performance record",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/performance.md"
      },
      {
        label: "Testing and gates",
        href: "https://github.com/davinakmalyasha/MindEase/blob/main/docs/testing.md"
      },
      {
        label: "v0.6.1 release",
        href: "https://github.com/davinakmalyasha/MindEase/releases/tag/v0.6.1"
      },
      {
        label: "First commit",
        href: "https://github.com/davinakmalyasha/MindEase/commit/12d8a4e"
      },
      {
        label: "Go cutover",
        href: "https://github.com/davinakmalyasha/MindEase/commit/6e91575"
      },
      {
        label: "471-commit history",
        href: "https://github.com/davinakmalyasha/MindEase/commits/main"
      }
    ]
  },
  {
    id: 4,
    title: "HRAgents — Audit-Grade HR Cockpit",
    category: "HR Tech & Local-First Desktop",
    year: "2026",
    num: "04",
    status: "Development",
    description:
      "Local-first HR cockpit: Tauri/Rust/SQLCipher, deterministic hiring and payroll, a hash-chained audit log and a named human at every consequential gate.",
    tagline:
      "A virtual HR team for the department of one — models extract, code decides, and a named human keeps every decision that matters.",
    techStack: [
      "Rust 2024",
      "Tauri 2.12",
      "SQLite 3.54",
      "SQLCipher",
      "React 19",
      "TypeScript 7",
      "Vite 8",
      "TanStack Query",
      "Tailwind CSS 4",
      "rig 0.46",
      "DeepSeek",
      "Windows NSIS"
    ],
    images: [
      "/imgOrIcon/projects/hragents/hragents-cover.svg",
      "/imgOrIcon/projects/hragents/hragents-today.png",
      "/imgOrIcon/projects/hragents/hragents-hire.png",
      "/imgOrIcon/projects/hragents/hragents-ask.png",
      "/imgOrIcon/projects/hragents/hragents-reports.png",
      "/imgOrIcon/projects/hragents/hragents-architecture.svg"
    ],
    imageCaptions: [
      "The HRAgents mark. One window, one encrypted file, no server.",
      "Today: the attention-first queue — payroll sign-off, contract expiry, a gated rejection and the audit receipt behind each decision.",
      "Hire: a candidate case file with encrypted CV extraction, verbatim evidence, a deterministic 81.0 score and a gated rejection path.",
      "Ask: local policy answers with citations. A provider can paraphrase, but it cannot change the citation or decide anything.",
      "Reports: read-only headcount, payroll cost, leave and hiring funnel views over the same record HR already sees.",
      "One window, one encrypted file. Tauri links the Rust core in-process; SQLCipher holds the company; the model is optional and never decides."
    ],
    galleryTitle: "Inside the cockpit",
    galleryDescription: "The attention queue, the hiring case file, the policy assistant and the encrypted record. Screens from the UI's browser preview with seeded demo data.",
    linkGithub: "https://github.com/davinakmalyasha/HRAgents",
    linkDemo: "",
    role: "Creator & Maintainer",
    timeline: "Sep — Nov 2026",
    overview:
      "HRAgents is a local-first HR cockpit for the HR department of one. It runs as a Tauri 2.12 desktop app with a Rust 2024 core and one SQLCipher-encrypted SQLite file per company. Agents read CVs and documents, extract evidence and draft text; deterministic Rust code scores, calculates and decides; a named operator gates every consequential act. There is no server, no cloud account, no telemetry and no payment execution.",
    context: [
      "HRAgents is a local-first HR cockpit for the HR department of one. It runs as a Tauri 2.12 desktop app with a Rust 2024 core and one SQLCipher-encrypted SQLite file per company. Agents read CVs and documents, extract evidence and draft text; deterministic Rust code scores, calculates and decides; a named operator gates every consequential act. There is no server, no cloud account, no telemetry and no payment execution.",
      "It began on 12 September 2026 as a Python/FastAPI + Postgres web product. In eight days it shipped 19 tagged releases (v0.1.0–v0.19.0), adding MCP, connectors, credentials, compliance, payroll, evals and a landing page. The product was broad but server-shaped: a web app, a database, Redis, MinIO, a worker and a deployment story that did not fit a one-person HR buyer. On 1 November the direction was locked to desktop; on 4 November Gate 5 deleted the Python server — a 555-file cut, 544 files deleted and 113,845 lines removed — and froze its parity corpus as test-only evidence.",
      "The desktop build is Tauri 2.12 with Rust 2024, React 19 and one SQLCipher SQLite file per company. The Rust core runs in-process behind 209 typed Tauri commands; there is no HTTP port, no Python sidecar and no shell tool. The password unwraps a vault key, the vault key unwraps the data key, and a 64-hex recovery key is the break-glass path. The audit log is SHA-256 hash-chained and anchored with an HMAC sidecar; the app locks by dropping the key and closing the database.",
      "The current tree is v0.1.0, schema v15, eight surfaces and five Rust crates plus the Tauri shell. The UI is 438.13 kB initial (135.28 kB gzip) and the NSIS installer is 7.82 MiB. A packaged drill upgraded a real v10 fixture to v12, backed it up, locked and unlocked it, and restored it. The build is unsigned and has no auto-update or telemetry; payroll is prepare/verify/export only; the demo statutory tables still need an accountant. The repository says all of that out loud."
    ],
    scope: [
      "Hiring: jobs, candidate case file, encrypted CV/PDF/DOCX/TXT extraction, deterministic four-dimension score, evidence, consent, gated rejection, scheduling, offers, encrypted offer-letter PDF, typed acceptance and feedback.",
      "People and leave: directory, employee edit/exit, onboarding, contracts, effective-dated compensation, leave types and balances, leave calendar, growth cycles, offboarding and document vault.",
      "Payroll: monthly, THR and final runs with BPJS, PPh 21, PTKP and overtime tables; anomalies, additions/deductions, staff loans, sign-off, payslips, XLSX review packet and annual 1721-A1 review.",
      "Attendance and reporting: shifts, check-ins, monthly summaries feeding overtime; headcount, hiring funnel, leave recap, payroll cost and org tree.",
      "Ask and settings: local policy answers with citations, optional model paraphrase that cannot change citations, company and operator management, audit chain, backup/recovery, compliance and rate tables.",
      "Desktop and security: Tauri/Rust in-process, 209 commands, SQLCipher, Argon2id/ChaCha20-Poly1305 vault, 64-hex recovery, audit anchor, per-user NSIS installer, no server and no telemetry.",
      "Verification: Rust workspace, UI unit tests, Playwright preview/packaged paths, an NSIS v10→v12 drill, a frozen Python parity corpus and an implementation-status document."
    ],
    constraints: [
      "Solo build: product, Rust core, schema, UI, security model, installer, docs and release drill.",
      "Sensitive HR data: salaries, NPWP numbers, identity documents and leave reasons; encryption at rest, local-only storage and no telemetry.",
      "One company per install, one `hr_operator` role and one to three local accounts; no employee, manager, finance or candidate login.",
      "No server, no HTTP listener, no CORS, no Python sidecar and no shell tool anywhere in product code.",
      "Agents extract and communicate only; no auto-rejection, no payment execution, no auto-send and no model-chosen approval.",
      "Windows-first free edition: per-user NSIS installer, unsigned build, no auto-update, WebView2 dependency.",
      "The Python parity oracle is test-only; it must never ship and was deleted at Gate 5 after the corpus froze.",
      "Statutory payload tables need an accountant; the demo tables are illustrative and payroll refuses to compute without verified rates."
    ],
    challenges: [
      "Letting agents read unstructured HR material without letting a model decide a person's outcome.",
      "Turning a server stack into one encrypted local file without losing auditability or recovery.",
      "Making key custody real: password-bound vault, recovery key, rotation, real lock and portable backups.",
      "Keeping payroll exact in integer sen across BPJS, PPh 21, THR, overtime and final settlement.",
      "Shipping a desktop app without admin rights, a signing certificate or an update server.",
      "Proving what is built versus planned when the product has a long, honest list of partials."
    ],
    solutions: [
      "Agents extract verbatim evidence or draft text; deterministic Rust code computes the score, payroll and policy; a named human approves rejection, sign-off, erasure and rate verification; no shell surface exists.",
      "Tauri links the Rust core in-process and exposes 209 typed commands; SQLCipher holds one file; typed IPC replaces localhost HTTP; the Python oracle is frozen outside the installer.",
      "Argon2id derives a KEK that unwraps VK; VK unwraps DK; ChaCha20-Poly1305 protects both; a 64-hex recovery key opens the database; lock drops every key and closes the connection.",
      "Money is `i64` sen with explicit rounding; a 1,000-line parity corpus compares the Rust core to Python; rate tables are operator-entered and verified, and payroll exports an XLSX review packet instead of paying.",
      "A per-user NSIS installer, WebView2 packaged smoke, backup/restore set and a recorded v10→v12 drill; the build is explicitly unsigned with no updater.",
      "An implementation-status file records what the UI can reach, what tests prove and what remains; the case study repeats the same boundaries instead of smoothing them over."
    ],
    highlights: [
      { label: "Commits", value: "449", note: "Sep → Nov 2026" },
      { label: "Tauri commands", value: "209", note: "typed IPC" },
      { label: "Surfaces", value: "8", note: "one window" },
      { label: "Installer", value: "7.82 MiB", note: "per-user NSIS" }
    ],
    architecture: {
      summary:
        "HRAgents is one Tauri 2.12 window with the Rust core linked in-process. React 19 talks through 209 typed commands generated by tauri-specta; there is no localhost HTTP server, no Python sidecar, no shell tool and no telemetry. The core owns deterministic hiring scores, payroll arithmetic, people/leave/compliance, the SHA-256 audit chain and the human gates. SQLCipher encrypts one SQLite file per company; a password-bound vault unwraps the data key and a 64-hex recovery key is the break-glass path. Agents can extract evidence or draft text, but they cannot score, approve, reject, pay or execute a command. The frozen Python parity corpus is test-only.",
      diagram: "/imgOrIcon/projects/hragents/hragents-architecture.svg",
      components: [
        {
          name: "Tauri shell + React UI",
          tech: "apps/desktop · Tauri 2.12 · React 19 · Vite 8",
          role: "One window with eight surfaces: Today, Hire, People, Pay, Attendance, Reports, Ask and Settings. Reauth freshness, lock, i18n and WebView2 packaging live here."
        },
        {
          name: "Typed IPC",
          tech: "tauri-specta · 209 commands · SessionGuard",
          role: "Generated TypeScript bindings, tagged errors, no HTTP port or CORS. The Rust side injects the session; an actor id in a request body is a deserialization error."
        },
        {
          name: "Rust core",
          tech: "hragents-core · hragents-ipc · 5 crates",
          role: "Deterministic hiring scores, payroll, policy, approvals, people/leave/compliance, money in i64 sen and the SHA-256 audit chain. Commands carry the IPC shape; services carry every check."
        },
        {
          name: "SQLCipher store",
          tech: "hragents-store · SQLite 3.54 · schema v15",
          role: "One encrypted file per company, WAL, STRICT tables, one writer and pooled readers, forward migrations with a pre-migration backup and append-only audit triggers."
        },
        {
          name: "Key vault and backup",
          tech: "Argon2id · ChaCha20-Poly1305 · .hrbackup",
          role: "Password unwraps VK, VK unwraps DK, DK opens SQLCipher; a 64-hex recovery key rebuilds the vault; backup sets carry the database, documents, wrapped keys and a manifest."
        },
        {
          name: "Agents",
          tech: "hragents-agents · rig 0.46 · OpenCode Go",
          role: "Offline keyword extraction by default; optional DeepSeek V4.1 Flash returns verbatim evidence only. Deterministic code validates quotes and scores them; there is no shell or write tool."
        },
        {
          name: "Parity and verification",
          tech: "parity/ · Rust tests · Playwright · NSIS drill",
          role: "The frozen Python corpus proves scoring and payroll parity outside the installer. UI, preview and packaged WebView2 paths, plus a real v10→v12 installer drill, cover the release."
        }
      ],
      flow: [
        "The operator launches the Tauri window. The database is still locked; `keys.json` is present but contains no plaintext secret.",
        "The password is stretched with Argon2id; the derived KEK unwraps VK, VK unwraps DK, and SQLCipher opens the company file.",
        "The React UI calls a generated typed command. SessionGuard supplies the actor; an injected actor id is rejected before the service runs.",
        "A consequential command requires Session<Fresh> (reauth within five minutes). The service checks the human gate and writes the domain change.",
        "Deterministic code computes the score, payroll or policy outcome. Money is i64 sen; every rounding point is explicit.",
        "SQLite has one writer; the audit trigger appends the SHA-256 receipt in the same transaction where the path is atomic. Readers use pooled read-only connections.",
        "Lock drops DK, VK and the document key, closes SQLCipher and fails reads closed. The 12-hour session cap is the hard ceiling.",
        "Backup writes the database, documents, wrapped key vault and manifest; restore snapshots the current state, rebases paths and verifies integrity before reopening."
      ],
      boundaries: [
        "No HTTP listener, port, CORS or Python sidecar; the Rust core is linked in-process behind typed IPC.",
        "Agents extract or draft only. They cannot score, approve, reject, pay, erase or run a command.",
        "No auto-rejection above the merit floor, no payment execution, no bank file, no auto-send and no telemetry.",
        "One company per install, one `hr_operator` role, one to three local accounts; no employee or candidate login.",
        "SQLCipher is mandatory; the database key lives in memory only while unlocked, and the recovery key is the break-glass path.",
        "The Python parity corpus is test data, never a runtime; the installer contains no interpreter or Python tree.",
        "A model is optional; its key stays outside the app, and provider output must be verbatim evidence that code validates."
      ],
      recovery: [
        "Wrong password: the vault fails before SQLCipher opens; there is no partial database session.",
        "Forgotten password with the recovery key: open the database, set a new password, create a new VK and rewrite the vault.",
        "Lost `keys.json`: the recovery key opens the data; the vault is rebuilt and other operators re-enroll.",
        "Lock or session expiry: keys are dropped, the database closes and every read fails until reauthentication.",
        "Corrupt or replaced database: restore a backup set, take a pre-restore snapshot, rebase paths and run integrity checks.",
        "Audit truncation: the HMAC sidecar catches a shortened chain after restart; deleting the sidecar still looks like a first run and is a known gap."
      ]
    },
    decisions: [
      {
        title: "Link the Rust core in-process, not a server",
        context:
          "The Python product shipped an API, Postgres, Redis, MinIO, a worker and a deployment story. A desktop app could have kept a localhost server, an Electron shell or a Python sidecar.",
        options: ["Electron + localhost API", "Tauri + Python sidecar", "Tauri + in-process Rust core"],
        chosen:
          "Tauri 2.12 with the Rust core linked into the process and typed IPC through tauri-specta.",
        why:
          "No port, CORS, loopback token, firewall prompt or second runtime. The command list is the reviewed contract, and one build owns the domain and the UI.",
        tradeoff:
          "No curl or OpenAPI to debug against; every command change regenerates bindings, and debugging spans WebView2 and Rust."
      },
      {
        title: "Put the company in one encrypted file",
        context:
          "The web product assumed Postgres, Redis, MinIO and a server. The desktop buyer has one laptop, one company and no administrator.",
        options: ["Embedded Postgres", "SQLite unencrypted", "SQLCipher SQLite"],
        chosen:
          "One SQLCipher SQLite file per company, one writer and pooled readers, with forward-only migrations and a pre-migration backup.",
        why:
          "Backup is a checkpoint plus the online backup API, there is no server to operate, and the file is useless without the password or recovery key.",
        tradeoff:
          "A single file is a single point of failure; a writer serialises writes; OneDrive/SMB locking is refused; there is no point-in-time recovery."
      },
      {
        title: "Agents extract; code decides; humans gate",
        context:
          "An LLM screening CVs reproduces bias, drifts between runs and cannot explain a number. Hiring is a high-risk decision under the EU AI Act and GDPR Article 22.",
        options: ["Model ranks candidates", "Model extracts, code scores", "Human-only review"],
        chosen:
          "The model returns verbatim evidence only; Rust validates the quotes and computes a deterministic four-dimension score; a named human gates rejection, sign-off and erasure.",
        why:
          "The same input scores the same, every component cites evidence, and the model cannot quietly become the decision-maker.",
        tradeoff:
          "Less impressive automation than an end-to-end model; recall depends on extraction quality, and the human gates cost time by design."
      },
      {
        title: "No shell tools, ever",
        context:
          "A prompt injection in a CV becomes arbitrary code execution if an agent can run commands. Tool use is also the hardest action to audit.",
        options: ["General shell tool", "MCP shell bridge", "Closed typed tools only"],
        chosen:
          "A closed set of typed, least-privilege tools. There is no `run_command`, no file-write tool and no generic HTTP tool in product code or MCP catalogs.",
        why:
          "The blast radius is bounded before the model runs. Anything the product must do becomes an explicit, testable command that lands on the audit chain.",
        tradeoff:
          "Some automation ideas are simply off the table; every new capability needs a tool shape, a permission and a test."
      },
      {
        title: "One company, one role, named operators",
        context:
          "A role matrix in a one-to-three-person HR team is configured once, wrongly, and then trusted. The real control is an unlocked session plus fresh reauthentication.",
        options: ["RBAC matrix", "One admin + one user", "One `hr_operator` role"],
        chosen:
          "One company per install, one role, one to three local accounts; every audit row names the operator and every consequential command needs Session<Fresh>.",
        why:
          "No permission matrix to misconfigure; the audit chain and reauthentication carry the weight, and the last active operator cannot be disabled.",
        tradeoff:
          "Every operator can do everything; insider risk is bounded by audit rather than authorization. Segregation of duties is a server-edition conversation."
      },
      {
        title: "Bind the data key to the password",
        context:
          "The first desktop build wrapped a random key with Windows DPAPI and opened the database before login. A copied key file plus database decrypted without the password.",
        options: ["Keep DPAPI key file", "Password-derived SQLCipher key", "Password-wrapped vault key with recoverable data key"],
        chosen:
          "Argon2id derives a KEK; the KEK unwraps VK; VK unwraps DK; DK opens SQLCipher. A 64-hex recovery key is the break-glass path.",
        why:
          "The password protects the data, backups are portable with the same password, and a forgotten password has a real recovery path without re-encrypting the database.",
        tradeoff:
          "Launch needs a password or recovery key; losing both is permanent data loss; background jobs cannot run while locked."
      },
      {
        title: "Use Python as a parity oracle, then delete it",
        context:
          "The Python server defined today's behaviour and carried roughly 2,200 tests. A big-bang Rust rewrite would have discarded the only reference.",
        options: ["Big-bang Rust", "Keep Python sidecar", "Freeze a parity corpus, port, delete"],
        chosen:
          "Export scoring and payroll cases from Python, replay them through the real Rust core, freeze the corpus at Gate 5 and delete the server.",
        why:
          "Every port had an objective target, and the installer never carried a second runtime. The corpus remains test data after the old product is gone.",
        tradeoff:
          "Two toolchains stayed green until the cut; the corpus is frozen by policy; deleting Python waited for evidence, not a date."
      }
    ],
    roadmap: [
      {
        date: "12 SEP 2026",
        phase: "Phase 00 · Origin",
        title: "Initial public snapshot",
        summary:
          "The repository starts with the Python/FastAPI + Postgres server, hardened CI and community docs. Durable persistence, department packs, permissions and tenant-scoped RLS are the first real slices.",
        actions: [
          "b52e876 initial public snapshot",
          "6f2019c repo infrastructure and hardened CI",
          "6edb707 durable persistence and pipeline seam",
          "cc43e21 department packs and permission enforcement",
          "11acd5b tenant_id and forced row-level security"
        ],
        decision: "Start with the data and permission spine, not a dashboard.",
        evidence: [
          {
            label: "First commit",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/b52e876"
          },
          {
            label: "Persistence",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/6edb707"
          }
        ],
        status: "done"
      },
      {
        date: "12–13 SEP 2026",
        phase: "Phase 01 · Web platform",
        title: "Ask HR, workspaces and the dashboard",
        summary:
          "The web product takes shape: front-door routing, Ask HR with citations, workspace-scoped tools, the app shell, a hiring pipeline board and a named-reviewer sign-off queue.",
        actions: [
          "66be43a front-door routing and Ask HR chat",
          "4402f95 workspace-scoped tools and handoff queue",
          "496d862 dashboard scaffold with design tokens",
          "693604c hiring pipeline board",
          "d8791a0 HITL review queue with audit receipts"
        ],
        decision: "One case file per candidate, and every review names a human.",
        evidence: [
          {
            label: "Ask HR",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/66be43a"
          },
          {
            label: "HITL queue",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/d8791a0"
          }
        ],
        status: "done"
      },
      {
        date: "13 SEP 2026",
        phase: "Phase 02 · Hiring surface",
        title: "PWA, CSV intake and the candidate case file",
        summary:
          "The hiring surface gains a PWA offline shell, batch CSV import with CV uploads, evidence views and the first guarded stage transitions.",
        actions: [
          "d46028e PWA offline shell and CSV batch import",
          "0891241 score evidence on evaluation views",
          "0b1d850 candidate communication behind decisions",
          "caf05de manual stage moves behind named humans"
        ],
        decision: "The candidate record must carry its evidence, not just a stage.",
        evidence: [
          {
            label: "PWA + CSV",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/d46028e"
          },
          {
            label: "Evidence",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/0891241"
          }
        ],
        status: "done"
      },
      {
        date: "22–23 SEP 2026",
        phase: "Phase 03 · Gated workflow",
        title: "Scheduling, offers and messaging",
        summary:
          "Scheduling proposals, offer records, messaging ports and the outbox dispatcher land behind the shared approval engine. A candidate reply can be ingested without letting a model act.",
        actions: [
          "e111336 interview scheduling with policy gates",
          "f8397e0 full offer records behind approval",
          "ad056c5 SMTP and IMAP transport ports",
          "eae546d outbox dispatcher and reply ingestion"
        ],
        decision: "Communication is an audited act, not an automatic side effect.",
        evidence: [
          {
            label: "Offer records",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/f8397e0"
          },
          {
            label: "Outbox",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/eae546d"
          }
        ],
        status: "done"
      },
      {
        date: "23–24 OCT 2026",
        phase: "Phase 04 · Python releases",
        title: "v0.1.0–v0.4.0: the web product ships",
        summary:
          "The Python line begins shipping tagged releases: scoring, credentials, evals, providers and a landing page. The web product is real, but it is still a server deployment.",
        actions: [
          "Tag hr-agents-v0.1.0",
          "0201652 tenure is not role fit",
          "8397e7b operator-verified credential registries",
          "4e85546 fairness pairs, not two cases",
          "Tag hr-agents-v0.4.0"
        ],
        decision: "Ship the evidence and provider boundaries before adding more surfaces.",
        evidence: [
          {
            label: "v0.1.0 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.1.0"
          },
          {
            label: "v0.4.0 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.4.0"
          }
        ],
        status: "done"
      },
      {
        date: "25 OCT 2026",
        phase: "Phase 05 · Compliance and proof",
        title: "v0.5.0–v0.6.0: compliance, observability and a landing page",
        summary:
          "Credential registries, purge journaling, governance export, observability and upload scanning land. A static landing page says what the product refuses to do.",
        actions: [
          "69bcd49 credential registry import and verify",
          "effa533 token cost and work tracing",
          "11fe26c upload scanning and rotation runbook",
          "9e11d43 landing page for the web product"
        ],
        decision: "Compliance and observability are product surfaces, not internal chores.",
        evidence: [
          {
            label: "v0.5.0 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.5.0"
          },
          {
            label: "v0.6.0 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.6.0"
          }
        ],
        status: "done"
      },
      {
        date: "26–27 OCT 2026",
        phase: "Phase 06 · MCP boundary",
        title: "v0.7.0–v0.10.0: MCP, write tools and connectors",
        summary:
          "A read-only MCP server, approval-backed write tools, a connector catalog and dashboard-managed connections land. The tool boundary stays closed and typed.",
        actions: [
          "a49b4a8 read-only MCP server package",
          "82d87e2 opt-in write tools behind the API key",
          "4c12189 connector catalog",
          "02ca535 dashboard-managed MCP connections"
        ],
        decision: "MCP is an external boundary, not a shell or a second write path.",
        evidence: [
          {
            label: "MCP server",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/a49b4a8"
          },
          {
            label: "Write tools",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/82d87e2"
          }
        ],
        status: "done"
      },
      {
        date: "27–28 OCT 2026",
        phase: "Phase 07 · Connectors and docs",
        title: "v0.11.0–v0.15.3: catalog, requests and versioned docs",
        summary:
          "Per-job score distributions, MCP annotations, request_document with approval, versioned documentation and the portfolio-facing words catch up to the code.",
        actions: [
          "6490195 per-job score distributions",
          "d044982 MCP annotations and actual mode",
          "9c34c48 approval-backed document requests",
          "d811e88 v0.15.3 docs and quickstart pin"
        ],
        decision: "Every connector has a shape, a permission and a documented failure mode.",
        evidence: [
          {
            label: "v0.15.3 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.15.3"
          },
          {
            label: "Document request",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/9c34c48"
          }
        ],
        status: "done"
      },
      {
        date: "29–30 OCT 2026",
        phase: "Phase 08 · Payroll and policy",
        title: "v0.16.0–v0.19.0: attendance, Indonesian law and recalibration",
        summary:
          "Attendance import feeds overtime and absence; the Indonesian labour-law pack joins Ask HR; email CV drafts and the final policy recalibration ship. The web product is now broad.",
        actions: [
          "5906a2c attendance import fills overtime and absence",
          "134a234 Indonesian labour-law pack",
          "61618ad draft applications from email CVs",
          "3806870 recalibrate auto-schedule and merit floor",
          "Tag hr-agents-v0.19.0"
        ],
        decision: "The web product is broad enough; the next change is the runtime, not another feature.",
        evidence: [
          {
            label: "v0.19.0 release",
            href: "https://github.com/davinakmalyasha/HRAgents/releases/tag/hr-agents-v0.19.0"
          },
          {
            label: "Indonesian law pack",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/134a234"
          }
        ],
        status: "done"
      },
      {
        date: "1 NOV 2026",
        phase: "Phase 09 · Desktop decision",
        title: "Tauri, Rust and one SQLite file",
        summary:
          "The desktop direction is locked: Tauri 2.12, Rust 2024, one company per install, one HR operator role, SQLCipher. ADR 0007–0011 record the shell, IPC, store, tenancy and role decisions.",
        actions: [
          "ca3eaea plan the Tauri/Rust/SQLite migration",
          "e3c82dc scaffold the desktop vertical slice",
          "ADR 0007 Tauri 2.12 shell",
          "ADR 0008 in-process Rust IPC",
          "ADR 0010 one company per install"
        ],
        decision: "Narrow the product to a desktop cockpit instead of stretching a server.",
        evidence: [
          {
            label: "Migration plan",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/ca3eaea"
          },
          {
            label: "Desktop scaffold",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/e3c82dc"
          }
        ],
        status: "done"
      },
      {
        date: "2 NOV 2026",
        phase: "Phase 10 · Encrypted slice",
        title: "SQLCipher, recovery and the free installer",
        summary:
          "The vertical slice gets real encryption, recovery, a per-user NSIS installer and a free-edition decision that drops paid signing and the updater. The first packaged installer is 6.00 MiB.",
        actions: [
          "d9b6ba6 encrypt database, documents and backups",
          "0a9b09e recovery-key export and backup sets",
          "4fdb829 free edition and per-user installer",
          "8fda2d3 NSIS bundle smoke",
          "41b67db record the 6.00 MiB installer"
        ],
        decision: "Encryption and recovery are G0, not a later hardening pass.",
        evidence: [
          {
            label: "SQLCipher",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/d9b6ba6"
          },
          {
            label: "Recovery",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/0a9b09e"
          }
        ],
        status: "done"
      },
      {
        date: "3 NOV 2026",
        phase: "Phase 11 · Parity",
        title: "Score and payroll parity with Python",
        summary:
          "Scoring and payroll replay the Python corpus through the Rust core; a 1,000-line payroll run is covered; JSON import and a fast first paint land. The old product becomes the oracle, not the runtime.",
        actions: [
          "97e2cc7 four-dimension scoring parity",
          "2b72cbc full payroll parity and 1,000-line run",
          "d8755ba hragents-export/1 JSON import",
          "4e7e41e lazy Today/Recovery and deferred scheduler"
        ],
        decision: "Port behind the oracle and keep the new runtime measurable.",
        evidence: [
          {
            label: "Scoring parity",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/97e2cc7"
          },
          {
            label: "Payroll parity",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/2b72cbc"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 12 · Gate 5",
        title: "Delete Python, keep the oracle",
        summary:
          "Gate 5 deletes the Python server: a 555-file cut, 544 files removed and 113,845 lines deleted. Hiring, attendance, reports, agent helpers and the NSIS build are already on the desktop path.",
        actions: [
          "91ef4de delete Python source and freeze parity",
          "66ed16c attendance, reports and hiring flow",
          "e53e751 read-only agent helpers and Ask backend",
          "f3bf8e5 NSIS rebuild verified"
        ],
        decision: "After parity, remove the old runtime instead of keeping it forever.",
        evidence: [
          {
            label: "Python deleted",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/91ef4de"
          },
          {
            label: "Last Python files",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/fd25308"
          }
        ],
        status: "done"
      },
      {
        date: "5 NOV 2026",
        phase: "Phase 13 · Real UI",
        title: "Live screenshots and a security allowlist",
        summary:
          "The README swaps the stale server tour for the live desktop screens; the only gitleaks allowlist entry is the SQLCipher test-vector key. The repository stops pretending the web app is the product.",
        actions: [
          "ab5a607 live desktop screenshots",
          "74536a4 allowlist the SQLCipher test vector",
          "fd25308 prune the last Python references"
        ],
        decision: "Show the real desktop surface, not an archived web tour.",
        evidence: [
          {
            label: "Live screenshots",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/ab5a607"
          },
          {
            label: "Security allowlist",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/74536a4"
          }
        ],
        status: "done"
      },
      {
        date: "23 NOV 2026",
        phase: "Phase 14 · Desktop 0.1.0",
        title: "The free desktop edition",
        summary:
          "HRAgents 0.1.0 ships as a desktop-first HR cockpit: Tauri, encrypted SQLite, React, deterministic hiring/payroll, audit chain, recovery and import. The Python server is history.",
        actions: [
          "CHANGELOG 0.1.0 desktop free edition",
          "ADRs 0007–0016 accepted",
          "Per-user NSIS installer",
          "No account, no telemetry, no auto-update"
        ],
        decision: "Free, local, one-company edition — not a hosted SaaS.",
        evidence: [
          {
            label: "Changelog",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/CHANGELOG.md"
          },
          {
            label: "README",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/README.md"
          }
        ],
        status: "done"
      },
      {
        date: "23–24 NOV 2026",
        phase: "Phase 15 · Key custody",
        title: "Password-bound vault and recovery",
        summary:
          "ADR 0017 replaces the DPAPI key file with a password-bound vault: Argon2id to VK, VK to DK, ChaCha20-Poly1305 wraps, a 64-hex recovery key, real lock, multi-operator wraps and rotation.",
        actions: [
          "ADR 0017 password-bound key custody",
          "store/keyvault.rs Argon2id + ChaCha20-Poly1305",
          "Recovery rebuilds the vault",
          "Lock drops keys and closes SQLCipher",
          "Backup set includes keys.json, never a plaintext key"
        ],
        decision: "The password must protect the data, not just the IPC.",
        evidence: [
          {
            label: "ADR 0017",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/adr/0017-password-bound-key-custody.md"
          },
          {
            label: "Key vault",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/rust/crates/hragents-store/src/keyvault.rs"
          }
        ],
        status: "done"
      },
      {
        date: "25 NOV 2026",
        phase: "Phase 16 · Hardening",
        title: "Schema v15 and the packaged drill",
        summary:
          "Production hardening repairs v11/v12 migrations, binds documents to the vault, makes receipts transactional, adds read-only SQLCipher reads and virtualized lists, and records a packaged NSIS v10→v12 backup/lock/restore drill.",
        actions: [
          "77c25e5 production hardening and packaged release drill",
          "Schema v15 payroll inputs, loans, notifications",
          "Transactional receipts with audit rollback tests",
          "Packaged v10→v12 drill: backup, lock, restore",
          "Installer 8,200,479 bytes / 7.82 MiB"
        ],
        decision: "A release is not real until the packaged build survives migration and restore.",
        evidence: [
          {
            label: "Hardening commit",
            href: "https://github.com/davinakmalyasha/HRAgents/commit/77c25e5"
          },
          {
            label: "Release drill",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/plan/desktop-migration/14-release-drill.md"
          }
        ],
        status: "done"
      },
      {
        date: "27 NOV 2026",
        phase: "Phase 17 · Honest status",
        title: "The implementation status is the product truth",
        summary:
          "The current tree records schema v15, 209 commands, eight surfaces, a 438.13 kB initial bundle and a long list of partials: accountant review, receipt atomicity, employee retention, clean-VM and native-speaker review. The README points to that file instead of overselling.",
        actions: [
          "13-implementation-status snapshot",
          "209 registered commands",
          "438.13 kB / 135.28 kB gzip initial bundle",
          "Named gaps: final tax, receipt atomicity, employee retention",
          "Pilot and clean-VM checks remain open"
        ],
        decision: "The status file, not the pitch, is the source of truth.",
        evidence: [
          {
            label: "Implementation status",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/plan/desktop-migration/13-implementation-status.md"
          },
          {
            label: "Pilot plan",
            href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/plan/desktop-migration/15-pilot.md"
          }
        ],
        status: "done"
      }
    ],
    optimizationTitle: "Proof of optimization",
    optimizationDescription:
      "The desktop rewrite's measured shape: a 7.82 MiB installer, a 438 kB initial UI, and the parity corpus behind a 113,845-line server cut.",
    optimizationTables: [
      {
        title: "Installer and bundle shape",
        description:
          "The desktop build is measured, not estimated. The installer is a real NSIS artifact; the bundle is the production Vite build.",
        columns: ["Metric", "Measured", "Guard"],
        rows: [
          {
            label: "NSIS installer",
            values: ["7.82 MiB", "≤35 MiB artifact gate"],
            emphasis: true
          },
          {
            label: "UI initial JS",
            values: ["438.13 kB", "135.28 kB gzip"]
          },
          {
            label: "Pay route",
            values: ["47.91 kB", "lazy route"]
          },
          {
            label: "Hire route",
            values: ["52.56 kB", "lazy route"]
          },
          {
            label: "People route",
            values: ["48.27 kB", "lazy route"]
          },
          {
            label: "Preview mock",
            values: ["54.45 kB", "lazy preview chunk"]
          }
        ],
        footnote:
          "Installer: HRAgents_0.1.0_x64-setup.exe, 8,200,479 bytes, recorded in the release drill. Bundles are from npm run build on the current tree; the packaged app uses WebView2, not a bundled Chromium.",
        emphasisLast: false
      },
      {
        title: "Rewrite shape · server to desktop",
        description:
          "The Python/FastAPI product was the oracle, not the runtime. The cut is measured in deleted source and in the smaller runtime that replaced it.",
        columns: ["Metric", "Python server", "Desktop edition"],
        rows: [
          {
            label: "Runtime",
            values: ["Python/FastAPI + Postgres", "Tauri 2.12 + Rust 2024"]
          },
          {
            label: "Processes",
            values: ["API + worker + Postgres + Redis + MinIO", "one window + one SQLite file"],
            emphasis: true
          },
          {
            label: "Surface",
            values: ["10 workspaces", "8 surfaces"]
          },
          {
            label: "Release line",
            values: ["v0.1.0–v0.19.0 in 8 days", "desktop 0.1.0"]
          },
          {
            label: "Source cut",
            values: ["555 files changed; 113,845 lines deleted", "25,556-line desktop scaffold"]
          },
          {
            label: "Distribution",
            values: ["server deployment", "7.82 MiB per-user NSIS"]
          }
        ],
        footnote:
          "Gate 5 commit 91ef4de: 544 files deleted, 113,845 lines removed. Desktop scaffold e3c82dc: 84 files, 25,556 lines added. The frozen Python corpus remains test-only.",
        emphasisLast: false
      },
      {
        title: "Verification surface",
        description:
          "The repository deliberately claims no single test total; these are the suites and artifacts that actually exist.",
        columns: ["Suite", "Evidence", "Scope"],
        rows: [
          {
            label: "Rust workspace",
            values: ["5 crates", "unit, integration, SQLCipher feature tests"],
            emphasis: true
          },
          {
            label: "UI unit",
            values: ["7 Vitest tests", "i18n + component behavior"]
          },
          {
            label: "Playwright",
            values: ["6 specs", "preview + packaged WebView2"]
          },
          {
            label: "NSIS drill",
            values: ["1 packaged run", "v10→v12, backup, lock/unlock, restore"]
          },
          {
            label: "Parity corpus",
            values: ["frozen", "scoring + payroll goldens"]
          },
          {
            label: "Status",
            values: ["schema v15 / 209 commands / 8 surfaces", "current working tree"]
          }
        ],
        footnote:
          "The implementation status is deliberately stricter than the README: a feature is done only when the UI reaches it and the tests prove it. The packaged drill is a real NSIS build, not a dev server.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "One encrypted file, no server",
        detail:
          "A 7.82 MiB per-user NSIS installer, a Tauri 2.12 window and one SQLCipher SQLite file. No HTTP port, no Python sidecar, no telemetry and no cloud account."
      },
      {
        title: "Deterministic hiring, human gates",
        detail:
          "Agents return verbatim evidence; Rust computes the four-dimension score; a rejection above the merit floor needs a named operator, a fresh password and a reason. The audit receipt is written either way."
      },
      {
        title: "Payroll prepares, never pays",
        detail:
          "Monthly, THR and final runs with BPJS, PPh 21, PTKP and overtime are parity-tested against the Python oracle, including a 1,000-line run. Rate tables are operator-entered and verified; the output is an XLSX review packet, not a bank file."
      },
      {
        title: "A real audit chain",
        detail:
          "Every consequential act appends to a SHA-256 hash chain inside the same transaction where the path is atomic. An HMAC sidecar catches truncation after restart; verify/export is a product screen, not a script."
      },
      {
        title: "A rewrite with a parity oracle",
        detail:
          "The Python server shipped 19 releases in eight days, then Gate 5 deleted 544 files and 113,845 lines. The desktop scaffold added 25,556 lines; the frozen corpus proves scoring and payroll parity without shipping an interpreter."
      },
      {
        title: "Honest by construction",
        detail:
          "Not signed, no auto-update, no live model required, no payment execution. The demo statutory tables need an accountant and some receipts are still not atomic; the implementation status says so."
      }
    ],
    learnings: [
      "Desktop is a different security boundary. A copied database and key file must be useless without the password; DPAPI alone was not custody.",
      "Agents should extract, not decide. A deterministic score with cited evidence is more useful than a model's confident rank.",
      "A parity oracle de-risks a runtime rewrite. Freeze the old behavior as test data, port against it, then delete the old runtime.",
      "One company and one role are features. They remove a permission matrix that a three-person HR team would configure once, wrongly.",
      "Backups and recovery are product features. The recovery key, the backup set and the restore screen are as important as the payroll arithmetic.",
      "A small installer and bundle are architecture outcomes, not polish. Tauri plus an in-process Rust core bought the 7.82 MiB build.",
      "Honest status beats a polished claim. The implementation-status file is more valuable than a feature grid that hides the partials."
    ],
    nextSteps: [
      "Have an accountant verify the demo BPJS, PPh 21, PTKP, severance and final-settlement tables before any real payroll.",
      "Finish receipt atomicity and employee retention/anonymisation; candidate purge is built, employee archive is still a review list.",
      "Run the packaged installer on a clean Windows profile and do a native-speaker review of the Bahasa Indonesia strings.",
      "Run the six-week pilot with one real company and a named reviewer; record go/no-go against the pilot plan.",
      "Keep signing, notarisation and auto-update out of the free edition; a server edition is a separate product decision, not a desktop feature.",
      "Keep the no-shell, no-payment-execution and no-auto-rejection boundaries intact as the product grows."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/HRAgents"
      },
      {
        label: "README",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/README.md"
      },
      {
        label: "Implementation status",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/plan/desktop-migration/13-implementation-status.md"
      },
      {
        label: "Key custody ADR",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/adr/0017-password-bound-key-custody.md"
      },
      {
        label: "Deterministic scoring ADR",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/adr/0001-llm-extracts-deterministic-scores.md"
      },
      {
        label: "Human-in-the-loop ADR",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/adr/0002-hitl-bounds-in-code.md"
      },
      {
        label: "In-process IPC ADR",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/adr/0008-rust-core-in-process-ipc.md"
      },
      {
        label: "Release drill",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/plan/desktop-migration/14-release-drill.md"
      },
      {
        label: "Quickstart",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/docs/quickstart.md"
      },
      {
        label: "Changelog",
        href: "https://github.com/davinakmalyasha/HRAgents/blob/main/CHANGELOG.md"
      },
      {
        label: "First commit",
        href: "https://github.com/davinakmalyasha/HRAgents/commit/b52e876"
      },
      {
        label: "Python cut",
        href: "https://github.com/davinakmalyasha/HRAgents/commit/91ef4de"
      },
      {
        label: "Desktop hardening",
        href: "https://github.com/davinakmalyasha/HRAgents/commit/77c25e5"
      },
      {
        label: "449-commit history",
        href: "https://github.com/davinakmalyasha/HRAgents/commits/main"
      }
    ]
  },
  {
    id: 5,
    title: "AllStuff — Business Directory & Storefronts",
    category: "Marketplace & Trust Platform",
    year: "2026",
    num: "05",
    status: "Development",
    description:
      "Self-hostable directory and storefronts with encrypted trust documents, published rankings, a Rising fairness tier and capacity-only plans.",
    tagline:
      "Every business gets a storefront; every badge is earned; every rank is explainable.",
    techStack: [
      "Golang 1.27",
      "Next.js 16",
      "React 19",
      "TypeScript 5.7",
      "Tailwind CSS 3.4",
      "PostgreSQL 17",
      "Redis 7",
      "WebSockets",
      "Stripe",
      "Google OAuth",
      "ClamAV",
      "Docker",
      "PWA"
    ],
    images: [
      "/imgOrIcon/projects/allstuff/allstuff-cover.svg",
      "/imgOrIcon/projects/allstuff/allstuff-landing.png",
      "/imgOrIcon/projects/allstuff/allstuff-discover.png",
      "/imgOrIcon/projects/allstuff/allstuff-storefront.png",
      "/imgOrIcon/projects/allstuff/allstuff-leaderboards.png",
      "/imgOrIcon/projects/allstuff/allstuff-dashboard.png",
      "/imgOrIcon/projects/allstuff/allstuff-architecture.svg"
    ],
    imageCaptions: [
      "The AllStuff mark. Every business, one place.",
      "Landing: a live verified-business count and one search entry point for the whole directory.",
      "Discover: searchable Jakarta businesses with sort, filters, compare and honest empty states.",
      "Storefront: Fully Verified and Booming badges, real hours, catalogue, reviews and location.",
      "Leaderboards: the published decay score over 24h, 7d and 30d; Rising is a separate fairness tier.",
      "Owner dashboard: two seeded businesses, storefront, catalogue, bookings, staff, locations, chat, analytics and billing.",
      "One API, three trust boundaries. Documents are encrypted and audited; ranking is published; paid plans sell capacity, never trust or placement."
    ],
    galleryTitle: "Inside the directory",
    galleryDescription: "The storefront, the trust badges, the published ranking and the owner cockpit.",
    linkGithub: "https://github.com/davinakmalyasha/AllStuff",
    linkDemo: "",
    role: "Creator & Fullstack Engineer",
    timeline: "Aug — Nov 2026",
    overview:
      "AllStuff is a self-hostable business directory and storefront platform. Owners build a storefront without a developer; visitors find businesses through search, a map, comparison, bookings and chat; admins verify documents and moderate the platform. PostgreSQL is the record, Redis is shared state and one Go API owns the trust, ranking and transaction boundaries.",
    context: [
      "AllStuff is a self-hostable business directory and storefront platform. Owners build a storefront without a developer; visitors find businesses through search, a map, comparison, bookings and chat; admins verify documents and moderate the platform. PostgreSQL is the record, Redis is shared state and one Go API owns the trust, ranking and transaction boundaries.",
      "It began on 22 August 2026 as BizVerse M0–M7: a 234-file, 34,804-line baseline with the API, web app and core platform already in place. The same day started a hardening pass; August added security, performance, search parity, chat, trending and feature completion. September built the real PostgreSQL harness and ran the first E2E suite. October added staff, locations, bookings, waitlists and a security sweep, moved the Vite SPA to Next.js 16 on 30 October and renamed the product to AllStuff on 31 October. The repository reaches 247 commits on 4 November.",
      "Three claims shape the product. Trust is document-backed: registration and licence files are AES-256-GCM encrypted, served only to admins through a sandboxed viewer, and every open writes an audit row. Ranking is published: a decay score over 24h/7d/30d uses explicit weights (view 1, save 3, like 5, comment 8, chat 8, recommend 10, review 12), while a separate Rising tier reserves visibility for new and small businesses. Monetisation sells capacity only — products, gallery photos, seats, API access, analytics and support — never verification or featured placement, and a test fails if those entitlements return.",
      "The current tree has 258 routes, 48 SQL migrations, 586 Go tests, 46 Playwright tests and a 73.1% coverage ratchet. The API has 13 rate-limit tiers, eight in-process jobs, cookie-authenticated multi-device WebSockets and a least-privilege PostgreSQL role with RLS as a read backstop. A November sweep fixed 15 P0/P1 findings and records two clean fresh audit rounds plus one self-audit. The honest limits are named too: local media means one supported replica, i18n is English-first and partial, Google is the only OAuth provider, and there is no recurring booking, per-appointment payment or FFmpeg pipeline."
    ],
    scope: [
      "Discovery: search, suggestions, categories, cities, map, compare, featured, trending, Rising and leaderboards.",
      "Storefront: business profile, catalogue and products, hours, multi-location records, staff, reviews, Q&A, collections, follows and announcements.",
      "Booking: availability derived from hours, service duration, staff shifts, live appointments and blackouts; confirm/reschedule/cancel/no-show, ICS export, reminders, review nudges and waitlist.",
      "Messaging: threaded chat, attachments, reactions, pins, typing, read receipts, link previews, delete-for-me/everyone and push notifications.",
      "Trust and admin: encrypted verification documents, claims, appeals, moderation, audit logs, admin 2FA, RLS backstop and KPI views.",
      "Billing and public API: Stripe capacity plans, invoices and reconciliation, API keys and read-only v2 routes, GDPR export and deletion.",
      "Platform: Next.js 16 storefront, Go 1.27 API, PostgreSQL 17, Redis 7, local media, eight jobs, WebSocket fan-out, SEO/ISR and PWA."
    ],
    constraints: [
      "Self-hostable: one Go API, one Next.js app, PostgreSQL and Redis; no per-seat pricing and no data resale.",
      "Trust cannot be bought: verification is an admin decision after reading documents, and featured placement is editorial.",
      "Ranking must be explainable and fair: published weights, time decay, a Rising floor and no helpful-vote score.",
      "Media is local disk: a single API replica with a persistent volume is the supported production topology; no S3/R2 adapter.",
      "English-first UI: i18n covers common, nav, landing and auth; most feature surfaces are still hardcoded English.",
      "Google OAuth only; Facebook, Apple and GitHub are not implemented.",
      "No recurring bookings, per-appointment payment or FFmpeg variants; booking is free and paid plans are owner subscriptions.",
      "Security needs a database backstop: least-privilege request role, RLS, signed cookies, CSRF, TOTP and scoped rate limits."
    ],
    challenges: [
      "Making a verification badge trustworthy without exposing registration, licence or identity documents.",
      "Ranking businesses without letting paid plans buy trust or placement, while still giving new businesses a fair chance.",
      "Searching, filtering, mapping and checking open-now without evaluating heavy row shapes for every candidate.",
      "Delivering chat across replicas without leaking a token, duplicating a send or losing a private-delete boundary.",
      "Hardening migrations, auth, billing and booking while the platform was changing every day.",
      "Keeping the README, API reference and architecture claims aligned with code that had outgrown the original PRD."
    ],
    solutions: [
      "AES-256-GCM document encryption, an admin-only sandboxed viewer, an audit row per open, Verified/Fully Verified levels and RLS policies that mirror the service checks.",
      "A published three-window decay formula, admin-tunable lambda, a separate Rising tier with visibility slots and a tracked share KPI, and capacity-only plans pinned by tests.",
      "Two-phase search that selects page IDs before hydration, GIN indexes on immutable helper expressions, cube/earthdistance geo, SQL/Go open-now parity and stable pagination tiebreakers.",
      "Cookie-only WebSocket authentication, Redis fan-out with instance tags, unique client_msg_id dedupe, per-connection subscriptions and REST keyset resync on reconnect.",
      "Replay-safe migration contracts, schema fingerprints, invalid-index boot failure, a real PostgreSQL harness, 46 Playwright tests and three adversarial audit rounds.",
      "Checkable documentation, an API route-group test, literal README run commands, a migration registry and a sweep report that records both fixes and residual risks."
    ],
    highlights: [
      { label: "Commits", value: "247", note: "Aug → Nov 2026" },
      { label: "API routes", value: "258", note: "28 services" },
      { label: "Migrations", value: "48", note: "PostgreSQL 17" },
      { label: "Coverage", value: "73.1%", note: "ratcheted floor" }
    ],
    architecture: {
      summary:
        "AllStuff is one Next.js storefront and one Go API. PostgreSQL is the record; Redis shares rate limits, TOTP replay and WebSocket fan-out; local media is the single supported replica. The API applies a 13-tier middleware chain, least-privilege RLS, encrypted and audited documents, deterministic ranking, booking, realtime and eight in-process jobs. Stripe, Google OAuth, SMTP/push, ClamAV and the currency feed are provider edges. The browser uses the Next.js origin and never receives a bearer token.",
      diagram: "/imgOrIcon/projects/allstuff/allstuff-architecture.svg",
      components: [
        {
          name: "Next.js storefront",
          tech: "apps/web · Next.js 16 · React 19 · TypeScript",
          role: "Landing, discover, map, compare, storefront, leaderboards, owner dashboard, admin, chat and PWA. Server-rendered SEO/JSON-LD, ISR and same-origin API proxy."
        },
        {
          name: "Go API and middleware",
          tech: "services/api · Go 1.27 · 258 routes · 28 services",
          role: "One binary for auth, CSRF, rate limits, ETag/gzip, handlers, services, repositories, admin 2FA, storage and the public read API."
        },
        {
          name: "PostgreSQL and RLS",
          tech: "PostgreSQL 17 · 48 migrations · pgx",
          role: "Businesses, products, verification, ranking snapshots, bookings, chat, billing and audit. Least-privilege request role plus row-level security as a read backstop."
        },
        {
          name: "Redis",
          tech: "Redis 7 · EVALSHA · pub/sub",
          role: "Shared rate-limit counters, TOTP single-use guard, cross-instance WebSocket fan-out and caches. Redis failure degrades per-instance and fails open by design."
        },
        {
          name: "Trust and ranking",
          tech: "internal/service · internal/repo · SQL helpers",
          role: "Encrypted document review and audit, the published decay formula, Trending/Rising/leaderboards, anomaly flags and capacity-only plan entitlements."
        },
        {
          name: "Realtime and jobs",
          tech: "internal/ws · internal/jobs",
          role: "Cookie-authenticated multi-device WebSockets, Redis fan-out, REST resync and eight in-process jobs under an advisory-lock leader with idempotency claims."
        },
        {
          name: "Media and provider edges",
          tech: "local disk · Stripe · Google OAuth · SMTP · VAPID · ClamAV",
          role: "Local media with encryption/thumbnails/AV, Stripe subscriptions, Google sign-in, transactional mail, web push and hourly currency sync."
        }
      ],
      flow: [
        "The browser loads a Next.js page. Server rendering and client data calls use the same-origin /api proxy to the Go API.",
        "The API runs requestID, gzip, recover, security headers, access log, ETag, CORS, CSRF, optional auth, rate limit and admin 2FA before the handler.",
        "withAuth populates the caller but never rejects; each handler and service decides what is required, and every mutation carries the CSRF header.",
        "The service validates and authorizes the action. The repository runs under the allstuff_app role; RLS re-checks tenant/owner rows as a read backstop.",
        "PostgreSQL commits the domain write and audit data. Redis receives rate-limit/fan-out work; local media receives files after magic-byte and ClamAV checks.",
        "Verification, ranking and booking are deterministic loops: document review writes the badge; engagement decay writes snapshots; hours/staff/blackouts generate bookable slots.",
        "WebSocket messages persist before broadcast. A unique client_msg_id makes retries idempotent; a dropped frame is recovered by REST keyset resync.",
        "The response is normalised, gzip/ETag processed and returned. Background jobs run once at boot, then on their cadence under the leader lock."
      ],
      boundaries: [
        "Paid plans sell capacity only. They cannot buy Verified/Fully Verified or a featured placement; a billing test fails if those entitlements reappear.",
        "Verification documents are AES-256-GCM encrypted, admin-only, sandboxed and audited per view; they are never public media.",
        "RLS is a read backstop, not the authorization layer. Writes and state machines stay in services; request traffic drops to the least-privilege role.",
        "Local media is the supported single-replica topology. There is no S3/R2 adapter, no presigned upload and no FFmpeg variant pipeline.",
        "Search uses expression GIN indexes and cube/earthdistance, not PostGIS or a tsvector column; open-now has SQL and Go twins held in parity.",
        "WebSocket delivery is at-least-once with no server replay; subscriptions are per connection, and cross-instance typing does not fan out.",
        "Google is the only OAuth provider; most feature UI remains English-first; booking is free and there is no recurring or per-appointment payment."
      ],
      recovery: [
        "Redis outage: rate limits and TOTP replay fall back to per-instance and fail open; WebSocket cross-instance fan-out degrades, while the API keeps serving.",
        "WebSocket drop: the client refetches the thread tail with the before-id keyset; persisted messages and unique client_msg_id make the resync idempotent.",
        "Job failure: the advisory lock elects one leader; job_runs and appointment_events claim work once; failed claims are released or wait for the next period.",
        "Stripe webhook loss: billing_reconcile re-reads subscriptions every six hours, and checkout.session.completed resolves the subscription directly before applying it.",
        "Migration crash: replay-safe headers, drop-paired concurrent indexes, schema fingerprints and pre-migration backups make the chain converge; invalid indexes fail boot.",
        "Database loss: /health pings Postgres and returns 500, /ready is the cheap liveness probe; a dead DB at boot fails fast. A blackout/booking TOCTOU race remains documented."
      ]
    },
    decisions: [
      {
        title: "Make trust document-backed, not purchasable",
        context:
          "A badge that can be bought is marketing. A badge that means an admin read a registration or licence is a trust signal, but only if the document stays private and the view is auditable.",
        options: ["Self-asserted badge", "Paid verification badge", "Encrypted document review + audit"],
        chosen:
          "AES-256-GCM documents, admin-only sandboxed viewer, an audit row per open, Verified/Fully Verified levels and capacity-only billing.",
        why:
          "The badge has a real evidentiary basis, paid plans cannot buy it, and the document trail is inspectable after the fact.",
        tradeoff:
          "Admin review is manual and slower; local media means one supported replica, and the viewer is sandboxed rather than feature-rich."
      },
      {
        title: "Publish the ranking formula and reserve a Rising floor",
        context:
          "Directory rankings usually monetise incumbent attention. A formula hidden in code cannot be audited, and a pure decay score can bury every new business.",
        options: ["Opaque score", "Paid placement", "Published decay + Rising tier"],
        chosen:
          "A published three-window exponential-decay score with explicit weights and a separate Rising tier that reserves visibility slots for new and small businesses.",
        why:
          "Every rank can be explained, helpful votes do not inflate it, and the fairness mechanism is visible instead of implied.",
        tradeoff:
          "The formula needs admin-tunable lambda and anomaly review; the Rising KPI is a product signal, not a guarantee of equal outcomes."
      },
      {
        title: "Search IDs first, hydrate the page second",
        context:
          "The full business row shape contains five correlated count subqueries. Evaluating them for every candidate made a page of 24 results pay for the whole candidate set.",
        options: ["One wide query", "Per-row enrichment", "Two-phase ID selection + hydration"],
        chosen:
          "Phase one selects only the page's business IDs; phase two hydrates exactly those IDs. Expression GIN indexes keep the predicate aligned with the query text.",
        why:
          "The query count is two regardless of page size, the plan can use an index, and the shape no longer hides an N+1 inside a correct result.",
        tradeoff:
          "Two round trips instead of one, and the total count remains opt-in because it re-evaluates the full predicate."
      },
      {
        title: "Add RLS as a database backstop",
        context:
          "Authorization was enforced in Go services and repositories. A missed WHERE clause was a cross-tenant read, not a 500, and there was no lower layer to catch it.",
        options: ["Service checks only", "A second API auth layer", "Least-privilege role + RLS"],
        chosen:
          "HTTP requests run as allstuff_app; tenant/owner reads are constrained by policies that mirror CanManageBusiness and thread membership. Jobs and migrations stay on the owner pool.",
        why:
          "A missed predicate now returns empty instead of another user's row, and nine RLS probes plus full E2E exercise the real pool.",
        tradeoff:
          "RLS adds policy maintenance and does not replace service validation; hot public tables such as businesses/products/trend_snapshots stay unpolicied by design."
      },
      {
        title: "Use cookie-only multi-device WebSockets",
        context:
          "Chat needs live messages, typing, read receipts and notifications across tabs and replicas. A token in the query string leaks into logs and browser history.",
        options: ["Token query parameter", "One socket per user", "Cookie-authenticated multi-device hub"],
        chosen:
          "Authenticate before upgrade with the session cookie, keep a set of sockets per user, fan out through Redis and resync missed frames over REST.",
        why:
          "No credential leaks into URLs, every device receives the event, and a dropped frame does not require a server-side replay log.",
        tradeoff:
          "Delivery is at-least-once, subscriptions are local to each connection, and a Redis subscriber reconnect can lose frames until REST resync."
      },
      {
        title: "Keep jobs inside the one API binary",
        context:
          "Trending, currency, billing reconciliation, alerts, purges, digests and booking reminders need periodic work. A separate worker would add a deployable and another failure mode.",
        options: ["Separate worker service", "External cron only", "In-process leader-elected jobs"],
        chosen:
          "One API process wins a PostgreSQL advisory lock and runs eight jobs at boot and on cadence, with job_runs/appointment_events claims for idempotency.",
        why:
          "One binary to deploy and observe; leader election prevents duplicate fan-out, and claims make retries safe.",
        tradeoff:
          "A job failure can wait a full period, there is no dead-letter queue, and the process outage can delay time-sensitive work."
      },
      {
        title: "Prove migration replay, do not document it",
        context:
          "Early migrations contained silent IF NOT EXISTS collisions, duplicate indexes and replay defects. A comment saying idempotent was not evidence.",
        options: ["Manual review", "Forward-only and hope", "Machine-checked replay + fingerprints"],
        chosen:
          "Every migration from 0028 declares a replay contract; tests delete each version marker, re-run the chain and require a byte-identical schema fingerprint; invalid indexes fail boot.",
        why:
          "The crash window between COMMIT and the marker write is exercised, and an index that failed concurrently cannot remain silently absent.",
        tradeoff:
          "More test time and stricter migration shapes; frozen baseline defects remain documented rather than rewritten."
      }
    ],
    roadmap: [
      {
        date: "22 AUG 2026",
        phase: "Phase 00 · Baseline",
        title: "BizVerse M0–M7 arrives in one commit",
        summary:
          "The repository starts with a 234-file, 34,804-line baseline: Go API, web app, database, core domain and the M0–M7 platform. It is a working product, not an empty scaffold.",
        actions: [
          "407a334 Baseline: BizVerse M0–M7 platform",
          "234 files / 34,804 insertions",
          "Go API + web app + schema"
        ],
        decision: "Start from a complete vertical slice, then harden it in public.",
        evidence: [
          {
            label: "Baseline commit",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/407a334"
          }
        ],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 01 · Hardening",
        title: "Fix the core before adding polish",
        summary:
          "Middleware order, ETag swallowing, a WebSocket race, chat IDOR, rate-limit keys, SSRF guards and job wiring are fixed. Frontend session refresh, error states, receipts and focus traps follow.",
        actions: [
          "ebe9c72 core middleware, WS, IDOR and SSRF fixes",
          "19c5680 frontend session and error-state P0s",
          "43e5698 business rules and admin tools",
          "7cad478 transactional chat sends and batched fan-out"
        ],
        decision: "Correctness and abuse resistance come before the next feature wave.",
        evidence: [
          {
            label: "Core fixes",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/ebe9c72"
          },
          {
            label: "Frontend P0s",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/19c5680"
          }
        ],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 02 · Product surface",
        title: "Search, compare, reviews, trending and realtime",
        summary:
          "Search parity, map polish, compare, product modal, reviews, pinned conversations, the trending engine, multi-device WebSockets and hardened 2FA land in a dense feature wave.",
        actions: [
          "3f7b545 search parity and CI repair",
          "5e1390a map polish",
          "b9112ab compare parity",
          "5795818 review helpful votes and owner replies",
          "f68a1a3 trending engine",
          "693277f multi-device WebSockets"
        ],
        decision: "The directory is a living product surface, not a static list.",
        evidence: [
          {
            label: "Trending engine",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/f68a1a3"
          },
          {
            label: "Multi-device WS",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/693277f"
          }
        ],
        status: "done"
      },
      {
        date: "25–26 AUG 2026",
        phase: "Phase 03 · Security and performance",
        title: "The first full audit",
        summary:
          "Brute-force throttles, media ownership, fail-closed AV, push SSRF guards, cookie-only WebSockets, image-bomb bounds, TOTP throttles, sandboxed document viewing and baseline headers land. Performance adds pool sizing, two-phase search, batched fan-out, gzip and a concurrent-capable migrator.",
        actions: [
          "6e3e801 security hardening",
          "370b970 system chat, open-now and 2FA fixes",
          "4ffa9c2 pool/search/fan-out/jobs performance",
          "62e622b Go and web bug batch",
          "d7d3bcf CSP, open-redirect and CI hardening",
          "fa80012 SEO origin routes and request correlation"
        ],
        decision: "Treat security and performance as product features, not a later cleanup.",
        evidence: [
          {
            label: "Security audit",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/6e3e801"
          },
          {
            label: "Performance pass",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/4ffa9c2"
          }
        ],
        status: "done"
      },
      {
        date: "30 SEP 2026",
        phase: "Phase 04 · Real database tests",
        title: "The integration harness and the first E2E run",
        summary:
          "A real PostgreSQL harness exposes four data-layer defects. Scheduler and mailer tests land, the Playwright suite runs for the first time, and migration safety plus repo hygiene become gates.",
        actions: [
          "88aa8cb real PostgreSQL integration harness",
          "8737438 four data-layer defects fixed",
          "30f42d4 data layer, scheduler and mailer tests",
          "e8a4933 first E2E run and fixes",
          "6229f48 migration safety and CI gates"
        ],
        decision: "A green suite that never touched PostgreSQL was measuring the smaller program.",
        evidence: [
          {
            label: "PostgreSQL harness",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/88aa8cb"
          },
          {
            label: "First E2E",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/e8a4933"
          }
        ],
        status: "done"
      },
      {
        date: "5–7 OCT 2026",
        phase: "Phase 05 · Auth, billing and CI",
        title: "The first push-triggered CI finds real defects",
        summary:
          "Billing upsert, OAuth 2FA bypass, per-request suspension, hidden-review scoring, migration steps that applied nothing, encoding damage and pagination bugs are fixed. Chat and security sweeps follow.",
        actions: [
          "98ff2bc billing upsert and offset cap",
          "614d5bf OAuth 2FA and suspension enforcement",
          "e9f9dc5 hidden reviews no longer score",
          "a0738d7 migration steps actually apply",
          "43f5d62 authorization predicates, not owner_id",
          "a685fd3 two N+1 fan-outs with query counts pinned"
        ],
        decision: "The CI gate is only useful if it runs on push and exercises the real path.",
        evidence: [
          {
            label: "OAuth/2FA fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/614d5bf"
          },
          {
            label: "N+1 fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/a685fd3"
          }
        ],
        status: "done"
      },
      {
        date: "11–14 OCT 2026",
        phase: "Phase 06 · Collections and accessibility",
        title: "Bound the lists, fix chat, enforce contrast",
        summary:
          "Collection items are bounded, pagination fixtures are corrected, chat delete/search bugs are fixed, audit author columns are written and axe-core plus a WCAG AA contrast pass land.",
        actions: [
          "c2a512e bound collection items",
          "e7fe0c8 message-delete regression",
          "cfa979d audit author columns",
          "9369137 collection caps",
          "6425514 axe-core accessibility suite",
          "e498ecb ink-3 contrast fixed in both themes"
        ],
        decision: "A list without a bound and a UI without contrast are correctness bugs.",
        evidence: [
          {
            label: "Axe suite",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/6425514"
          },
          {
            label: "Contrast fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/e498ecb"
          }
        ],
        status: "done"
      },
      {
        date: "23–25 OCT 2026",
        phase: "Phase 07 · Booking spine",
        title: "Appointments, staff, locations and service hours",
        summary:
          "Database-enforced double-booking prevention, appointment lifecycle, per-staff scheduling, multi-location businesses, per-service hours and replay-safe backfills land.",
        actions: [
          "c3d6665 appointments with EXCLUDE constraints",
          "048a6b9 confirm/complete/no-show lifecycle",
          "ab9d9ea per-staff scheduling",
          "ff63257 multi-location businesses",
          "84dd731 per-service hours",
          "1886b9c RFC 5545 calendar export"
        ],
        decision: "Availability is derived data; the database, not a read-then-write check, owns the conflict.",
        evidence: [
          {
            label: "Appointments",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/c3d6665"
          },
          {
            label: "Staff scheduling",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/ab9d9ea"
          }
        ],
        status: "done"
      },
      {
        date: "26–28 OCT 2026",
        phase: "Phase 08 · Booking UX and reliability",
        title: "A customer can book, reschedule and cancel",
        summary:
          "The customer booking flow, owner calendar, staff/location screens, invite-seat fixes, media cleanup and verification-document fail-closed behavior land. Billing invoices and failed webhook retry are repaired.",
        actions: [
          "37d29c2 customer booking flow",
          "f7f01ce owner booking calendar",
          "5c555bb staff and per-service hours UI",
          "9813387 verification media fail-closed",
          "a511e04 invoices and webhook retry",
          "2fe6d71 invite roles and moderated appeals"
        ],
        decision: "The owner and customer must see the same availability truth.",
        evidence: [
          {
            label: "Booking UX",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/37d29c2"
          },
          {
            label: "Verification fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/9813387"
          }
        ],
        status: "done"
      },
      {
        date: "29–30 OCT 2026",
        phase: "Phase 09 · Next.js and Go 1.27",
        title: "Move the SPA to Next.js 16 App Router",
        summary:
          "The toolchain moves to Go 1.27.3, the Vite SPA is replaced by Next.js 16 App Router, the old Go SSR shell is deleted and the coverage ratchet reaches 73.1.",
        actions: [
          "b5b8f89 Go 1.27.3",
          "8a75958 Next.js 16 App Router migration",
          "7790652 coverage ratchet 73.1",
          "6c92433 stdlib uuid and header flood limits"
        ],
        decision: "SEO and server rendering belong in the web framework, not a second Go SSR shell.",
        evidence: [
          {
            label: "Next.js migration",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/8a75958"
          },
          {
            label: "Coverage ratchet",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/7790652"
          }
        ],
        status: "done"
      },
      {
        date: "31 OCT 2026",
        phase: "Phase 10 · Owner operations",
        title: "Waitlist, reminders, reputation and the AllStuff rename",
        summary:
          "Waitlist demand, booking reminders and reschedule claims, owner reputation, declared payment methods, day-view operations and the BizVerse → AllStuff rename land. The storefront drops six wasted API calls per load.",
        actions: [
          "9986197 waitlist for full days",
          "2b28543 reminders, review nudges and reschedule",
          "cfe454a owner reputation cockpit",
          "a361de5 day-view operations calendar",
          "9d3025c BizVerse → AllStuff",
          "47d5188 storefront 13 → 8 API calls"
        ],
        decision: "Operations polish is measured in requests removed and customer failures avoided, not just screens added.",
        evidence: [
          {
            label: "Waitlist",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/9986197"
          },
          {
            label: "Storefront perf",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/47d5188"
          }
        ],
        status: "done"
      },
      {
        date: "2 NOV 2026",
        phase: "Phase 11 · P0/P1 sweep",
        title: "Fix the live defects behind the green",
        summary:
          "Service duration is persisted, health pings the database, blackouts cannot strand confirmed bookings, Stripe checkout recovers a lost subscription event, moderation restores to draft and primary panes fail loudly instead of empty.",
        actions: [
          "d5b1e09 duration_minutes persists",
          "960ee2d health pings Postgres",
          "6d980d9 blackout/live-appointment guard",
          "a0b6085 checkout session subscription lookup",
          "4a434dd restore hidden products to draft",
          "f4c3f67 every primary pane has retry"
        ],
        decision: "A result assertion was not enough; each live defect got a pinning test or an explicit behavior change.",
        evidence: [
          {
            label: "Duration fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/d5b1e09"
          },
          {
            label: "Health fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/960ee2d"
          }
        ],
        status: "done"
      },
      {
        date: "2 NOV 2026",
        phase: "Phase 12 · RLS and identity",
        title: "Least-privilege role and row-level security",
        summary:
          "HTTP traffic moves to an allstuff_app role; tenant/owner reads get RLS policies; push fan-out and link previews keep request identity; invite acceptance becomes atomic; staff updates are allowlisted; media exposes scan state.",
        actions: [
          "5be257b least-privilege role",
          "f2949e9 RLS policies",
          "5fde5bc HTTP traffic through the RLS pool",
          "1980c98 identity-preserving detached work",
          "959b6c9 validated writes, honest restores, scan state",
          "4f436ab push fan-out keeps request identity"
        ],
        decision: "A missed WHERE should return empty, not another user's row.",
        evidence: [
          {
            label: "RLS",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/f2949e9"
          },
          {
            label: "Identity detach",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/1980c98"
          }
        ],
        status: "done"
      },
      {
        date: "2 NOV 2026",
        phase: "Phase 13 · Honest docs",
        title: "The README, changelog and sweep report match the tree",
        summary:
          "Seed path, Redis, health/ready, ports, flags, migration registry, mute endpoint and the product rename are corrected. A changelog and sweep report record the fixes, residual risks and what was deliberately kept.",
        actions: [
          "bc3fa0d docs and ports corrected",
          "50fea35 RLS posture, changelog and sweep report",
          "76eb7d6 no-RLS and single-location claims retired",
          "212bdcf sweep report",
          "84fa517 finish the AllStuff rename"
        ],
        decision: "Documentation drift is a bug; the README must run literally.",
        evidence: [
          {
            label: "Sweep report",
            href: "https://github.com/davinakmalyasha/AllStuff/blob/main/SWEEP-REPORT.md"
          },
          {
            label: "Docs fixes",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/bc3fa0d"
          }
        ],
        status: "done"
      },
      {
        date: "3 NOV 2026",
        phase: "Phase 14 · Green CI",
        title: "RLS and the template-build race pass CI",
        summary:
          "Template builds are serialized across processes, replay migrations share the same lock scope, and CI run 41678405287 is green across Web, CodeQL, Go API, Security and E2E.",
        actions: [
          "0175836 serialize template builds",
          "c133d61 serialize replay migrates",
          "8677672 record green CI run 41678405287",
          "5 CI jobs green"
        ],
        decision: "The race was in the test harness, not the product; fixing it made the gate trustworthy.",
        evidence: [
          {
            label: "Race fix",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/c133d61"
          },
          {
            label: "CI evidence",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/8677672"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 15 · Product tour",
        title: "A preview-first README with live screenshots",
        summary:
          "The README opens with a plain-language product tour and five live seeded screenshots instead of verification claims. The capture script waits for DOMContentLoaded because live sockets made networkidle hang.",
        actions: [
          "9874e5b preview-first README",
          "Landing, discover, storefront, leaderboards, dashboard",
          "shots.mjs captures from the seeded production build"
        ],
        decision: "Show the product before asking a reviewer to trust the test matrix.",
        evidence: [
          {
            label: "Product tour commit",
            href: "https://github.com/davinakmalyasha/AllStuff/commit/9874e5b"
          },
          {
            label: "README",
            href: "https://github.com/davinakmalyasha/AllStuff/blob/main/README.md"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 16 · Current inventory",
        title: "247 commits and a checkable platform",
        summary:
          "The current tree is 258 routes, 28 services, 48 migrations, 586 Go tests, 46 Playwright tests and a 73.1% coverage ratchet, with 13 rate-limit tiers and eight in-process jobs.",
        actions: [
          "247 commits on main",
          "258 routes / 28 services",
          "48 SQL migrations",
          "586 Go tests / 46 Playwright tests",
          "73.1% coverage ratchet"
        ],
        decision: "The inventory is re-derived from the tree, not copied from an old plan.",
        evidence: [
          {
            label: "API reference",
            href: "https://github.com/davinakmalyasha/AllStuff/blob/main/docs/API.md"
          },
          {
            label: "247-commit history",
            href: "https://github.com/davinakmalyasha/AllStuff/commits/main"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 17 · Boundaries",
        title: "The limits are part of the product",
        summary:
          "The current tree is not a hosted service and does not pretend to be. Local media means one supported replica, i18n is English-first and partial, Google is the only OAuth provider, and there is no recurring booking, per-appointment payment or FFmpeg pipeline. The README and security policy name each boundary.",
        actions: [
          "No object storage: local media + one persistent volume",
          "English-first UI: common/nav/landing/auth translated",
          "Google OAuth only",
          "No recurring or per-appointment booking payment",
          "No FFmpeg variant pipeline"
        ],
        decision: "A platform is only as trustworthy as the boundary it is willing to document.",
        evidence: [
          {
            label: "Known limitations",
            href: "https://github.com/davinakmalyasha/AllStuff/blob/main/README.md#what-is-not-built"
          },
          {
            label: "Security policy",
            href: "https://github.com/davinakmalyasha/AllStuff/blob/main/SECURITY.md"
          }
        ],
        status: "done"
      }
    ],
    optimizationTitle: "Proof of optimization",
    optimizationDescription:
      "Measured request and query reductions, the security/migration surface, and the test gate that keeps the claims honest.",
    optimizationTables: [
      {
        title: "Measured request and query reductions",
        description:
          "These are counts from the code and its pinning tests, not estimated latency wins.",
        columns: ["Path", "Before", "After"],
        rows: [
          {
            label: "Storefront API calls",
            values: ["13 per load", "8 per load (−38.5%)"],
            emphasis: true
          },
          {
            label: "Search hydration",
            values: ["5 correlated counts × every candidate", "2 queries total"],
            emphasis: true
          },
          {
            label: "Chat blocked-peer check",
            values: ["3 + one per participant", "1 query"]
          },
          {
            label: "Account export · 40 products",
            values: ["81 queries", "2 batched queries"]
          },
          {
            label: "Currency sync",
            values: ["~160 statements", "1 batched upsert"]
          },
          {
            label: "Admin paginated lists",
            values: ["skip / repeat under ties", "stable total order"]
          }
        ],
        footnote:
          "Storefront: commit 47d5188 measured 13 → 8 API calls. Search and chat/export query counts are pinned by integration tests; currency and fan-out batching are documented in the 4ffa9c2 performance pass.",
        emphasisLast: false
      },
      {
        title: "Security and migration surface",
        description:
          "The trust boundary is enforced in more than the UI: database policies, encrypted documents, scoped limits and replay-proven migrations.",
        columns: ["Control", "Evidence", "Guard"],
        rows: [
          {
            label: "Row-level security",
            values: ["9 RLS probes", "cross-user reads return empty"],
            emphasis: true
          },
          {
            label: "Rate limiting",
            values: ["13 tiers", "Redis shared; per-instance fallback"]
          },
          {
            label: "Verification documents",
            values: ["AES-256-GCM + audit row", "admin-only sandboxed viewer"]
          },
          {
            label: "Migrations",
            values: ["48 versioned files", "replay-safe + schema fingerprint"],
            emphasis: true
          },
          {
            label: "Authentication",
            values: ["cookie JWT + CSRF + TOTP", "Google OAuth + admin 2FA"]
          },
          {
            label: "CI",
            values: ["5 jobs", "backend / frontend / E2E / security / CodeQL"]
          }
        ],
        footnote:
          "RLS is a read backstop, not the authorization layer. Media remains local disk, and Redis/TOTP replay protection deliberately fails open during a Redis outage.",
        emphasisLast: false
      },
      {
        title: "Verification surface",
        description:
          "The test gate is broad, but the repository is explicit about what each suite can and cannot prove.",
        columns: ["Suite", "Count", "Coverage / role"],
        rows: [
          {
            label: "Go API",
            values: ["586 tests", "73.1% coverage ratchet"],
            emphasis: true
          },
          {
            label: "PostgreSQL integration",
            values: ["real migrated template", "data layer, replay, RLS, jobs"]
          },
          {
            label: "Playwright",
            values: ["46 tests", "public, auth, booking, chat, notifications"],
            emphasis: true
          },
          {
            label: "Accessibility",
            values: ["axe-core suite", "serious violations fail"]
          },
          {
            label: "Adversarial audit",
            values: ["2 clean fresh rounds + 1 self round", "15 P0/P1 findings fixed"]
          },
          {
            label: "CI evidence",
            values: ["run 41678405287", "all five jobs green"]
          }
        ],
        footnote:
          "Without TEST_DATABASE_URL the integration suites skip silently, so the README and contributing guide require a real PostgreSQL run before believing the coverage number.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "Trust is document-backed",
        detail:
          "Registration and licence files are AES-256-GCM encrypted, served only to admins through a sandboxed viewer and audited on every open. Verified and Fully Verified are separate levels, and no paid plan can buy either."
      },
      {
        title: "Ranking is published and has a fairness floor",
        detail:
          "The decay score uses explicit engagement weights across 24h/7d/30d, with admin-tunable lambda and anomaly review. A separate Rising tier reserves visibility for new and small businesses, and helpful votes feed no score."
      },
      {
        title: "Monetisation matches the trust model",
        detail:
          "Plans sell product count, gallery photos, team seats, API access, analytics depth and support priority. Verification and featured placement are not entitlements, and a billing test fails if someone puts them back."
      },
      {
        title: "A complete marketplace surface",
        detail:
          "258 routes and 48 migrations cover discovery, storefronts, multi-location/staff scheduling, bookings, waitlists, chat, notifications, claims, moderation, billing, public API and GDPR export/deletion."
      },
      {
        title: "The build is measured, not just described",
        detail:
          "586 Go tests, 46 Playwright tests, a real PostgreSQL harness and a 73.1% coverage ratchet. Storefront API calls fell 13 → 8; search stays at two queries; a 40-product export fell from 81 queries to two batched helpers."
      },
      {
        title: "The final sweep is honest",
        detail:
          "Fifteen P0/P1 findings were fixed, including unbookable services, a dead health check, blackout stranding, lost Stripe subscriptions, false-success restores and RLS identity loss. Residual limits are named instead of hidden."
      }
    ],
    learnings: [
      "A badge you can sell is marketing. A badge backed by an encrypted document, an admin decision and an audit row is trust.",
      "Ranking needs a published formula and a fairness floor. Otherwise the marketplace quietly sells incumbent attention.",
      "Search is a two-phase problem: select the page IDs first, then hydrate exactly those rows. Correct results can still hide an N+1.",
      "A database backstop catches the missed WHERE that a service review does not. RLS is not the authorization layer, but it changes the failure mode.",
      "Migration idempotency is a test, not a comment. Deleting the version marker and comparing the schema fingerprint finds real replay defects.",
      "E2E and adversarial rounds find what unit tests do not: a service that cannot be booked, a page that renders failure as empty, a detached job that loses its user identity.",
      "Documentation is part of the product. A README command that does not run is a bug, and a status file that hides partials is worse than no status file."
    ],
    nextSteps: [
      "Add object storage or an external volume strategy before supporting more than one API replica; local media is the current hard boundary.",
      "Make latitude/longitude nullable and model service-area businesses; mobile and home-services listings are currently unrepresentable.",
      "Complete Bahasa Indonesia beyond common/nav/landing/auth and review the remaining hardcoded feature surfaces with a native speaker.",
      "Add per-appointment payment and recurring bookings only if the product evidence demands them; booking is free today and plans are owner subscriptions.",
      "Add a real FFmpeg variant pipeline for video/audio if media volume grows; the current path stores uploads as-is and makes one image thumbnail.",
      "Deploy a real pilot and measure search-to-contact, booking completion, Rising-slot share and verification turnaround against the documented KPIs."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/AllStuff"
      },
      {
        label: "README",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/README.md"
      },
      {
        label: "Architecture",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/docs/ARCHITECTURE.md"
      },
      {
        label: "API reference",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/docs/API.md"
      },
      {
        label: "Sweep report",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/SWEEP-REPORT.md"
      },
      {
        label: "Security model",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/SECURITY.md"
      },
      {
        label: "Migration registry",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/infra/postgres/migrations/REGISTRY.md"
      },
      {
        label: "Deployment guide",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/docs/DEPLOYMENT.md"
      },
      {
        label: "Contributing and migration contract",
        href: "https://github.com/davinakmalyasha/AllStuff/blob/main/CONTRIBUTING.md"
      },
      {
        label: "Baseline commit",
        href: "https://github.com/davinakmalyasha/AllStuff/commit/407a334"
      },
      {
        label: "Next.js migration",
        href: "https://github.com/davinakmalyasha/AllStuff/commit/8a75958"
      },
      {
        label: "AllStuff rename",
        href: "https://github.com/davinakmalyasha/AllStuff/commit/9d3025c"
      },
      {
        label: "RLS cutover",
        href: "https://github.com/davinakmalyasha/AllStuff/commit/f2949e9"
      },
      {
        label: "Product tour",
        href: "https://github.com/davinakmalyasha/AllStuff/commit/9874e5b"
      },
      {
        label: "247-commit history",
        href: "https://github.com/davinakmalyasha/AllStuff/commits/main"
      }
    ]
  },
  {
    id: 6,
    title: "VinCommerce — Multi-Vendor Marketplace",
    category: "Marketplace & Money Platform",
    year: "2026",
    num: "06",
    status: "Development",
    description:
      "Indonesian multi-vendor marketplace with buyer, seller and admin shells, escrow, a double-entry ledger, Midtrans/webhook payments and a nine-job verification pipeline.",
    tagline:
      "Three role shells, one transaction graph — and a money core that can prove it balances.",
    techStack: [
      "Go 1.27",
      "Chi",
      "PostgreSQL 18",
      "Redis 8",
      "asynq",
      "pgx",
      "Goose",
      "React 19",
      "TypeScript 7",
      "Vite 8",
      "Tailwind CSS 4",
      "TanStack Query",
      "Zustand",
      "Midtrans Snap",
      "SSE",
      "PWA",
      "Docker",
      "GitHub Actions"
    ],
    images: [
      "/imgOrIcon/projects/vincommerce/vincommerce-cover.svg",
      "/imgOrIcon/projects/vincommerce/vincommerce-home.png",
      "/imgOrIcon/projects/vincommerce/vincommerce-product.png",
      "/imgOrIcon/projects/vincommerce/vincommerce-checkout.png",
      "/imgOrIcon/projects/vincommerce/vincommerce-seller.png",
      "/imgOrIcon/projects/vincommerce/vincommerce-admin.png",
      "/imgOrIcon/projects/vincommerce/vincommerce-money-flow.svg",
      "/imgOrIcon/projects/vincommerce/vincommerce-architecture.svg"
    ],
    imageCaptions: [
      "The official VinCommerce mark, the release inventory and the case-study number.",
      "Storefront: search, categories and recommendations from a seeded 30-product catalogue.",
      "Product detail: variants, whole-rupiah pricing, stock, reviews and cart actions.",
      "Checkout: address, shipping, insurance and a server-produced quote from the seeded local stack.",
      "Seller dashboard: orders, active products, wallet and average order value from demo data.",
      "Admin orders: 42 seeded platform orders with payment state and guarded escrow actions.",
      "Checkout creates N seller orders and no intent; payment is per order, COD captures at delivery, and refunds/disputes follow distinct guarded paths.",
      "One React client, two Go processes and one PostgreSQL record. Redis carries queues, cache, rate limits and SSE fan-out."
    ],
    galleryTitle: "Inside the marketplace",
    galleryDescription:
      "Real screens captured from an isolated PostgreSQL 18 + Redis 8 stack, plus the money-flow and runtime diagrams.",
    linkGithub: "https://github.com/davinakmalyasha/VinCommerce",
    linkDemo: "https://github.com/davinakmalyasha/VinCommerce/releases/tag/v0.1.0-mvp",
    demoLabel: "MVP release",
    role: "Creator & Fullstack Engineer",
    timeline: "22 Aug — 4 Nov 2026",
    overview:
      "VinCommerce is an Indonesian multi-vendor marketplace: buyers combine items from several stores in one checkout, sellers operate stores and fulfil orders, and admins verify payments, refunds, disputes and payouts. A Go API and worker own the transaction graph; PostgreSQL is the record; Redis powers queues, cache, rate limits and realtime fan-out; React 19 serves the three role shells.",
    context: [
      "VinCommerce is a marketplace, not a single-store cart. One checkout can split into seller orders while sharing a cart-wide shipping quote, coupon allocation and checkout response. Payment is per seller order: each order receives its own payment intent later, when the buyer pays. The buyer sees a storefront, the seller sees a fulfilment and wallet console, and the admin sees verification, refund, dispute, escrow and payout queues. All three surfaces use the same identity, catalogue, order, payment, ledger, notification and support services.",
      "The repository began on 22 August 2026 with a 241-file Go + React monorepo. Midtrans Snap landed the same day, followed by buyer/seller/admin repairs, discovery, live shopping and a first security pass. The August audit found four verified critical defects and roughly thirty high-severity issues; its main remediation landed on 28 September. The next six weeks converted those findings into schema constraints, guarded transitions, regression tests, migration drills and operational probes rather than leaving them as documentation TODOs.",
      "The money core changed twice. First, the platform moved from wallet-only bookkeeping to escrow plus a real double-entry ledger, durable gateway refunds and settlement reporting. Then, from 2–3 November, the core monetary verticals moved from float64 to a whole-rupiah IDR type: wallet, ledger, intents, refunds, checkout, catalogue, holds, reservations, reports, payouts, returns and settlements. Webhook comparisons and reconciliation on those paths now use exact integer equality. Some mixed-semantics boundaries remain float: coupon values/limits, selected payout and analytics DTOs, settlement casts and the generic IDR JSON decoder, which rounds fractional input.",
      "This case study analyses the clean local v0.1.0-mvp snapshot at ff600f4: 364 commits, 263 Chi HTTP method registrations, 30 service-package source files, 69 applied migrations and 84 public tables including Goose history. The current web suite runs 154 tests; the backend exposes 473 test functions; Playwright declares 46 tests; the mutation harness injects 65 defects; and release CI run 41776251070 finished 9/9. Older architecture/backlog figures such as PostgreSQL 17, 78 tables and 126 web tests are historical, so the inventory here was re-derived from the tree, a fresh migrated database and current test runs."
    ],
    scope: [
      "Storefront: Indonesian search with typo tolerance and stemming, categories, filters, compare, flash sales, bundles, vouchers, recommendations, wishlist and browsing history.",
      "Cart and checkout: guest/account cart merge, multi-store quote, coupon and bundle pricing, shipping per seller, insurance, loyalty redemption and idempotent order placement.",
      "Payments: Midtrans Snap, manual-transfer claims, wallet and COD; signed webhooks, escrow capture/release, gateway refunds for gateway-paid orders, wallet refunds for non-reversible methods, disputes and payout holds/batches.",
      "Seller centre: store/KYC, catalogue and stock, orders and parcels, returns, wallet, analytics, coupons, bundles and a YouTube-backed live studio.",
      "Admin console: store/user verification, payment claims, returns, disputes, commission, ledger reconciliation, audit log, support tickets, feature flags and payout batches.",
      "Realtime and support: SSE order/chat/live streams, grouped notifications, live likes and viewers, help articles, ticket attachments, SLA deadlines and CSAT ratings.",
      "Platform: React 19 PWA, Go API + asynq worker, PostgreSQL migrations and constraints, Redis queues/cache/pub-sub, Docker images, TLS, backup/restore and PITR drills."
    ],
    constraints: [
      "Portfolio build, not a hosted marketplace: there is no public live demo or real transaction volume, and the screenshots use seeded demo data.",
      "Partner-bound rails stay explicit: courier label/rate adapters and automatic bank payout transfers are not implemented; parcels are recorded manually and payout batches end in an operator-run bank file.",
      "Media is local disk. The production sketch mentions object storage, but the current implementation has no S3/MinIO adapter and therefore no multi-replica media story.",
      "The UI is Bahasa Indonesia; documentation is English-first. Guest tickets, account deletion and saved-payment-method UI remain open by design.",
      "go.mod declares Go 1.26.5 as the minimum while CI and this verification run use Go 1.27; the architecture document still says PostgreSQL 17 although compose, CI and the fresh database use PostgreSQL 18.",
      "Coverage is reported rather than gated: the repository records 8.7% overall and about 1.1% for the repository package. The money path relies more heavily on constraints, 13 named real-database tests and mutation witnesses.",
      "Provider credentials are absent in the local snapshot, so checkout uses the manual claim flow unless Midtrans keys are configured. Production refuses the internal sandbox simulator; Midtrans sandbox remains selectable unless MIDTRANS_ENV is explicitly set to production.",
      "No load test, latency benchmark, conversion metric or production SLA is claimed. The optimization evidence is money-path correctness, bundle measurement and verification coverage."
    ],
    challenges: [
      "Keeping a multi-seller checkout correct when coupons, bundles, shipping, stock and payment state change together.",
      "Preventing money paths from overpaying, logging failed ledger postings and surfacing resulting wallet/cache drift where reconciliation can see it.",
      "Surviving webhook retries, process crashes and provider timeouts without applying the same money event twice.",
      "Preventing authorization and configuration composition errors that look safe in each individual component.",
      "Delivering realtime order, chat and live updates without caching one user's private API data for the next.",
      "Proving migrations and test harnesses actually execute the paths they claim to protect.",
      "Turning backup, TLS and recovery from documentation into repeatable CI drills while partner integrations remain unavailable."
    ],
    solutions: [
      "A server-produced IDR quote, per-seller order creation, guarded stock/reservation transitions and X-Idempotency-Key on checkout/payment writes.",
      "Whole-rupiah int64 on core money paths, payment/order state machines, strict and best-effort ledger posting, a deferred zero-sum trigger and wallet balances treated as reconciled projections.",
      "Durable gateway-refund rows before provider I/O, unique gateway references, exact amount checks, guarded status transitions and scheduled reconciliation; non-reversible methods keep wallet credits.",
      "Rotating refresh-token families, RBAC, trusted-proxy client-IP resolution, strict APP_ENV parsing, public-secret denial and privileged-action audit logs.",
      "SSE wrappers that preserve optional ResponseWriter interfaces, Redis pub/sub, and a service worker that caches assets plus a versioned app shell — never /api or /uploads.",
      "Real migration dry-runs, legacy-history adoption checks, import-boundary enforcement, 65 mutation witnesses and 13 explicit PostgreSQL integration tests.",
      "Nine bounded CI jobs covering secrets, backend, web, Playwright, images, worker health, restore, TLS and PITR, with the remaining operator decisions named in the runbook."
    ],
    highlights: [
      { label: "Commits", value: "364", note: "22 Aug → 4 Nov · ff600f4" },
      { label: "HTTP routes", value: "263", note: "Chi methods · 30 service files" },
      { label: "Money core", value: "IDR", note: "core int64 · ledger" },
      { label: "Release CI", value: "9/9", note: "65 mutation witnesses" }
    ],
    architecture: {
      summary:
        "VinCommerce is one React 19/Vite client and two Go processes: a Chi API and an asynq worker. PostgreSQL 18 is the system of record; Redis 8 carries queues, cache, rate limits and SSE pub/sub. The API mostly keeps handler → service → repository direction with a pure domain core; checkout idempotency remains a handler-owned Redis exception. Orders and per-order payment intents are guarded state machines. Core money paths use whole-rupiah IDR, with selected strict ledger postings and several best-effort postings whose failures are logged; reconciliation detects resulting drift where a wallet/cache side moved, not every wholly missing journal. Dispute splits currently move wallet/status without a journal. Midtrans, carrier webhooks, SMTP, local uploads and YouTube Live are provider edges. The browser keeps the access token in memory, rotates an httpOnly refresh cookie and never caches private API responses in the PWA.",
      diagram: "/imgOrIcon/projects/vincommerce/vincommerce-architecture.svg",
      components: [
        {
          name: "React client",
          tech: "web/src · React 19 · Vite 8 · Tailwind 4 · TanStack Query · Zustand",
          role: "Storefront, seller centre and admin console behind one router. Every route is lazy-loaded; server state is queried, client/session state is local, and SSE invalidates the relevant queries."
        },
        {
          name: "API and edge",
          tech: "backend/internal/httpapi · Chi · 263 method registrations",
          role: "REST/SSE transport, OpenAPI, JWT access tokens, rotating refresh families, RBAC, 2FA, trusted-proxy IP resolution, rate limits, request caps, request IDs and privileged-action audit middleware."
        },
        {
          name: "Application services",
          tech: "backend/internal/service · 30 source files",
          role: "Catalogue, cart/quote, orders, payments, refunds, ledger, settlements, seller payouts, support, notifications, live, media and AI/search use cases. Services own orchestration and transaction boundaries."
        },
        {
          name: "Money core",
          tech: "domain.IDR · ledger_postings.go · migrations 00040/00043/00045/00060",
          role: "Whole-rupiah arithmetic on core paths, balanced journals with a deferred zero-sum trigger, commission snapshots, escrow/clearing accounts, cumulative refund caps and replay uniqueness. Strict and best-effort posting paths are distinct; dispute splits are not journaled yet."
        },
        {
          name: "Persistence",
          tech: "PostgreSQL 18 · pgx · Goose · 69 migrations · 84 public tables",
          role: "Transactional record for users, stores, catalogue, orders, payment intents, refunds, disputes, wallets, ledger, support and operations. Constraints and partial unique indexes backstop service checks."
        },
        {
          name: "Worker and realtime",
          tech: "backend/cmd/worker · asynq · Redis 8 · SSE",
          role: "Email, order-expiry and auto-completion sweeps, shipped-order advancement, hold release, payout batches, refund/ledger/settlement reconciliation, session purge and ticket SLA pings. Redis pub/sub fans events out to SSE subscribers; asynq retries jobs."
        },
        {
          name: "Provider edges",
          tech: "payments.Gateway · Midtrans Snap · carrier webhook · SMTP · local media · YouTube Live",
          role: "Signed payment notifications, manual transfer verification, wallet/COD, carrier tracking events, Mailpit/SMTP, disk uploads and live embeds. The internal sandbox simulator is refused in production; Midtrans sandbox remains selectable unless MIDTRANS_ENV=production."
        }
      ],
      flow: [
        "The browser calls same-origin /api/v1 through Vite or nginx. The access token lives in memory; the refresh cookie is httpOnly and rotates; guest carts use X-Session-Key.",
        "Chi middleware resolves the client through trusted proxy CIDRs, authenticates the token, checks role/scope, applies route-specific rate limits and body caps, then attaches request and audit context.",
        "A handler validates the request and calls a service. The domain package contains types and interfaces without I/O; a CI script enforces handler → service → repository imports.",
        "Cart/checkout quote computes whole-rupiah subtotal, coupon/bundle allocation, per-seller shipping, insurance and loyalty value on the server. The client never submits an authoritative total.",
        "Checkout place uses an idempotency key and one database transaction to create N seller orders, order events and stock reservations. It does not create payment intents; each seller order begins pending and receives its own intent later.",
        "The buyer initiates payment per seller order. Midtrans captures through a signed, exact-amount webhook and wallet captures immediately. A manual transfer only creates a claim; the order stays pending until an admin approves it. COD sets order status to paid at checkout while payment_status remains unpaid, then captures cash at delivery. Selected capture paths post strictly; other posting calls are best-effort, log failures and reconcile resulting drift.",
        "The seller moves the order through packed and shipped. Buyer confirmation or worker sweeps move it to delivered and completed. Carrier/order events update the timeline; Redis pub/sub feeds SSE and the client invalidates order queries.",
        "Completion attempts the seller/platform release journal and updates wallets; posting failures are logged rather than rolled back, and reconciliation detects resulting wallet/cache drift where the other side moved. Holds and payout requests control withdrawable balance; batches group already-requested payouts and gate the remittance CSV.",
        "A gateway-paid return first commits a durable refund row and capped plan, then calls the provider outside the transaction; notifications/reconciliation settle it. Wallet, COD and manual-transfer returns remain wallet credits. Disputes claim their row and cap the split at earned commission, but the split currently moves wallet/status without a ledger journal.",
        "The worker retries asynchronous jobs, runs sweeps and exposes a bounded Redis health probe. Health/readiness, Prometheus metrics and audit records make failures visible rather than silently green."
      ],
      boundaries: [
        "The UI is never authoritative for price, stock, payment status, ownership or permission; every consequential decision is rechecked server-side.",
        "The domain imports no internal I/O. Services do not accept pgx.Tx in their public signatures, and binaries share one app composition root. Checkout idempotency remains a documented handler-owned Redis exception that the import checker does not yet forbid.",
        "PostgreSQL is the money record. Redis may queue, cache, limit and fan out, but a Redis failure cannot authorize a payout or create a ledger entry.",
        "Provider network calls do not run inside the database transaction that reserves money. Durable state is written first, then submitted, then reconciled.",
        "Production refuses the internal sandbox simulator, unknown APP_ENV values and known public/low-entropy JWT secrets; compose has no fallback JWT secret. Midtrans sandbox remains selectable unless MIDTRANS_ENV is explicitly set to production.",
        "The service worker never reads or writes /api or /uploads. It caches content-hashed assets plus a versioned app shell, offline page, manifest and icons; logout/account switch purges user cache buckets.",
        "Access tokens are memory-only; refresh tokens rotate with reuse detection and family revocation. RBAC and ownership checks live at the API, not in hidden routes.",
        "Local uploads are a single-replica boundary. Carrier labels/rates and bank payout rails remain partner-bound and are represented as manual workflows, not simulated success.",
        "A green CI badge proves the repository's guards and drills, not a live carrier, bank, payment-provider integration or production SLA."
      ],
      recovery: [
        "SSE disconnect: the client invalidates/re-fetches queries and reconnects; every response-writer wrapper forwards Flush/Hijack/Push/Unwrap so streaming cannot disappear behind middleware.",
        "Webhook replay: exact amount checks, guarded status transitions, unique provider references and idempotency keys make a repeated notification a conflict/no-op instead of a second money movement.",
        "Refund crash: the refund row and capped plan commit before the gateway call; ReconcileRefunds polls provider state so a crash in the network gap leaves visible, recoverable work.",
        "Worker failure: asynq retries, bounded shutdown and a health probe with its own deadline distinguish a reachable queue, a closed port and a blackholed connection.",
        "Migration failure: Goose history adoption is evidence-checked, the dry-run harness applies real SQL, and CI validates the newest migration plus checker mutations before deploy.",
        "Database loss: custom-format pg_dump includes a checksum and retention prune; the restore drill recreates a scratch database and compares row counts.",
        "Point-in-time recovery: the PITR drill takes a base backup, archives WAL, writes a post-backup row and proves replay into a second PostgreSQL 18 instance. Off-host retention remains an operator decision.",
        "TLS/certificate failure: the nginx terminator enforces TLS 1.2/1.3, HSTS, nosniff and HTTP → HTTPS redirect in CI; certificate renewal is deliberately not automated.",
        "Account switch: the query cache is cleared and the service worker receives CLEAR_USER_CACHE, preventing offline or stale-while-revalidate reads of a previous user's data. Best-effort posting failures are logged; reconciliation surfaces resulting wallet/cache drift where the other side moved, not every wholly missing journal. Dispute-split journaling remains an explicit open gap."
      ]
    },
    decisions: [
      {
        title: "One monorepo, two Go processes",
        context:
          "Payments, email, payout sweeps and reconciliation can take seconds or fail independently. Putting them in the request process makes a slow provider look like an API outage.",
        options: ["One Go binary", "Separate API and worker binaries", "Third-party queue service"],
        chosen:
          "One Go module and one shared composition root, with separate cmd/api and cmd/worker entry points using asynq on Redis.",
        why:
          "The domain and service wiring stay identical while request latency, retries and background scaling get independent failure domains.",
        tradeoff:
          "Two containers and health contracts to operate; a wiring difference is still possible, which is why the composition root was later centralized."
      },
      {
        title: "Enforce the layer direction in CI",
        context:
          "Four import-boundary violations had already shipped: a handler composing repositories, feature-flag middleware defined in a handler, checkout idempotency in raw Redis and pgx.Tx leaking across service call sites.",
        options: ["Documentation only", "Code review convention", "Executable import-boundary check"],
        chosen:
          "handler → service → repository for service/repository work, a pure domain package, one app composition root and scripts/check-import-boundaries.mjs as a required CI step; checkout's raw-Redis idempotency remains a named transport exception.",
        why:
          "Most of the architecture becomes a property that fails a build, rather than a diagram that gradually diverges; the remaining checkout Redis exception is visible instead of implied away.",
        tradeoff:
          "Some legitimate cross-cutting code needs an explicit home, and the checker must understand type-level exceptions such as pgx.ErrNoRows."
      },
      {
        title: "PostgreSQL owns money; Redis owns motion",
        context:
          "Redis is useful for queues, cache, rate limits and pub/sub, but it cannot provide the transactional constraints a refund or dispute needs.",
        options: ["Redis as the primary store", "PostgreSQL for money and Redis for ephemeral work", "External queue plus no cache"],
        chosen:
          "PostgreSQL transactions, constraints and unique indexes for durable money events; Redis for asynq, cache/singleflight, rate limits and SSE fan-out. Checkout idempotency is still a transport-owned Redis key.",
        why:
          "A missed WHERE clause becomes a database conflict, and a Redis outage cannot mint a wallet balance or duplicate a payout.",
        tradeoff:
          "More SQL and migration discipline; realtime and worker behavior must tolerate Redis being unavailable without failing open on security controls."
      },
      {
        title: "Escrow plus double-entry, not wallet balances alone",
        context:
          "The original books said Rp2,000 while the platform held Rp100,000. Wallet rows recorded outcomes but not the balanced accounting story behind capture, commission, refund and payout.",
        options: ["Mutable wallet balances", "Append-only event log only", "Double-entry ledger plus wallet projections"],
        chosen:
          "Named ledger accounts, balanced journals with a deferred zero-sum trigger, strict posting on selected money paths and best-effort posting plus reconciliation on others; wallets are projections. Dispute splits remain wallet/status-only for now.",
        why:
          "Posted seller/platform splits can be explained. Reconciliation detects resulting wallet/cache drift where the other side moved, but a wholly missing system-account journal may only be visible in the error log; dispute-split journaling remains an explicit exception.",
        tradeoff:
          "A larger schema and more posting builders; legacy data needed repair-before-constraint migrations. Best-effort posting protects the buyer's money movement; the error log is the certain signal, while reconciliation catches resulting wallet/cache drift where the other side moved. Dispute splits still need a journal."
      },
      {
        title: "Whole-rupiah IDR as a type, migrated vertically",
        context:
          "float64 against rupiah amounts created rounding and equality hazards, especially in webhook comparisons, refund tolerances and reconciliation.",
        options: ["Keep float64", "Move everything to decimal in one rewrite", "Introduce IDR int64 and migrate one vertical at a time"],
        chosen:
          "domain.IDR stores int64 whole rupiah on the core paths. Selected handlers reject fractional input, while the generic JSON decoder rounds it; percentage and mixed-semantics boundaries remain float. Each vertical shipped with its mutation anchors and CI run.",
        why:
          "IDR has no sen, integer equality is exact and the migration could preserve wire compatibility while keeping rollback points.",
        tradeoff:
          "Coupon values/limits, selected payout/analytics DTOs, settlement casts and generic IDR JSON decoding remain float boundaries; the migration touched nearly every money-facing service without eliminating all mixed semantics."
      },
      {
        title: "Reserve, submit, settle refunds outside the transaction",
        context:
          "A provider call cannot be rolled back with PostgreSQL. Calling Midtrans inside the money transaction risks paying the buyer and then losing the local record, or holding a database lock across the network.",
        options: ["Provider call inside the transaction", "Fire-and-forget request", "Durable reserve → submit → settle state machine"],
        chosen:
          "For gateway-paid returns, commit the capped refund row first, call the provider outside the transaction, then apply signed notifications or reconciliation. Wallet, COD and manual-transfer returns stay on the wallet-credit path.",
        why:
          "A crash at any point leaves work that can be seen and retried without authorizing a second refund.",
        tradeoff:
          "Gateway refunds can remain pending/manual and need an operator queue plus reconciliation; a 200 means accepted, not settled. Non-reversible methods still depend on wallet credit."
      },
      {
        title: "Prove the guards by attacking them",
        context:
          "The mutation harness itself reported false passes: skipped mutants counted as nothing, hardcoded file pairs tested the wrong package and source-text anchors drifted after refactors.",
        options: ["More ordinary unit tests", "Trust the existing mutation summary", "Fail-closed mutation witnesses plus real-DB tests"],
        chosen:
          "65 labeled injected defects that must be caught, explicit skip/failure accounting, package-derived test execution and 13 named PostgreSQL integration tests in CI.",
        why:
          "The suite is evidence only if it can demonstrate failure. Source-text guards are brittle, so the harness that checks them also needs adversarial tests.",
        tradeoff:
          "The backend job is intentionally slow — the mutation run is roughly 24 minutes — and anchors must be updated when a protected call shape changes."
      },
      {
        title: "Offline shell, never offline private data",
        context:
          "The first service worker cached every GET /api response in one origin-wide bucket. Cache keys do not include Authorization or X-Session-Key, so the next user on a shared device could read the previous user's orders and wallet.",
        options: ["Cache all API GETs", "Disable the PWA", "Cache assets/app shell only and purge on identity change"],
        chosen:
          "No cache reads or writes for /api or /uploads; content-hashed assets and a versioned app shell/offline page/manifest/icons are cached; logout/account switch posts CLEAR_USER_CACHE and clears TanStack Query.",
        why:
          "The app keeps its installable shell without turning a shared browser into a cross-user data store.",
        tradeoff:
          "Orders, wallet and account data are not available offline; correctness and privacy were chosen over a broader offline feature claim."
      }
    ],
    roadmap: [
      {
        date: "22 AUG 2026",
        phase: "Phase 00 · Foundation",
        title: "A 241-file marketplace monorepo",
        summary:
          "The initial commit establishes the Go API, React storefront, database schema, seed data and local tooling in one repository. It is already a multi-vendor product shape rather than a single-store scaffold.",
        actions: [
          "64c4151 initial commit: 241 files, 33,130 insertions",
          "Go API + worker topology and React/Vite client",
          "PostgreSQL schema, migrations and demo accounts"
        ],
        decision: "Keep product, API, worker and infrastructure contracts in one reviewable history.",
        evidence: [
          {
            label: "Initial commit",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/64c4151"
          }
        ],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 01 · Payments",
        title: "Midtrans Snap and the first role-flow repair",
        summary:
          "A sandbox Midtrans Snap gateway adds SHA512-signed notifications on the same day as the initial commit. A follow-up repairs buyer, seller and admin flows before the feature surface expands.",
        actions: [
          "e88ce20 Midtrans Snap sandbox gateway and webhook verification",
          "3ba9f2d buyer/seller/admin flow repairs",
          "5bff620 upload, session, webhook and body-limit hardening"
        ],
        decision: "Put payment-provider behavior behind an adapter from the beginning.",
        evidence: [
          {
            label: "Midtrans gateway",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/e88ce20"
          },
          {
            label: "Flow repair",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/3ba9f2d"
          }
        ],
        status: "done"
      },
      {
        date: "22–23 AUG 2026",
        phase: "Phase 02 · Storefront",
        title: "Discovery, checkout polish and live selling",
        summary:
          "The storefront grows into a marketplace surface: coupons and loyalty, trust/ETA UI, discover sharing, JSON-LD, route splitting and a YouTube-backed live studio with pinned products and chat.",
        actions: [
          "6fae48f returns, wallet, ratings and coupon centre",
          "02d3315 payment-method capture, Buy Now and flash-sale bar",
          "93b71cb discover feed, share kit and notification preferences",
          "2bca5cd live shopping flagship"
        ],
        decision: "Treat discovery, payments and realtime as one storefront rather than separate demo pages.",
        evidence: [
          {
            label: "Checkout polish",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/02d3315"
          },
          {
            label: "Live shopping",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/2bca5cd"
          }
        ],
        status: "done"
      },
      {
        date: "25 AUG 2026",
        phase: "Phase 03 · Hardening",
        title: "Close critical money and access holes",
        summary:
          "The first hardening pass fixes webhook downgrade/amount checks, atomic money transitions, rate-limit races, cart PII, OAuth email verification, SQL injection and order/coupon correctness. Cache invalidation and batched notifications follow.",
        actions: [
          "7ac2a8d critical money and access fixes",
          "64bf26c role money flows and SSE/timeout hardening",
          "74a026e cache invalidation, singleflight and NotifyMany",
          "666f96a client security and code-splitting pass"
        ],
        decision: "Fix the shared service boundary instead of patching each role page independently.",
        evidence: [
          {
            label: "Security pass",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/7ac2a8d"
          },
          {
            label: "Backend performance",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/74a026e"
          }
        ],
        status: "done"
      },
      {
        date: "28 SEP 2026",
        phase: "Phase 04 · Independent audit",
        title: "Four critical composition defects",
        summary:
          "A documented six-agent audit finds four verified criticals: every SSE endpoint returned 500, a published JWT default passed the production guard, a dispute could drain commission and the service worker leaked private data across users.",
        actions: [
          "27c360e forward optional ResponseWriter interfaces",
          "8a014c2 reject published and low-entropy JWT secrets",
          "1f10b8e guard dispute resolution and cap the split",
          "555f49e stop caching private API data"
        ],
        decision: "Convert each finding into a structural guard with a regression test, not a comment.",
        evidence: [
          {
            label: "Audit postmortem",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/POSTMORTEM.md"
          },
          {
            label: "SSE fix",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/27c360e"
          },
          {
            label: "Service-worker fix",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/555f49e"
          }
        ],
        status: "done"
      },
      {
        date: "28 SEP 2026",
        phase: "Phase 05 · Money invariants",
        title: "Move the backstops into PostgreSQL",
        summary:
          "Migration 00040 adds eight money-safety invariants, including one live dispute/return, non-negative splits, bounded platform fees and unique wallet business events. Partial refunds and commission reversal are corrected in the same pass.",
        actions: [
          "89946a9 money-safety constraints and hot-path indexes",
          "832a0e3 balanced partial refunds and commission reversal",
          "dae28ec stop treating a partial refund as a full one",
          "a3d9994 never cancel an order whose escrow is captured"
        ],
        decision: "Let the database reject the missed guard that application code forgot.",
        evidence: [
          {
            label: "Constraint migration",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/internal/db/migrations/00040_money_safety_and_hot_path_indexes.sql"
          },
          {
            label: "Constraint commit",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/89946a9"
          }
        ],
        status: "done"
      },
      {
        date: "28 SEP 2026",
        phase: "Phase 06 · Delivery gate",
        title: "A real web build, browser suite and container pipeline",
        summary:
          "The project gains a production Vite/Vitest setup, lazy route boundaries, stored-XSS sanitization tests, deterministic Playwright fixtures, pinned GitHub Actions, secret/vulnerability scans, non-root images and an nginx checker that must fail when mutated.",
        actions: [
          "8b82d13 build config, Vitest and bundle budget",
          "12f049b stored-XSS sanitizer fix",
          "d68cdc9 E2E coverage and deterministic fixtures",
          "6c64f8d pinned actions, scans and real image builds"
        ],
        decision: "A release badge is useful only if the jobs actually start, build and exercise the product.",
        evidence: [
          {
            label: "CI workflow",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/.github/workflows/ci.yml"
          },
          {
            label: "CI hardening",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/6c64f8d"
          }
        ],
        status: "done"
      },
      {
        date: "29 SEP 2026",
        phase: "Phase 07 · Ledger",
        title: "A real double-entry money core",
        summary:
          "The ledger work replaces inconsistent wallet-only bookkeeping with named accounts, ten posting builders and journals on the money paths. Selected paths post strictly; several later call sites use best-effort posting with error logging and drift reconciliation, and dispute splits remain unjournaled.",
        actions: [
          "e2c4056 double-entry ledger and account model",
          "e27b5fe add journals alongside money movements",
          "ec335b7 record payouts and make failures postable",
          "ec4ed13 operator surfaces for refunds and reconciliation"
        ],
        decision: "Every money transition must leave a balanced accounting trail, not only a new balance.",
        evidence: [
          {
            label: "Ledger commit",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/e2c4056"
          },
          {
            label: "Ledger posting pass",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/e27b5fe"
          }
        ],
        status: "done"
      },
      {
        date: "29–30 SEP 2026",
        phase: "Phase 08 · Refunds",
        title: "Gateway refunds that survive a crash",
        summary:
          "Refunds gain a durable state machine, provider references, cumulative caps and reconciliation. The pass also removes a double-refund notification bug where a provider webhook asked Midtrans to refund the same money again.",
        actions: [
          "ac351cf gateway refund with durable crash recovery",
          "03a100b bounded return refund and concurrency guard",
          "43a6120 stop refund notifications from resubmitting",
          "7aec353 make replay a database guarantee"
        ],
        decision: "Reserve and record the refund before touching the provider; settle it only from durable evidence.",
        evidence: [
          {
            label: "Durable gateway refund",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/ac351cf"
          },
          {
            label: "Double-refund fix",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/43a6120"
          }
        ],
        status: "done"
      },
      {
        date: "30 SEP — 6 OCT 2026",
        phase: "Phase 09 · Truthful harnesses",
        title: "Migrations and mutation checks that can fail",
        summary:
          "Real dry-runs expose migration blocks that had never executed, Goose legacy-history replay defects and a mutation harness that skipped or misrouted witnesses. Interrupted-run cleanup and CRLF-safe anchors follow.",
        actions: [
          "3228256 repair migrations 00032–00051",
          "d5d3e13 derive the tested package from the mutated file",
          "3b9ce88 make a skipped mutation fail the run",
          "b8190f0 correct four false mutation witnesses"
        ],
        decision: "A validator that can report a false pass is worse than no validator.",
        evidence: [
          {
            label: "Corrections log",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/CORRECTIONS.md"
          },
          {
            label: "Mutation package fix",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/d5d3e13"
          },
          {
            label: "Skip accounting fix",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/3b9ce88"
          }
        ],
        status: "done"
      },
      {
        date: "10–24 OCT 2026",
        phase: "Phase 10 · Commerce correctness",
        title: "Commission, escrow, external claims and real browser evidence",
        summary:
          "The backlog closes the gaps around zero-percent commission, wallet payment into cancelled orders, unreachable escrow release, external payment claims and SQL regressions. Playwright becomes a measured 46-test suite against the real seeded stack.",
        actions: [
          "09496af represent an explicit 0% commission rate",
          "9a4f506 stop wallet payment from marking a cancelled order paid",
          "f016ee0 expose the escrow-release action",
          "dbbd25a record the green 6-job CI and E2E baseline",
          "dcc4a98 close bundle pricing with 46/46 E2E"
        ],
        decision: "Use the browser and real PostgreSQL to prove paths that source-inspection tests cannot see.",
        evidence: [
          {
            label: "Escrow release UI",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/f016ee0"
          },
          {
            label: "Playwright config",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/web/playwright.config.ts"
          }
        ],
        status: "done"
      },
      {
        date: "27–31 OCT 2026",
        phase: "Phase 11 · Claims and dependencies",
        title: "Off-platform payment claims and a verified dependency sweep",
        summary:
          "An external transfer becomes a claim an admin verifies instead of an untracked payment note. Eighteen dependency upgrades are merged only after green CI, including PostgreSQL 18, React 19.3, Playwright 1.64 and the Go/Node builder images.",
        actions: [
          "3a38f52 off-platform payment claim flow",
          "0b8e282 run CI services on PostgreSQL 18",
          "41126980543: 18 merged, 0 deferred, 6/6 jobs and 46/46 E2E"
        ],
        decision: "Upgrade in verified slices; a dependency bump is accepted only when the real stack stays green.",
        evidence: [
          {
            label: "Payment claims",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/3a38f52"
          },
          {
            label: "Dependency sweep",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/BACKLOG.md#dependabot-sweep-18-merged-0-deferred"
          }
        ],
        status: "done"
      },
      {
        date: "31 OCT 2026",
        phase: "Phase 12 · P0 closure",
        title: "Wallet top-up, Indonesian search, invoices and return evidence",
        summary:
          "The P0/P1 sequence closes wallet top-up, Indonesian stemming, personalised recommendations, fiscal invoice numbering, NPWP/PPN output, return photo evidence, signed carrier tracking and gateway-side return refunds.",
        actions: [
          "833aa5c buyer wallet top-up through the gateway",
          "09a8351 Indonesian text stemming",
          "0f88c5e fiscal invoice number and inclusive PPN",
          "9e250e6 return photo evidence",
          "424963f signed carrier tracking events",
          "3223e9c return refunds through the payment gateway"
        ],
        decision: "Close the money and regulatory gaps in dependency order, each with a named regression path.",
        evidence: [
          {
            label: "Backlog P0 sequence",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/BACKLOG.md"
          },
          {
            label: "Return-refund closure",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/3223e9c"
          }
        ],
        status: "done"
      },
      {
        date: "31 OCT 2026",
        phase: "Phase 13 · Backup and restore",
        title: "A backup is not a hypothesis",
        summary:
          "The repository gains custom-format pg_dump with checksum and retention, a scratch-database restore drill with row-count comparison and a dedicated CI job that never touches the seeded source database.",
        actions: [
          "af78c01 backup script, restore drill and CI witness",
          "34b670d accept PGPASSWORD in the backup scripts",
          "Backup + restore becomes its own bounded CI job"
        ],
        decision: "Prove the restore, not merely the dump command's exit code.",
        evidence: [
          {
            label: "Operations runbook",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/RUNBOOK.md"
          },
          {
            label: "Backup drill commit",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/af78c01"
          }
        ],
        status: "done"
      },
      {
        date: "1–2 NOV 2026",
        phase: "Phase 14 · TLS and PITR",
        title: "Recovery and transport get executable drills",
        summary:
          "An nginx TLS terminator is proved with a real handshake, HSTS, nosniff, a TLS 1.2 floor and HTTP redirect. A second PostgreSQL 18 instance proves base-backup plus archived-WAL replay by recovering a row written after the base backup.",
        actions: [
          "ef2c456 TLS terminator and CI probe",
          "166f4bf base-backup + WAL replay drill",
          "0ac2880 wait for the database itself in the PITR drill"
        ],
        decision: "Separate mechanics that can be tested from retention/off-host decisions that require an operator.",
        evidence: [
          {
            label: "PITR drill",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/166f4bf"
          },
          {
            label: "TLS probe",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/ef2c456"
          }
        ],
        status: "done"
      },
      {
        date: "2–3 NOV 2026",
        phase: "Phase 15 · Whole-rupiah migration",
        title: "Money becomes exact int64 IDR",
        summary:
          "The IDR type migrates through wallet, ledger, intents/refunds, checkout, catalogue, holds/reservations, reports, payouts, returns and settlements. Each slice updates mutation anchors and runs the full nine-job gate; the settlement view requires drop-and-recreate after PostgreSQL rejects an in-place type change.",
        actions: [
          "b023a80 introduce domain.IDR",
          "1c3286a ledger entries and postings",
          "466d3f8 intents, refunds and gateway amounts",
          "17cd5d8 checkout engine",
          "6a4895b catalogue prices",
          "7722c22 returns, settlements and payout input"
        ],
        decision: "Migrate money vertically with exact equality and a green gate at every slice, not in one big-bang rewrite.",
        evidence: [
          {
            label: "IDR type",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/b023a80"
          },
          {
            label: "Final money slice",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/7722c22"
          },
          {
            label: "Migration record",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/BACKLOG.md"
          }
        ],
        status: "done"
      },
      {
        date: "3–4 NOV 2026",
        phase: "Phase 16 · Account and support parity",
        title: "Devices, help votes, notifications, tickets and live replay",
        summary:
          "The final feature pass exposes device sessions, helpful votes, grouped notifications, ticket attachments, CSAT, browsing history, live likes/viewers, Q&A alerts, SLA deadlines, hourly breach pings, contact quick actions, replay and return withdrawal.",
        actions: [
          "6688c31 device sessions and logout-all",
          "8ec4188 grouped notifications and scoped mark-read",
          "32d5c09 ticket attachments and staff-reply fix",
          "8b89baf + a98fd48 ticket SLA and breach pings",
          "8557558 live replay and studio schedule",
          "9712176 withdraw an undecided return claim"
        ],
        decision: "Close backend/UI parity gaps before adding more net-new surface area.",
        evidence: [
          {
            label: "Parity pass",
            href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/BACKLOG.md"
          },
          {
            label: "Ticket SLA",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/8b89baf"
          }
        ],
        status: "done"
      },
      {
        date: "4 NOV 2026",
        phase: "Phase 17 · MVP release",
        title: "v0.1.0-mvp with an honest remainder",
        summary:
          "The release lands at ff600f4 with a plain-language README and a 9/9 CI run. The release notes name the money core, live/support features and the partner-bound courier/payout rails instead of presenting the marketplace as production-complete.",
        actions: [
          "v0.1.0-mvp published 4 Nov 2026",
          "41776251070: all nine CI jobs successful",
          "364 commits, 263 Chi method registrations, 69 migrations",
          "Open gaps remain in docs/BACKLOG.md"
        ],
        decision: "Ship a verifiable MVP and publish the boundary around it.",
        evidence: [
          {
            label: "MVP release",
            href: "https://github.com/davinakmalyasha/VinCommerce/releases/tag/v0.1.0-mvp"
          },
          {
            label: "Release CI run",
            href: "https://github.com/davinakmalyasha/VinCommerce/actions/runs/41776251070"
          },
          {
            label: "Release commit",
            href: "https://github.com/davinakmalyasha/VinCommerce/commit/ff600f4"
          }
        ],
        status: "current"
      }
    ],
    optimizationTitle: "Proof of correctness and optimization",
    optimizationDescription:
      "The measurable wins are exact money semantics, fewer ambiguous states, a measured and cache-friendly frontend payload, and guards that demonstrate failure. No traffic, revenue or latency result is invented.",
    optimizationTables: [
      {
        title: "Current system inventory",
        description:
          "Counts re-derived from the ff600f4 tree, a fresh migrated database and current local verification runs.",
        columns: ["Surface", "Measured", "Method"],
        rows: [
          { label: "Repository history", values: ["364 commits", "git rev-list --count HEAD"] },
          { label: "HTTP surface", values: ["263 Chi method registrations", "router.go dotted + continued Get/Post/Put/Delete declarations"], emphasis: true },
          { label: "Service package", values: ["30 source files", "backend/internal/service, tests excluded; includes helpers"] },
          { label: "Schema", values: ["69 migrations / 84 public tables", "Goose v69 + information_schema; includes goose_db_version"], emphasis: true },
          { label: "Go tests", values: ["473 functions / 90 files", "go test -list '^Test'"] },
          { label: "Web tests", values: ["154 tests / 24 files", "npm test · Vitest"] },
          { label: "Browser tests", values: ["46 tests / 9 spec files", "Playwright declarations"] },
          { label: "Mutation witnesses", values: ["65 injected defects", "mutation-check labels"] },
          { label: "Real-database tests", values: ["13 named integration tests", "explicit CI -run list"], emphasis: true },
          { label: "Release gate", values: ["9/9 jobs successful", "CI run 41776251070"], emphasis: true }
        ],
        footnote:
          "Public tables means 83 application tables plus goose_db_version. Test-function and Chi method-registration counts are inventory measures, not claims that every branch or unique URL is covered.",
        emphasisLast: false
      },
      {
        title: "Measured frontend delivery",
        description:
          "Vite 8.3.5 production build on the locked dependency set. The win is cache isolation and deferred route code, not a claimed reduction in total first-load bytes.",
        columns: ["Surface", "Before", "Current", "Evidence"],
        rows: [
          {
            label: "Application entry",
            values: ["371 KB raw / 110 KB gzip, including vendors", "53.0 KB raw / 15.8 KB gzip", "npm run size · index chunk"],
            emphasis: true
          },
          {
            label: "Initial JS + CSS payload",
            values: ["371 KB entry only; not a full-payload measure", "505.5 KB raw / 151.4 KB gzip across 7 files", "unique /assets JS+CSS referenced by index.html"],
            emphasis: true
          },
          {
            label: "Route delivery",
            values: ["Application routes lived in the entry", "76 deferred JS chunks; 82 JS chunks total", "dist/assets inventory"]
          },
          {
            label: "Vendor cache isolation",
            values: ["An app edit invalidated 110 KB gzip of vendor code", "react/data/net/state chunks hash independently", "vite.config.ts advancedChunks"]
          },
          {
            label: "Budget visibility",
            values: ["500 KB default silently accepted the 371 KB entry", "300 KB warning + npm run size in CI", "8b82d13 · ci.yml"]
          }
        ],
        footnote:
          "The 371 KB baseline is the repository's documented single-entry figure. It is not directly comparable to the 505.5 KB total because the current measure includes CSS and every index.html preload; the case study does not turn that mismatch into a fake percentage improvement.",
        emphasisLast: false
      },
      {
        title: "Money-path corrections",
        description:
          "Each row replaces an ambiguous or overpayable path with a durable state and a checkable guard.",
        columns: ["Failure mode", "Before", "Current guard", "Proof"],
        rows: [
          {
            label: "Return refund",
            values: ["Gateway-paid returns credited wallet only", "Gateway-paid returns use durable provider refund; wallet/COD/manual stay wallet", "3223e9c · TestReturnRefundGoesThroughTheGateway"],
            emphasis: true
          },
          {
            label: "Double refund",
            values: ["Webhook resubmitted; cap read wallet credits", "Notification records provider refund; cap reads refunds", "43a6120 · M1/M3/M4/M5"]
          },
          {
            label: "Dispute split",
            values: ["Unguarded UPDATE; buyer paid intent/2", "Claim row + RowsAffected in same tx; cap at earned commission; no journal yet", "1f10b8e · migration 00040"],
            emphasis: true
          },
          {
            label: "Escrow accounting",
            values: ["Wallet balances without balanced journals", "Double-entry + deferred zero-sum trigger on posted journals", "e2c4056 · migration 00043"]
          },
          {
            label: "Captured-order cancel",
            values: ["Cancellation could fight captured escrow", "Guarded transition refuses cancellation after capture", "a3d9994"]
          },
          {
            label: "Rupiah arithmetic",
            values: ["float64 and tolerance comparisons", "IDR int64 on core paths; exact webhook/reconcile equality; named float boundaries remain", "b023a80 → 7722c22"],
            emphasis: true
          },
          {
            label: "COD payout",
            values: ["Seller could withdraw money a refused delivery reverses", "Holds/reservations + scheduled release", "b3ab3d5 · fbab73f"]
          },
          {
            label: "Ledger posting",
            values: ["Wallet movement could proceed with no accounting row", "Selected strict postings; best-effort postings log failures and reconcile resulting drift", "ledger_postings.go · postLedger/postLedgerStrict"],
            emphasis: true
          }
        ],
        footnote:
          "The ledger and refund designs separate database state from provider I/O. A pending refund is visible work, not a false success. Strict posting, best-effort posting and the unjournaled dispute split are deliberately distinguished; reconciliation is not a guarantee that every missing journal is discovered.",
        emphasisLast: false
      },
      {
        title: "Audit findings converted into structural guards",
        description:
          "The four criticals were composition errors: each component looked correct alone, but the interaction was unsafe.",
        columns: ["Finding", "Impact", "Structural guard", "Regression evidence"],
        rows: [
          {
            label: "SSE 500",
            values: ["Orders/chat/live streams failed in every environment", "Forward optional writer interfaces; middleware order fixed", "sse.spec.ts · 27c360e"],
            emphasis: true
          },
          {
            label: "Published JWT default",
            values: ["Production could mint admin tokens with a repository-known key", "No compose default; APP_ENV enum; public/low-entropy deny-list", "config_test.go · 8a014c2"]
          },
          {
            label: "Service-worker leak",
            values: ["Next user could read cached orders/wallet/account data", "Never cache /api or /uploads; purge on identity change", "555f49e · POSTMORTEM.md"],
            emphasis: true
          },
          {
            label: "Migration false confidence",
            values: ["20 migrations had never really executed", "Real scratch dry-run + StatementBegin/End + repair order", "3228256 · CORRECTIONS.md"]
          },
          {
            label: "Mutation false pass",
            values: ["Skipped/misrouted mutants were reported green", "Fail on skip; derive package; test anchors and witnesses", "3b9ce88 · d5d3e13"],
            emphasis: true
          }
        ],
        footnote:
          "The postmortem is retained because a quiet README correction would hide why the guard exists and what it is designed to prevent.",
        emphasisLast: false
      },
      {
        title: "Verification and operations",
        description:
          "The release gate is broad, but each row states what the evidence does — and does not — establish.",
        columns: ["Gate", "Current evidence", "What it proves", "Limit"],
        rows: [
          { label: "Go suite", values: ["473 functions; local full run passed", "unit/race-oriented behavior and source guards", "8.7% overall; repository ~1.1%"] },
          { label: "Web suite", values: ["154 Vitest tests passed", "sanitizer, state and client regressions", "jsdom is not a visual browser"] },
          { label: "Playwright", values: ["46 tests; release job green", "auth, cart, checkout, PDP, SSE and errors", "one worker; seeded demo stack"], emphasis: true },
          { label: "Mutation harness", values: ["65 witnesses; backend job green", "protected guards fail when attacked", "source-text anchors need maintenance"] },
          { label: "PostgreSQL integration", values: ["13 named tests in CI", "money, search, carrier, invoice, review and session SQL", "not every service path"], emphasis: true },
          { label: "Fresh schema", values: ["69 migrations; 30 products; 42 demo orders", "migrate + seed on PostgreSQL 18", "demo data is not production history"] },
          { label: "Recovery", values: ["restore, PITR and TLS jobs green", "dump/restore, WAL replay and handshake mechanics", "off-host WAL retention and cert renewal are operator decisions"], emphasis: true },
          { label: "Container gate", values: ["API/worker/web images built; web health green", "compose, non-root nginx and hardened headers", "no production orchestrator or load test"] }
        ],
        footnote:
          "Coverage is intentionally reported, not gated. The stronger money evidence is the combination of schema constraints, real-database tests and mutation witnesses.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "One marketplace transaction graph",
        detail:
          "Buyer, seller and admin shells share one identity, catalogue, order, payment, ledger and notification model. Multi-store checkout splits seller orders without creating a second version of the truth."
      },
      {
        title: "Money has a proof trail",
        detail:
          "Whole-rupiah IDR on core paths, guarded order/payment states, balanced posted journals, unique refund references and commission-capped disputes make most of the money path explainable. Best-effort posting gaps and unjournaled dispute splits remain explicit reconciliation work."
      },
      {
        title: "The audit findings became permanent guards",
        detail:
          "SSE middleware, JWT configuration, dispute resolution and service-worker caching now have structural fixes and named regressions instead of one-time patches."
      },
      {
        title: "The release is reproducible",
        detail:
          "The ff600f4 snapshot has 473 Go test functions, 154 web tests, 46 Playwright tests, 65 mutation witnesses, 13 real-database tests and a 9/9 release CI run."
      },
      {
        title: "Recovery was rehearsed",
        detail:
          "The pipeline restores a real dump, replays archived WAL into a second PostgreSQL instance and negotiates the TLS terminator instead of merely checking that scripts exist."
      },
      {
        title: "The boundary is explicit",
        detail:
          "Courier labels/rates, bank payout rails, object storage, guest tickets, account deletion, dispute-split journaling and remaining float boundaries are documented gaps. The MVP does not simulate partner success or claim production traction."
      }
    ],
    learnings: [
      "The most dangerous defects are composition errors. Two correct wrappers, defaults or cache strategies can still create an unsafe system.",
      "Money invariants belong in the state machine and schema where the path supports them. A UI check cannot stop a missed WHERE clause, and best-effort accounting still needs reconciliation.",
      "A mutation harness can lie. Skipped mutants, wrong packages and stale source anchors must fail the run rather than inflate the summary.",
      "Provider I/O does not belong inside the money transaction. Reserve durable state first, submit second, settle from evidence third.",
      "A real seeded browser run finds blank pages, stale selectors, SSE hangs and rate-limit interactions that unit tests cannot reproduce.",
      "Cache keys do not include authentication. Private API responses cannot be made offline-safe by adding Authorization to the request.",
      "Whole-rupiah migration is a sequence of vertical slices with exact equality and green gates, not a single type rename.",
      "Corrections and postmortems are product artifacts. Recording the false pass is more useful than silently replacing the old claim."
    ],
    nextSteps: [
      "Integrate one courier sandbox for label purchase and live rates, keeping the signed tracking webhook and ownership gates intact.",
      "Add a real payout rail only after a banking partner is available; until then, keep the CSV/batch workflow explicitly operator-run.",
      "Choose an object-storage or persistent-volume strategy before supporting multiple API replicas; local uploads are the current media boundary.",
      "Design account deletion/anonymisation and guest-ticket anti-spam before enabling either destructive or public support flow.",
      "Expand the 13 real-database integration tests around PlaceOrder, CancelOrder, full/partial refunds, dispute resolution and payout release; add a journal for dispute splits and decide which best-effort postings should become strict.",
      "Add saved-payment-method UI only if the selected gateway supports the required token and consent model.",
      "Give live-chat moderation an identity and roster model before claiming ban/kick workflows; current chat is ephemeral and name-based.",
      "Before a production pilot, configure off-host WAL retention, base-backup frequency, certificate renewal, real secrets, monitoring and load tests; none is implied by the current CI badge.",
      "Add small-viewport and dark-mode visual CI runs. The mobile bottom bar is class/state proven, and dark mode has component tests, but neither has a full visual gate."
    ],
    evidence: [
      {
        label: "GitHub repository",
        href: "https://github.com/davinakmalyasha/VinCommerce"
      },
      {
        label: "README and local quickstart",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/README.md"
      },
      {
        label: "Architecture",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/ARCHITECTURE.md"
      },
      {
        label: "Known gaps and closure history",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/BACKLOG.md"
      },
      {
        label: "Audit postmortem",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/POSTMORTEM.md"
      },
      {
        label: "Corrections log",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/CORRECTIONS.md"
      },
      {
        label: "Backup, PITR and TLS runbook",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/docs/RUNBOOK.md"
      },
      {
        label: "CI workflow",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/.github/workflows/ci.yml"
      },
      {
        label: "Mutation checker",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/cmd/mutation-check/main.go"
      },
      {
        label: "Whole-rupiah IDR type",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/internal/domain/money.go"
      },
      {
        label: "Money-safety constraints",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/internal/db/migrations/00040_money_safety_and_hot_path_indexes.sql"
      },
      {
        label: "Double-entry schema and zero-sum trigger",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/internal/db/migrations/00043_double_entry_ledger.sql"
      },
      {
        label: "Whole-rupiah migration",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/backend/internal/db/migrations/00060_whole_rupiah_money.sql"
      },
      {
        label: "Playwright configuration",
        href: "https://github.com/davinakmalyasha/VinCommerce/blob/main/web/playwright.config.ts"
      },
      {
        label: "MVP release",
        href: "https://github.com/davinakmalyasha/VinCommerce/releases/tag/v0.1.0-mvp"
      },
      {
        label: "9/9 release CI run",
        href: "https://github.com/davinakmalyasha/VinCommerce/actions/runs/41776251070"
      },
      {
        label: "Initial commit",
        href: "https://github.com/davinakmalyasha/VinCommerce/commit/64c4151"
      },
      {
        label: "Double-entry ledger",
        href: "https://github.com/davinakmalyasha/VinCommerce/commit/e2c4056"
      },
      {
        label: "Final IDR vertical",
        href: "https://github.com/davinakmalyasha/VinCommerce/commit/7722c22"
      },
      {
        label: "364-commit history",
        href: "https://github.com/davinakmalyasha/VinCommerce/commits/main"
      }
    ]
  },
  {
    id: 7,
    title: "Centrum Badminton — Venue Operations Platform",
    category: "Client Work · Venue SaaS",
    year: "2026",
    num: "07",
    status: "Deployed",
    description:
      "Public landing page and staff PWA for a Cirebon badminton arena, backed by a project-scoped Go/AgentsProxy API for bookings, cash/QRIS, kantin, reports, push and a data-grounded AI assistant.",
    tagline:
      "The booking desk, the court schedule and the money ledger in one staff PWA.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript 5.9",
      "Tailwind CSS 4",
      "Go 1.27",
      "Chi",
      "PostgreSQL",
      "Redis 8",
      "pgx",
      "Google ADK",
      "Supabase Edge",
      "pg_cron",
      "PWA",
      "Web Push",
      "Vercel",
      "Vitest"
    ],
    images: [
      "/imgOrIcon/projects/centrum/centrum-cover.svg",
      "/imgOrIcon/projects/centrum/centrum-landing.png",
      "/imgOrIcon/projects/centrum/centrum-dashboard.png",
      "/imgOrIcon/projects/centrum/centrum-schedule.png",
      "/imgOrIcon/projects/centrum/centrum-booking.png",
      "/imgOrIcon/projects/centrum/centrum-payments.png",
      "/imgOrIcon/projects/centrum/centrum-reports.png",
      "/imgOrIcon/projects/centrum/centrum-kantin.png",
      "/imgOrIcon/projects/centrum/centrum-ai.png",
      "/imgOrIcon/projects/centrum/centrum-architecture.svg"
    ],
    imageCaptions: [
      "The official Centrum Badminton Arena mark and the two-repository platform inventory.",
      "Public landing: bilingual ID/EN, live pricing, availability and WhatsApp booking from a seeded local stack.",
      "Owner dashboard: today's court payments, kantin revenue, bookings, occupancy and live-court state.",
      "Schedule: eight seeded facilities, day/evening pricing bands and database-backed maintenance blocks.",
      "New booking: court/date/time selection, customer details and a server-priced confirmation summary.",
      "Payments on an empty seeded day: Rp0, zero transactions and a clear booking CTA instead of invented revenue.",
      "Financial report: monthly court revenue, expenses, court-only net and occupancy from seeded data.",
      "Kantin POS: six seeded products with stored prices, stock and category filters.",
      "AI assistant: role-aware prompt suggestions; no model response is fabricated in the screenshot.",
      "Next.js owns the staff session and UI contract; AgentsProxy owns tenant data, booking rules, money writes and the ADK runtime."
    ],
    galleryTitle: "Inside the venue desk",
    galleryDescription:
      "Real screens captured from the committed frontend/backend running against an isolated seeded PostgreSQL + Redis stack, plus the two-repository architecture.",
    linkGithub: "https://github.com/davinakmalyasha/CentrumBadminton",
    linkDemo: "https://centrum-badminton.vercel.app",
    role: "Freelance Engineer",
    timeline: "22 Aug 2026 — Now",
    overview:
      "Centrum Badminton Arena is a public booking site plus an internal operations PWA for a Cirebon venue. The Next.js frontend handles the landing page, staff UI, server actions and same-origin API shims. The backend lives in the separate AgentsProxy repository: a Go/chi project tenant that owns staff auth, court availability, bookings, cash/QRIS payments, kantin stock and sales, reports, push reminders and the ADK-powered assistant.",
    context: [
      "Centrum is two products in one deployment. The public landing is bilingual, shows date-aware prices and availability, and sends visitors to a WhatsApp deep link. The staff PWA covers the daily operating loop: dashboard, court timeline, manual booking, customer and payment ledgers, recurring series, blocks, expenses, owner settings, kantin POS/stock, financial reports and an AI assistant. The UI is mobile-first and installable, but authenticated HTML is private/no-store and is never cached by the service worker.",
      "The frontend main is 4843d1c with 98 commits, including staff MFA and secure enrollment. The working tree still has 10 unrelated changes across reports, customers, payments, navigation and guard plus two untracked components. It contains 21 page files, six same-origin API route files and 209 Vitest cases across 17 files; the current run is 208 pass and one appnav failure against the dirty pegawai settings route. The backend is AgentsProxy: the local baseline is 6ad765b / origin/main ea35267, and live is 7114283. Its Centrum project has 13 feature modules, 71 custom endpoint registrations, 18 project tables, 92 Go test functions and 19 domain tools plus the global tenant_info tool. At current local HEAD, Centrum uses 71 custom endpoints plus 25 shared endpoints: five project records routes and 20 global auth/agent/push/report routes.",
      "The platform began on 22 August 2026 with a Next.js/Supabase/Gemini implementation. On 29 September it moved to the AgentsProxy connector and proxy agent endpoint; the backend then gained tenant-scoped sessions, durable delivery, an ADK runtime and project-schema isolation. In October it added push, scheduled logical backups/restore smoke and deferred report jobs; backup encryption/offsite controls arrived later. In November, Centrum moved to /v1/p/centrum and project_centrum, added deploy gates and a measured performance program. The live frontend and backend are deployed on Vercel; the public site and health endpoints are reachable.",
      "The backend safety layer is committed and live API 7114283 includes the #166 hardening: staff MFA, human approval for mutating agent tools, token metering, least-privilege database roles and one-use report tickets. The local branch ops/restore-grants at 6ad765b and origin/main ea35267 add the #178 restore-grants fix; live is one merge behind. The Centrum frontend MFA flow is committed at 4843d1c, but its Vercel deployment is not verified. The working tree still has 10 unrelated changes and one appnav failure, while agent approvals and metering UX remain absent."
    ],
    scope: [
      "Public site: ID/EN landing, date-aware day/evening pricing, availability board, facilities/location/reviews, SEO/JSON-LD and WhatsApp booking.",
      "Staff operations: dashboard, schedule timeline, booking create/extend/confirm/check-in/complete/cancel/no-show, customers, notes and court blocks.",
      "Money: cash/QRIS payment ledger, partial/overpayment checks, tombstones, court revenue, expenses and CSV/XLSX exports.",
      "Kantin: POS, products, stock ledger, atomic sales, void/restore, COGS/top-product reporting and sales history.",
      "Recurring and settings: weekly series generation/pause/end, facilities, pricing, operating hours, staff accounts and role-aware navigation.",
      "AI and reporting: ADK chat, role-tiered tools, closing summaries, synchronous/deferred Excel reports and download tickets.",
      "Platform: PWA/offline shell, Web Push registry and Edge delivery, project-scoped Go API, PostgreSQL/RLS, Redis quotas/cache, CI/deploy/backup drills."
    ],
    constraints: [
      "Two repositories: the frontend never contains database, LLM, service-role or VAPID private keys; all privileged calls go through Next.js server code.",
      "Frontend session cookie max-age is 30 days, but AgentsProxy enforces a 7-day session TTL. The README's 30-day claim and layout's 'permanent' comment are stale.",
      "The live backend is 7114283; the local baseline is 6ad765b / origin/main ea35267. The #166 safety layer is live; #178 is local. MFA is committed at 4843d1c, but its deployment is unverified, the current suite has one appnav failure, and approvals/metering remain unintegrated.",
      "Pegawai can create payments, but backend payment list/get/patch/delete are owner-only; the owner-only read/precheck breaks intended staff payment/report flows.",
      "Frontend kantin aggregates/exports include voided sales in several views even though backend money aggregates exclude them; court-only 'net' excludes COGS and payroll.",
      "Normal frontend writes do not send Idempotency-Key even though the backend supports optional keys for bookings, payments, kantin sales and member top-ups.",
      "WhatsApp booking is a real deep link, but booking notifications are only queued/logged; no customer WhatsApp message is actually transmitted.",
      "There is no WebSocket data path. Availability polls every five seconds, pauses when hidden, and is bounded by a 10-second origin cache and 30-second public edge cache.",
      "Agent availability omits court blocks, stock tools use sports_inventory instead of the POS's sports_kantin_products, and public-chat relay does not forward the backend's anonymous cookie."
    ],
    challenges: [
      "Preventing double bookings while several staff members create, extend, cancel and block the same court slots.",
      "Keeping quoted price, final booking price, payments and reports consistent across partial payments and edits.",
      "Making kantin sales and stock changes atomic so a retry cannot create a second sale or silently lose inventory.",
      "Keeping owner and pegawai permissions aligned across a separate Next.js frontend and Go backend.",
      "Delivering availability, push, reports and AI on a low-cost serverless stack without pretending queued work is live delivery.",
      "Measuring latency and cold starts honestly when edge/network time dominates the Go handler.",
      "Layering MFA, approvals, metering and least-privilege roles without shipping a backend contract the frontend cannot use."
    ],
    solutions: [
      "A PostgreSQL GiST exclusion constraint rejects overlapping live bookings; court-block triggers and compare-and-set status updates backstop the handler.",
      "Server-side date-aware pricing, row locks, effective-price checks, payment tombstones and database triggers recalculate unpaid/partial/paid state.",
      "One tenant transaction writes the sale, items, guarded stock updates and movements; void locks the sale and restores only tracked stock.",
      "Next.js keeps the bearer token in an httpOnly cookie and forwards it server-side; AgentsProxy resolves the live user/role on every request and applies RLS plus feature gates.",
      "Five-second polling with hidden-tab pause, bounded public caches, durable notify/report jobs, Edge drivers and explicit degraded states instead of fake success.",
      "Server-Timing, instance IDs, cache-busted probes and traffic-derived SLO histograms separate application, database, Redis, edge and cold-start costs.",
      "The new safety layer is not a clean release until the committed MFA frontend is green, approval inboxes/retries and metering UX are added, and both repositories pass the release gate."
    ],
    highlights: [
      { label: "Commits", value: "98 + 417", note: "frontend + shared backend" },
      { label: "Frontend pages", value: "21", note: "18 protected staff pages" },
      { label: "Project tables", value: "18", note: "project_centrum + FORCE RLS" },
      { label: "Tests", value: "209 + 92", note: "208 pass · 1 appnav failure" }
    ],
    architecture: {
      summary:
        "Centrum is a Next.js 16 frontend and a project-scoped Go/chi backend in AgentsProxy. The browser talks to Next.js; server components, actions and six same-origin shims forward an httpOnly session token to /v1/p/centrum, /v1/auth, /v1/agent and /v1/reports. PostgreSQL holds project_centrum plus staff/ADK sessions, clients and usage; Redis holds agent history, quota, rate limits, caches and report tickets. An OpenAI-compatible provider runs the ADK assistant with 19 Centrum tools. Supabase Edge/pg_cron drives push reminders and deferred reports. The MFA frontend is committed at 4843d1c, but its deployment is unverified; approval/metering UX is still absent, and the local safety layer is not a clean cross-repo release.",
      diagram: "/imgOrIcon/projects/centrum/centrum-architecture.svg",
      components: [
        {
          name: "Next.js frontend",
          tech: "CentrumBadminton · Next.js 16.4.6 · React 19 · TypeScript · Tailwind 4",
          role: "Public landing, login, 18 protected staff pages, server actions, metadata/SEO and the installable PWA shell. It owns presentation and the browser session cookie, not business truth."
        },
        {
          name: "Same-origin edge",
          tech: "src/app/api · src/proxy.ts · six shim files · eight exported methods",
          role: "Availability, health, public chat, push subscription and report export/download relays. CSP nonces, private/no-store staff HTML and server-side token forwarding live here."
        },
        {
          name: "Project API",
          tech: "AgentsProxy · Go/chi · /v1/p/centrum · 13 modules · 71 endpoints",
          role: "Availability, bookings, court blocks, customers, expenses, facilities, inventory, kantin, members, payments, pricing, series and users, plus shared tenant records."
        },
        {
          name: "Identity and tenant boundary",
          tech: "/v1/auth · public.staff_sessions · project router · feature gates · RLS",
          role: "Email/password login, live role/is_active resolution, owner/pegawai checks, tenant quarantine, project/schema pinning and per-client/project rate limits."
        },
        {
          name: "PostgreSQL record",
          tech: "project_centrum · 18 tables · pgx · tenant transactions · FORCE RLS",
          role: "Bookings, payments, kantin, members, pricing, series, users and tenant records, with exclusion constraints, triggers, tombstones and explicit tenant predicates."
        },
        {
          name: "Redis and agent runtime",
          tech: "Redis 8 · ADK sessions · 19 Centrum tools · role-tiered caps",
          role: "Agent history/quota counters, rate limits, cache/singleflight and report tickets. Staff and ADK sessions are PostgreSQL-backed; the assistant is bounded by turn time, model-call and daily-call caps."
        },
        {
          name: "Jobs, push and reports",
          tech: "pg_cron · Supabase Edge · private report storage · Web Push",
          role: "Reminder delivery, deferred Excel jobs, report reaping and push endpoint pruning. Booking notifications remain queue/log infrastructure rather than live WhatsApp delivery."
        },
        {
          name: "Local safety commit",
          tech: "AgentsProxy 6ad765b · MFA · approvals · metering · least-privilege roles",
          role: "Adds staff TOTP, single-use tool approvals, token reservations, split runtime roles and one-use report tickets. It builds and passes Centrum tests. MFA UI is committed at 4843d1c, but deployment is unverified; approvals/metering remain unintegrated and the release is not a clean cross-repo gate."
        }
      ],
      flow: [
        "A visitor loads the Next.js landing page or a staff member opens /app. The optimistic proxy checks cookie presence only; the protected layout validates the session through /v1/auth/me.",
        "Login posts tenant_id/email/password to AgentsProxy. Next.js stores the returned bearer token in an httpOnly __Host-proxy_session cookie in production; browser JavaScript never reads it.",
        "A page or server action calls proxyFetch. Next.js attaches X-Session-Token from the cookie, or an optional client-token cookie, and calls the Go origin with no-store semantics.",
        "AgentsProxy hashes the token, resolves public.staff_sessions and the live project user, checks tenant status/features/role, then enters a tenant transaction with app.tenant_id and the project search_path.",
        "Booking creation resolves the active pricing rule inside the transaction, ignores ordinary client price while honoring an owner-only override, checks blocks and inserts the booking. The GiST exclusion constraint rejects overlaps with SQLSTATE 23P01 → HTTP 409.",
        "Payment create locks the booking, computes effective price and already-paid total, rejects overpayment and writes a tombstone-aware ledger; triggers recalculate payment_status.",
        "Kantin sale creation validates products, aggregates duplicate lines, inserts the sale/items, guards stock updates and writes movements in one transaction. Void locks and reverses only tracked stock.",
        "The browser polls the same-origin availability shim every five seconds while visible. The backend includes bookings and blocks; origin and edge caches bound freshness rather than guaranteeing it.",
        "AI chat goes through /v1/agent into ADK. The runtime derives tenant/role server-side, loads the role-tiered tool set, applies concurrency/turn/model-call/daily caps and stores sessions per tenant/role/user.",
        "Push subscriptions use a same-origin shim that forwards the httpOnly token. pg_cron/Edge handles reminders and deferred report jobs; private storage plus short-lived tickets serve Excel downloads."
      ],
      boundaries: [
        "The frontend contains no database, LLM, service-role or private VAPID key; NEXT_PUBLIC_* values are public by design.",
        "AgentsProxy is the final authorization and pricing authority. Hidden owner menus are not a security boundary, and the current pegawai payment mismatch is documented rather than disguised.",
        "The browser cookie lasts 30 days while the backend session lasts 7; effective access ends at the backend TTL unless the session is refreshed/reissued.",
        "Every project table is intended to have ENABLE + FORCE ROW LEVEL SECURITY, with explicit tenant predicates and schema pinning as additional checks.",
        "Backend idempotency is optional and keyed per operation; the current frontend connector does not send Idempotency-Key, so normal UI retries are not fully protected.",
        "The service worker never caches /app HTML; authenticated responses are private/no-store, and only the offline shell/static assets are cached.",
        "Availability is polling with bounded caches, not a WebSocket stream or a five-second freshness SLA.",
        "WhatsApp notifications are not live delivery; push/report jobs are real infrastructure, but customer messaging still needs a provider integration.",
        "MFA is committed at frontend 4843d1c, but its live deployment is unverified; the current 209-test run has one appnav failure and approval/metering UI is still missing."
      ],
      recovery: [
        "Backend timeout/5xx is shown as an honest data-unavailable state, not an empty list or forced logout; only definitive auth failures redirect to login.",
        "Booking conflicts return 409; tenant transactions retry PostgreSQL deadlocks up to three times with bounded backoff.",
        "Payment deletion is a tombstone and triggers recalculate status; kantin void is guarded and restores tracked stock through explicit movements.",
        "Deferred report jobs are claimed, retried up to three attempts, reaped when stale and stored privately; the current local safety layer uses a 10-minute one-use ticket. The live deployment's ticket TTL was not re-verified.",
        "Web Push delivery uses bounded attempts, prunes 404/410 endpoints and holds missing subscriptions without burning retries.",
        "Production backups run at two two-hour offsets, include ownership/ACLs, restore into scratch PostgreSQL and smoke as app_runtime; PITR is intentionally not enabled.",
        "Deploy stages a production build without an alias, smokes the staged URL, promotes it, smokes the alias and restores the previous deployment if post-promotion checks fail.",
        "The current backend builds, but the release is not a clean cross-repo gate: the MFA frontend is committed with one failing appnav test, approval/metering responses have no UI, and the new runtime roles/environment requirements still need full CI and the production gate."
      ]
    },
    decisions: [
      {
        title: "Separate frontend and backend repositories",
        context:
          "The venue needed a focused Next.js product while the Go backend also serves other frontends and machine agents.",
        options: ["Single monorepo", "Supabase-only frontend", "Separate Next.js and AgentsProxy repositories"],
        chosen:
          "Keep CentrumBadminton as the frontend and implement the tenant under AgentsProxy/projects/centrum with /v1/p/centrum and project_centrum.",
        why:
          "The frontend stays deployable and secret-free, while the backend can enforce shared auth, tenant, quota, agent and operations contracts.",
        tradeoff:
          "Cross-layer role and response-shape mismatches become harder to see; the pegawai payment issue and local MFA incompatibility are direct examples."
      },
      {
        title: "Keep the bearer token behind Next.js",
        context:
          "A browser-held token or direct database connection would make the staff PWA a much larger security boundary.",
        options: ["Token in localStorage", "Direct Supabase/client access", "httpOnly cookie plus server-side proxy"],
        chosen:
          "Store the AgentsProxy token in an httpOnly __Host- cookie in production and forward it only from server components/actions/shims.",
        why:
          "JavaScript cannot read the credential, the backend remains the authority, and CSP/private headers can be applied consistently.",
        tradeoff:
          "Every privileged read/write needs a server path, and the frontend/backend session-TTL mismatch must be managed explicitly."
      },
      {
        title: "One project, one schema, one route prefix",
        context:
          "Legacy /v1/sports aliases and public sports tables made it too easy for a project tenant to collide with platform routing.",
        options: ["Shared public sports tables", "Vertical alias", "Project folder + project_centrum + /v1/p/centrum"],
        chosen:
          "A project manifest, generated imports, exact schema pinning, project-scoped sessions and /v1/p/<slug> as the only project surface.",
        why:
          "Routing, migrations, RLS and agent configuration all share one explicit tenant boundary.",
        tradeoff:
          "A larger migration cutover and stricter boot/deploy checks; the legacy alias was intentionally removed."
      },
      {
        title: "Let PostgreSQL prevent double booking",
        context:
          "Application checks alone race when two staff members book or extend the same court at the same time.",
        options: ["UI conflict check", "Application lock only", "GiST exclusion constraint plus transactional checks"],
        chosen:
          "A half-open tsrange exclusion constraint over active bookings, block triggers and compare-and-set lifecycle updates.",
        why:
          "The database rejects the overlap even if a handler path is missed, while adjacent slots remain valid.",
        tradeoff:
          "RLS/concurrency can produce deadlocks, so tenant transactions need bounded retry and clear 409 mapping."
      },
      {
        title: "Server-priced, transactional money writes",
        context:
          "Client price/totals, partial payments and kantin stock are all places where a convenient UI shortcut can corrupt the ledger.",
        options: ["Trust client totals", "Independent best-effort writes", "Server pricing plus one transaction per operation"],
        chosen:
          "Resolve price inside the booking transaction, lock payment rows, tombstone deletes and write kantin sale/items/stock/movements atomically.",
        why:
          "The stored price, payment status and stock ledger remain explainable after retries, edits and voids.",
        tradeoff:
          "More locking and trigger logic, and some invariants remain handler-only rather than database constraints."
      },
      {
        title: "Role-tiered ADK tools instead of an unrestricted agent",
        context:
          "The assistant can read revenue, change bookings and touch stock, so model access must follow the same tenant and role rules as the UI.",
        options: ["One full toolset for everyone", "Prompt-only restrictions", "Server-derived role tiers plus hard caps"],
        chosen:
          "Derive tenant/role on the server, expose 3 public / 12 pegawai / 20 owner tools including global tenant_info, and bound turns, model calls and daily usage.",
        why:
          "The model proposes tool calls, but identity, entitlement and budgets are enforced outside the prompt.",
        tradeoff:
          "Several tools still disagree with HTTP/UI semantics, and the local approval layer is not yet usable from Centrum."
      },
      {
        title: "Polling plus bounded caches, not a WebSocket claim",
        context:
          "The venue is low-volume and serverless; a persistent socket would add infrastructure without proving fresher data.",
        options: ["WebSockets", "Uncached polling", "Five-second polling with hidden-tab pause and bounded caches"],
        chosen:
          "Poll the same-origin shim while visible, cache public reads briefly at origin/edge and return degraded:true instead of painting free slots on failure.",
        why:
          "The product is simple and failure-honest, with measured cache/offload behavior rather than a realtime slogan.",
        tradeoff:
          "Freshness is bounded by cache TTLs and the UI does not provide push-based court updates."
      },
      {
        title: "Gate deploys and rehearse recovery",
        context:
          "A Vercel auto-deploy can promote code before migrations, smoke checks or rollback are ready.",
        options: ["Auto-deploy main", "Manual copy/paste deploy", "Stage → smoke → promote → smoke → rollback"],
        chosen:
          "Disable main auto-deploy, run migrate check, stage without alias, smoke, promote through the Vercel API, smoke the alias and restore the previous deployment on failure.",
        why:
          "The release contract is executable and the backend can roll back independently of DDL.",
        tradeoff:
          "More release orchestration and secrets; the new local supply-chain/role changes still need to pass the same gate."
      }
    ],
    roadmap: [
      {
        date: "22 AUG 2026",
        phase: "Phase 00 · Frontend foundation",
        title: "Next.js scaffold, schema and role auth",
        summary:
          "The original frontend starts as a Next.js 16 app with Supabase schema/RLS and owner/staff roles. This is the historical baseline, later replaced by AgentsProxy.",
        actions: ["0a9e432 Next.js scaffold and role auth", "Original venue schema and RLS"],
        decision: "Start with a focused venue product, not a generic booking framework.",
        evidence: [{ label: "Initial frontend commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/0a9e432" }],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 01 · Public booking",
        title: "Landing, availability and WhatsApp flow",
        summary:
          "The public site adds bilingual copy, realtime availability, pricing and a WhatsApp booking deep link.",
        actions: ["b027b82 landing and availability", "ID/EN content and WhatsApp CTA"],
        decision: "Keep public booking lightweight while the staff app owns the actual schedule record.",
        evidence: [{ label: "Landing commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/b027b82" }],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 02 · Management core",
        title: "Dashboard, schedule, bookings and payments",
        summary:
          "The internal app gains the daily operating loop: dashboard, court grid, booking CRUD, cash/QRIS payments and customer records.",
        actions: ["d4f3553 management core", "Booking/payment/customer data layer"],
        decision: "Model the venue workflow as one connected staff surface.",
        evidence: [{ label: "Management core", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/d4f3553" }],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Phase 03 · Owner tools",
        title: "Blocks, recurring series, reports and expenses",
        summary:
          "Owner-only operations expand to court blocks, recurring bookings, CSV reports, expenses and venue settings.",
        actions: ["ce665ee owner tools", "Series, reports/CSV, expenses and settings"],
        decision: "Separate daily staff work from owner configuration and financial controls.",
        evidence: [{ label: "Owner tools", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/ce665ee" }],
        status: "done"
      },
      {
        date: "22–23 AUG 2026",
        phase: "Phase 04 · AI and PWA",
        title: "Function-calling assistant, offline shell and push",
        summary:
          "The first Gemini assistant and closing-report flow land, followed by the PWA manifest, service worker, offline page, push support and icons.",
        actions: ["1732622 AI assistant and closing report", "734d7b7 PWA/offline/push and OG assets"],
        decision: "Make the staff tool installable and keep assistance tied to venue data.",
        evidence: [{ label: "AI assistant", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/1732622" }, { label: "PWA", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/734d7b7" }],
        status: "done"
      },
      {
        date: "24–25 AUG 2026",
        phase: "Phase 05 · Hardening and kantin",
        title: "Production guards plus atomic POS and stock",
        summary:
          "A hardening pass adds responsive/accessibility/security fixes, then kantin POS, stock, void, COGS and reporting with database RPCs.",
        actions: ["68a2eff production hardening", "75246c1 kantin POS", "fa71cee price/stock/atomic RPC guards"],
        decision: "Treat kantin money and stock with the same seriousness as court bookings.",
        evidence: [{ label: "Hardening", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/68a2eff" }, { label: "Kantin POS", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/75246c1" }],
        status: "done"
      },
      {
        date: "22 SEP 2026",
        phase: "Phase 06 · Backend domain",
        title: "Centrum lands in AgentsProxy",
        summary:
          "The Go backend adds facilities/bookings with a database no-overlap guarantee, lifecycle/payments/pricing, blocks/series/kantin, staff auth and the initial tool/report runtime.",
        actions: ["b13a8f7 facilities + booking exclusion", "a73d9a5 lifecycle/payments/pricing", "48cee76 blocks/series/kantin", "b1f770b staff auth", "51c6b3a agent tools/reports"],
        decision: "Move business rules behind one Go API instead of duplicating them in browser code.",
        evidence: [{ label: "Backend booking foundation", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b13a8f7" }, { label: "Centrum domain", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/a73d9a5" }],
        status: "done"
      },
      {
        date: "29 SEP 2026",
        phase: "Phase 07 · Proxy cutover",
        title: "Frontend replaces Supabase and Gemini",
        summary:
          "The connector, data layer, auth session and AI endpoint move to AgentsProxy. Supabase clients, migrations and direct Gemini/web-push dependencies are removed.",
        actions: ["bd4cf53 proxy connector", "e2f587b data-layer migration", "7a9b587 proxy session", "171c449 proxy agent endpoint"],
        decision: "Keep one backend contract for staff UI, public shims and agents.",
        evidence: [{ label: "Connector", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/bd4cf53" }, { label: "Data-layer migration", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/e2f587b" }],
        status: "done"
      },
      {
        date: "29–30 SEP 2026",
        phase: "Phase 08 · Tenant sessions and delivery",
        title: "Durable jobs and tenant-scoped identity",
        summary:
          "The backend adds serverless reminder/notification delivery, tenant-scoped session definers and a single-runtime-role migration rewrite without seeded credentials.",
        actions: ["91064cf durable delivery", "628ac4c tenant sessions", "86de7d2 migration rewrite"],
        decision: "Sessions and delivery must be tenant-safe before the frontend can rely on them.",
        evidence: [{ label: "Durable delivery", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/91064cf" }, { label: "Tenant sessions", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/628ac4c" }],
        status: "done"
      },
      {
        date: "1–2 OCT 2026",
        phase: "Phase 09 · Money and lifecycle correctness",
        title: "No Rp0 bookings, atomic statuses and real stock",
        summary:
          "Pricing and lifecycle fixes remove zero-price fallback, reprice extensions, make status changes atomic, align quoted hourly rates and implement a real kantin stock ledger.",
        actions: ["b6266b1 pricing/extension fixes", "dba7752 atomic booking status", "23a6bf5 quote/charge parity", "38d713c stock ledger"],
        decision: "Correctness changes ship as named failure-mode fixes with regression coverage.",
        evidence: [{ label: "Pricing fix", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b6266b1" }, { label: "Atomic lifecycle", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/dba7752" }],
        status: "done"
      },
      {
        date: "2–4 OCT 2026",
        phase: "Phase 10 · ADK and reports",
        title: "ADK runtime, Postgres sessions and durable exports",
        summary:
          "The old agent loop is replaced by ADK with proven context/tool/budget paths, Postgres-backed sessions and durable report storage; Telegram is removed.",
        actions: ["014ecbd ADK loop", "83e924e session migration", "631f7cc delete old loop", "7426926 durable reports"],
        decision: "Own the agent runtime contract instead of layering another framework over the old one.",
        evidence: [{ label: "ADK loop", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/014ecbd" }, { label: "Old loop removal", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/631f7cc" }],
        status: "done"
      },
      {
        date: "14–19 OCT 2026",
        phase: "Phase 11 · Push, backups and async reports",
        title: "Reminders and recovery become real infrastructure",
        summary:
          "Push registry/driver and Edge reminders land, followed by scheduled logical backups/restore smoke and deferred Excel report jobs. Encryption and offsite controls are added later in bb7513e.",
        actions: ["2c23959 push registry", "dd937da Edge reminder driver", "46ce8ff backup/restore", "24ce784 deferred reports"],
        decision: "A queued job or backup is not complete until its driver/restore path is proven.",
        evidence: [{ label: "Push registry", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/2c23959" }, { label: "Backup/restore", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/46ce8ff" }],
        status: "done"
      },
      {
        date: "31 OCT 2026",
        phase: "Phase 12 · Frontend security",
        title: "Nonce CSP, host-only cookie and lighter exports",
        summary:
          "The frontend adds per-request nonce CSP, __Host- session cookie, optional distributed rate limiting and a smaller server-only XLSX writer.",
        actions: ["cc3e594 nonce CSP + host cookie", "2cc5b09 distributed limiter", "09c8a37 write-excel-file"],
        decision: "Harden the browser/server boundary without pushing secrets into the client.",
        evidence: [{ label: "CSP and cookie", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/cc3e594" }, { label: "XLSX writer", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/09c8a37" }],
        status: "done"
      },
      {
        date: "20–23 NOV 2026",
        phase: "Phase 13 · Project isolation",
        title: "One project, one schema, /v1/p/centrum",
        summary:
          "AgentsProxy introduces project folders/schemas/generated imports, moves Centrum tables to project_centrum and makes /v1/p the only project surface; the frontend cuts over in PR #18.",
        actions: ["baffa20 project folders/schemas", "86796bf project_centrum", "8bf75c0 /v1/p only", "e3440b7 frontend route cutover"],
        decision: "Remove legacy vertical aliases and make the tenant boundary explicit end to end.",
        evidence: [{ label: "Project schema", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/86796bf" }, { label: "Route cutover", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/8bf75c0" }, { label: "Frontend PR #18", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/e3440b7" }],
        status: "done"
      },
      {
        date: "23–25 NOV 2026",
        phase: "Phase 14 · Security and deploy closure",
        title: "Tenant/auth/RLS/backup/config hardening",
        summary:
          "A broad hardening sequence closes route, auth, RLS, backup, config and deploy-order gaps, tenant-scopes ADK sessions/usage and adds a staged promote/rollback gate.",
        actions: ["fa6f4f3 route/auth/RLS/backup", "07e6676 ADK tenant scope", "6a5a8c9 login/push/audit/report logs", "5078223 tenant/feature boundaries", "dbf8225 deploy gate"],
        decision: "Turn each audit finding into a structural guard or executable release check.",
        evidence: [{ label: "Hardening pass", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/fa6f4f3" }, { label: "Deploy gate", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/dbf8225" }],
        status: "done"
      },
      {
        date: "26–28 NOV 2026",
        phase: "Phase 15 · Measured performance",
        title: "Round-trip cuts, single-pass money and cold attribution",
        summary:
          "The backend reduces tenant/auth/usage round trips, collapses money summaries, adds pricing cache and stampede guards, and instruments network/app/cold latency separately.",
        actions: ["594b18b round-trip and edge-cache pass", "9e7701d single-pass money range", "8edb179 cache/fold batch", "65f7c61 agent stampede guards"],
        decision: "Optimize measured round trips and edge behavior, not query plans that are already sub-millisecond.",
        evidence: [{ label: "Round-trip pass", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/594b18b" }, { label: "Money single-pass", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/9e7701d" }, { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" }],
        status: "done"
      },
      {
        date: "28 NOV 2026",
        phase: "Phase 16 · Committed baseline",
        title: "Local hardening commit ahead of origin",
        summary:
          "db8a2d9 records the exhaustive P0/P1 hardening pass, followed by bb7513e and the #166 merge. Live API 7114283 now includes that hardening; origin/main ea35267 adds the #178 restore-grants fix, which is not live.",
        actions: ["407 commits at db8a2d9", "92 Centrum Go tests passed", "live 7114283 includes #166; #178 local"],
        decision: "Keep each committed local baseline distinct from production and later release-candidate work.",
        evidence: [{ label: "Backend repository", href: "https://github.com/davinakmalyasha/AgentsProxy" }],
        status: "done"
      },
      {
        date: "28–29 NOV 2026",
        phase: "Phase 17 · Local safety commit",
        title: "MFA, approvals, metering and least privilege",
        summary:
          "Frontend 4843d1c commits staff MFA and secure enrollment. The backend safety layer is in live 7114283 via #166: staff TOTP, approvals, metering, least privilege and one-use report tickets. The current 209-test run is 208 pass / 1 appnav failure; approvals/metering UX remain absent, and the working tree still has 10 unrelated changes.",
        actions: ["4843d1c staff MFA + enrollment", "Live 7114283 includes #166", "209 tests: 208 pass / 1 appnav failure", "Live #178 + MFA frontend deploy pending"],
        decision: "Do not present a locally committed safety layer as shipped until the whole cross-repo contract works.",
        evidence: [{ label: "Backend repository", href: "https://github.com/davinakmalyasha/AgentsProxy" }],
        status: "current"
      }
    ],
    optimizationTitle: "Proof of correctness and performance",
    optimizationDescription:
      "Database invariants, measured round-trip reductions and dated frontend/backend baselines. Production staff/agent latency and real provider delivery are not invented.",
    optimizationTables: [
      {
        title: "Two-repository inventory",
        description: "Frontend main 4843d1c and current shared backend 6ad765b.",
        columns: ["Surface", "Measured", "Method / snapshot"],
        rows: [
          { label: "Frontend history", values: ["98 commits", "main · 4843d1c"] },
          { label: "Frontend pages", values: ["21 pages", "18 protected + landing/login/offline"], emphasis: true },
          { label: "API shims", values: ["6 files / 8 methods", "availability, health, chat, push, reports"] },
          { label: "Frontend tests", values: ["209 tests / 17 files", "208 pass · 1 appnav failure"], emphasis: true },
          { label: "Backend history", values: ["417 commits", "6ad765b · origin ea35267 · live 7114283"] },
          { label: "Centrum endpoints", values: ["71 project + 25 shared", "96 relevant at local HEAD"], emphasis: true },
          { label: "Project schema", values: ["18 tables / 20 migrations", "current local HEAD 6ad765b"] },
          { label: "Centrum tests", values: ["92 functions / 17 files", "go test ./projects/centrum/... passed"], emphasis: true },
          { label: "Agent tools", values: ["19 Centrum + tenant_info", "role tiers: public 3 / pegawai 12 / owner 20"] }
        ],
        footnote: "Local 6ad765b is clean; origin/main ea35267 is one merge ahead of live 7114283. MFA frontend is committed at 4843d1c, but deployment is unverified; approvals/metering remain unintegrated.",
        emphasisLast: false
      },
      {
        title: "Booking and money invariants",
        description: "What prevents a bad write even when the UI is wrong or two staff members act at once.",
        columns: ["Path", "Guard", "Limit"],
        rows: [
          { label: "Double booking", values: ["GiST tsrange exclusion + block trigger", "deadlocks retry; conflict maps to 409"], emphasis: true },
          { label: "Booking price", values: ["server pricing rule inside transaction", "ordinary client price ignored; owner override honored; no rule → 400"] },
          { label: "Lifecycle", values: ["validated transition + status predicate", "agent cancel semantics still differ"] },
          { label: "Payments", values: ["booking row lock + paid-sum + tombstone trigger", "aggregate cap is handler-only"], emphasis: true },
          { label: "Kantin sale", values: ["sale/items/stock/movements in one tx", "sale-total equality is application-only"] },
          { label: "Kantin void", values: ["locked sale + second-void refusal + tracked restore", "frontend still counts some voided sales"] },
          { label: "Member top-up", values: ["balance + ledger in one tx + scoped unique key", "no DB CHECK on balance"] },
          { label: "Tenant isolation", values: ["schema pin + explicit predicates + FORCE RLS", "role checks are mostly handler/middleware"] }
        ],
        footnote: "Frontend writes do not currently send Idempotency-Key, so backend retry protection does not cover normal UI double-submits.",
        emphasisLast: false
      },
      {
        title: "Measured backend optimization",
        description: "Production cache-busted probes and code-shape reductions recorded in docs/PERF-BASELINE-2026-11.md.",
        columns: ["Optimization", "Before", "After", "Evidence"],
        rows: [
          { label: "Facilities server p95", values: ["13.80 ms", "6.88 ms", "origin probe · 27 Nov"], emphasis: true },
          { label: "Availability server p95", values: ["14.99 ms", "7.84 ms", "origin probe · 27 Nov"], emphasis: true },
          { label: "Pricing server p95", values: ["14.26 ms", "7.32 ms", "origin probe · 27 Nov"], emphasis: true },
          { label: "Public Redis RTT", values: ["3 per request", "1 per request", "duplicate bucket removed"] },
          { label: "Tenant read DB RTT", values: ["4", "1 simple-protocol query", "SET LOCAL + SELECT"] },
          { label: "Closing report", values: ["3 sequential QueryRows", "1 row", "batch 2"] },
          { label: "Booking PATCH", values: ["3 SELECTs of same row", "1 SELECT + CAS UPDATE", "batch 2"] },
          { label: "Payment create", values: ["price + SUM SELECTs", "1 locked query", "batch 2"] },
          { label: "Money range summary", values: ["10 subqueries", "7", "migration 0016"] },
          { label: "RLS / indexes", values: ["per-row GUC / 17 unused indexes", "37 initplan policies / indexes dropped", "scale hardening"] }
        ],
        footnote: "Client p50 fell from roughly 90–118 ms to 63–69 ms in the parallel edge run; facilities/pricing saw 24/30 edge hits. Staff/admin/agent production SLOs remain insufficient until real traffic reaches 20 samples.",
        emphasisLast: false
      },
      {
        title: "Frontend performance baseline",
        description: "Documented 31 Oct 2026 production landing measurements with Chromium/PerformanceObserver; not a Lighthouse score.",
        columns: ["Metric / route", "Desktop cold", "Desktop warm", "Mobile warm"],
        rows: [
          { label: "TTFB", values: ["3.63 s", "1.16 s", "0.69 s"] },
          { label: "FCP", values: ["5.06 s", "1.64 s", "1.13 s"], emphasis: true },
          { label: "LCP", values: ["5.06 s", "1.64 s", "1.13 s"], emphasis: true },
          { label: "CLS", values: ["0", "0", "0"] },
          { label: "Load", values: ["5.68 s", "2.12 s", "1.93 s"] },
          { label: "Landing first-load JS", values: ["499 KB uncompressed", "shared floor ~471 KB", "route split"] },
          { label: "Management app JS", values: ["546 KB uncompressed", "page-specific ~30–80 KB", "authenticated"] }
        ],
        footnote: "Cold TTFB is the outlier. The landing chat is dynamically imported, XLSX is server-only/dynamic, and availability/Google reads are cached. /app was not measured because it requires auth.",
        emphasisLast: false
      },
      {
        title: "Verification, deployment and snapshots",
        description: "What is proven, what is live, and what still needs a clean release gate.",
        columns: ["Gate", "Evidence", "Result / boundary"],
        rows: [
          { label: "Frontend CI", values: ["historical run 45075781173", "green at 159 tests; current 209-test tree has 1 appnav failure"], emphasis: true },
          { label: "Backend live CI", values: ["live 7114283 includes #166", "security hardening is live"], emphasis: true },
          { label: "Local backend HEAD", values: ["6ad765b · origin ea35267", "92 Centrum tests pass"] },
          { label: "Safety commit", values: ["MFA UI committed 4843d1c; approvals/metering absent", "frontend deploy unverified; suite not green"] },
          { label: "Live routes", values: ["frontend 200 · health 200", "retired /v1/sports → 404; records → 401"] },
          { label: "Backup", values: ["two two-hour offsets + restore smoke", "no PITR on the free plan"] },
          { label: "Deploy", values: ["stage → smoke → promote → smoke", "previous deployment restored on failure"] },
          { label: "Releases", values: ["no Git tags/releases", "frontend package 1.0.0 is not a Git release"] }
        ],
        footnote: "Live 7114283 is one merge behind origin/main ea35267 (#178 restore-grants). The frontend MFA is committed but not verified in production.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "A complete venue operating loop",
        detail: "Public discovery, court schedule, booking lifecycle, payments, customers, blocks, recurring series, expenses, kantin, reports, settings and AI are connected in one staff PWA."
      },
      {
        title: "Database-backed booking correctness",
        detail: "Server pricing, half-open overlap exclusion, block triggers and compare-and-set lifecycle updates prevent the most expensive class of double-booking and price drift."
      },
      {
        title: "Transactional money and stock",
        detail: "Cash/QRIS ledgers, tombstones, payment-status triggers and atomic kantin sale/void flows make the stored financial and inventory state explainable."
      },
      {
        title: "Measured serverless performance",
        detail: "Public server p95 fell from about 14–15 ms to 7–8 ms by removing duplicate Redis and tenant DB round trips; edge hits and cold/network time are measured separately."
      },
      {
        title: "Deploy and recovery are executable",
        detail: "Staged promotion, smoke checks, rollback, scheduled backups, restore drills, push/report job drivers and daily performance guards are part of the platform rather than documentation-only plans."
      },
      {
        title: "The safety layer is bounded honestly",
        detail: "MFA, human approvals, metering and least-privilege roles are committed; live 7114283 includes #166. The frontend MFA deployment is unverified, #178 is local and approval/metering UI is still missing, so the full release is not called shipped."
      }
    ],
    learnings: [
      "A separate frontend/backend split only works when role and response contracts are tested together; hidden owner menus do not fix a backend 403.",
      "A booking constraint belongs in PostgreSQL. Application checks are still useful for messages, but the database must reject the overlap under concurrency.",
      "Payment and stock writes need one transaction and a visible ledger; a successful HTTP response is not proof that totals and inventory agree.",
      "Polling can be the honest realtime choice on a small serverless venue, but cache TTLs must be stated instead of hidden behind a five-second slogan.",
      "Measure round trips before tuning queries. The hot SQL was already sub-millisecond; the measurable win came from removing duplicate Redis and tenant-context calls.",
      "Queued is not delivered. WhatsApp deep links are real customer actions; notification jobs without a provider are infrastructure, not messaging.",
      "A committed safety layer is not a shipped release until the frontend can complete it. MFA is committed, but the suite is not green and approval/metering retries still need the full cross-repo gate."
    ],
    nextSteps: [
      "Fix the appnav test and the remaining working-tree changes, then deploy the committed MFA frontend through the production gate.",
      "Add the remaining Centrum frontend support for agent approval inbox/approve/deny/retry and metering UX; MFA enrollment/challenge/recovery is committed at 4843d1c.",
      "Align pegawai payment/report permissions with the intended staff workflow, or make the owner-only boundary explicit in the UI and tests.",
      "Exclude voided kantin sales from dashboard/report/export aggregates and add regression tests for revenue, COGS and profit.",
      "Send Idempotency-Key on booking/payment/POS writes and surface retry behavior instead of relying on disabled buttons alone.",
      "Align agent availability with court blocks and stock tools with the POS inventory; fix persona location and closing-report/skill mismatches.",
      "Forward the backend's agent_anon cookie through the public chat relay and support deferred report-job links in the download UI.",
      "Integrate a real WhatsApp provider if customer notifications are required, then test delivery, retries and opt-out rather than claiming queued messages are sent.",
      "Reconcile the 30-day frontend cookie with the 7-day backend session and update stale docs, metadata, migration notes and accounting labels."
    ],
    evidence: [
      { label: "Frontend repository", href: "https://github.com/davinakmalyasha/CentrumBadminton" },
      { label: "Backend repository", href: "https://github.com/davinakmalyasha/AgentsProxy" },
      { label: "Frontend README", href: "https://github.com/davinakmalyasha/CentrumBadminton/blob/main/README.md" },
      { label: "Backend architecture", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/ARCHITECTURE.md" },
      { label: "Centrum project manifest", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/projects/centrum/project.json" },
      { label: "Centrum migrations", href: "https://github.com/davinakmalyasha/AgentsProxy/tree/main/projects/centrum/migrations" },
      { label: "Booking implementation", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/projects/centrum/backend/bookings/feature.go" },
      { label: "Kantin implementation", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/projects/centrum/backend/kantin/feature.go" },
      { label: "Agent tools", href: "https://github.com/davinakmalyasha/AgentsProxy/tree/main/projects/centrum/agent/tools" },
      { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" },
      { label: "Hardening tracker", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/HARDENING-2026-11.md" },
      { label: "Frontend performance notes", href: "https://github.com/davinakmalyasha/CentrumBadminton/blob/main/docs/PERFORMANCE.md" },
      { label: "Frontend CI", href: "https://github.com/davinakmalyasha/CentrumBadminton/actions/runs/45075781173" },
      { label: "Backend live CI", href: "https://github.com/davinakmalyasha/AgentsProxy/actions/runs/46128863689" },
      { label: "Frontend initial commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/0a9e432" },
      { label: "Frontend proxy cutover", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/bd4cf53" },
      { label: "Backend booking constraint", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b13a8f7" },
      { label: "Project schema cutover", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/86796bf" },
      { label: "Live frontend", href: "https://centrum-badminton.vercel.app" },
      { label: "Live backend health", href: "https://agents-proxy-nine.vercel.app/healthz" }
    ]
  },
  {
    id: 8,
    title: "Faby Cion — Makeup Artist Landing Page",
    category: "Client Work · Editorial Landing Page",
    year: "2026",
    num: "08",
    status: "Deployed",
    description:
      "Static editorial landing page for a Jakarta makeup artist: typed rate card, 12-look filterable gallery, lightbox, booking process, FAQ, local SEO and WhatsApp conversion.",
    tagline:
      "A one-page portfolio where the content layer, the structured data and the design stay in sync.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Motion",
      "Playfair Display",
      "Plus Jakarta Sans",
      "JSON-LD",
      "next/image",
      "Vercel"
    ],
    images: [
      "/imgOrIcon/projects/mua/mua-cover.svg",
      "/imgOrIcon/projects/mua/mua-hero.png",
      "/imgOrIcon/projects/mua/mua-services.png",
      "/imgOrIcon/projects/mua/mua-portfolio.png",
      "/imgOrIcon/projects/mua/mua-process.png",
      "/imgOrIcon/projects/mua/mua-faq.png",
      "/imgOrIcon/projects/mua/mua-mobile.png",
      "/imgOrIcon/projects/mua/mua-architecture.svg"
    ],
    imageCaptions: [
      "The official Faby Cion F monogram and the static landing-page inventory.",
      "Hero: editorial portrait, certifications and a pre-filled WhatsApp booking action.",
      "Rate card: six client-supplied prices, one featured package and the transport/softlens disclaimer.",
      "Portfolio: 12 supplied looks across four categories with a client-side filter and lightbox.",
      "Booking process: five WhatsApp-first steps without inventing deposit or cancellation terms.",
      "FAQ: eight grounded questions; the same array generates FAQPage structured data.",
      "Mobile hero: stacked editorial type, WhatsApp CTA and accessible navigation at 390px.",
      "Structured content feeds the page, metadata, JSON-LD and Vercel delivery; major marketing prose still lives in section components."
    ],
    galleryTitle: "Inside the one-pager",
    galleryDescription:
      "Live production screens and the static content/SEO architecture behind them.",
    linkGithub: "https://github.com/davinakmalyasha/MUALanding-FabyCion-",
    linkDemo: "https://muafabycion.vercel.app/",
    role: "Freelance Engineer",
    timeline: "6–7 Oct 2026",
    overview:
      "Faby Cion is a one-page marketing site for a certified makeup artist in Jakarta. The page pairs an ivory/charcoal/champagne editorial design with a typed content layer: six services, 12 portfolio looks, five booking steps, eight FAQs, contact details and certifications all live in src/content. Next.js prerenders the page as static HTML, while small client islands add filtering, a keyboard lightbox, mobile navigation, scroll-spy and reduced-motion reveals.",
    context: [
      "The brief was a modern replacement for a WordPress-style makeup-artist site: one scrolling page, real photography, transparent pricing and WhatsApp as the booking path. The design deliberately avoids a generic card grid: Playfair Display carries the editorial voice, Plus Jakarta Sans handles body copy, and ivory, charcoal and accessible gold accents keep the photography dominant.",
      "The site is intentionally content-first for structured data. Prices, gallery entries/alt text, process steps, FAQs, contact/social details and certifications live in typed modules rather than JSX; hero/About prose and section headings still live in components. The same arrays drive the visible page and JSON-LD: BeautySalon/Person, OfferCatalog for six services, FAQPage and ImageGallery. Stats and testimonials are wired but self-hide while empty, because the client asked not to publish unconfirmed figures or reviews.",
      "Delivery is fully static: Next.js 16.3.8 prerenders the landing, metadata, manifest, sitemap, robots and generated Open Graph image. Vercel applies a one-hour edge cache with one-day stale-while-revalidate for `/`, and one-day/seven-day caching for replaceable client photography. Security headers include CSP, frame denial, nosniff, referrer and permissions policy. WhatsApp, Instagram and email are external conversion links; there is no account, CMS, booking engine, database or payment flow.",
      "The current repository is intentionally small: 5 commits, 70 tracked files, 44 source files, 12 gallery photographs plus a profile and rate-card asset. It has no automated tests, no analytics and no custom domain. The rate card comes from the client, but service one-liners still need sign-off; formal-01/02 use a visibly different model, graduation/commercial photos were not supplied, and the CSP allows inline bootstrap/styles to preserve static rendering."
    ],
    scope: [
      "Editorial one-page design: sticky header, hero, about/certifications, rate card, portfolio, process, testimonials, FAQ, CTA and footer.",
      "Content system: six typed services, 12-image gallery, five process steps, eight FAQs, socials/contact and self-hiding stats/testimonials.",
      "Interaction: scroll-spy navigation, accessible mobile drawer, category filters, keyboard lightbox, FAQ accordion and reduced-motion reveals.",
      "SEO: Metadata API, canonical/Open Graph/Twitter, generated 1200×630 image, JSON-LD, sitemap, robots and manifest.",
      "Delivery: static prerender, responsive `next/image`, fingerprint assets, security headers, edge/image cache rules and CI.",
      "Conversion: pre-filled WhatsApp links, downloadable rate card, Instagram and email."
    ],
    constraints: [
      "One page only: no blog, account, booking form, payment, CMS dashboard or live Instagram feed.",
      "Indonesian-only content; WhatsApp is the booking system rather than a custom backend.",
      "Photography was client-supplied. formal-01/02 feature a different model, and no graduation or commercial shoot was provided.",
      "Stats and testimonials render nothing until real client data is supplied; no fabricated ratings or review counts are published.",
      "Service descriptions are written copy awaiting client sign-off; prices are verbatim from the supplied rate card.",
      "The CSP allows inline script/style so the page remains statically prerendered. A nonce-based CSP would force dynamic rendering.",
      "No automated test suite, analytics, conversion tracking or custom domain is configured.",
      "Vercel subdomain is the canonical deployment; NEXT_PUBLIC_SITE_URL must be updated when the client moves to a real domain."
    ],
    challenges: [
      "Making a one-page site feel editorial and premium without hiding the prices or booking path.",
      "Keeping copy, pricing, gallery categories, FAQ and structured data synchronized.",
      "Supporting a large portrait gallery without turning the initial page into a heavy client app.",
      "Keeping mobile navigation, filters and the lightbox keyboard-accessible.",
      "Avoiding invented experience claims, testimonials or booking policies when the client had not supplied them.",
      "Shipping a static marketing page with useful local SEO and safe caching."
    ],
    solutions: [
      "A restrained ivory/charcoal/champagne system, serif display type, generous whitespace and photography-led sections.",
      "One typed content layer feeds both visible sections and JSON-LD, so changing an array updates page and structured data.",
      "Server-render the page; load only small client islands for navigation, filtering, lightbox and accordion.",
      "Focus management, Esc/arrow navigation, visible focus states, semantic landmarks, one H1 and descriptive alt text.",
      "Self-hiding stats/testimonials and WhatsApp-deferred policies keep unconfirmed claims out of production.",
      "Static prerender, generated metadata/sitemap/OG image, security headers and explicit edge/image cache rules."
    ],
    highlights: [
      { label: "Commits", value: "5", note: "6–7 Oct 2026" },
      { label: "Services", value: "6", note: "client rate card" },
      { label: "Looks", value: "12", note: "four gallery filters" },
      { label: "FAQs", value: "8", note: "page + JSON-LD" }
    ],
    architecture: {
      summary:
        "Faby Cion is a static Next.js App Router landing page. Nine sections render from typed content modules; small client islands add scroll-spy/mobile navigation, gallery filtering, a keyboard lightbox, FAQ accordion and reduced-motion reveals. Next.js generates metadata, JSON-LD, sitemap, robots, manifest and an Open Graph image. Vercel serves prerendered HTML with security headers and bounded edge/image caches. WhatsApp, Instagram and email are external conversion links; there is no CMS, API, database, booking engine or payment path.",
      diagram: "/imgOrIcon/projects/mua/mua-architecture.svg",
      components: [
        {
          name: "Static page",
          tech: "Next.js 16.3.8 · App Router · React Server Components",
          role: "Composes nine section components into one prerendered route; seven render, while Stats and Testimonials self-hide. No API route, database, session or server state."
        },
        {
          name: "Content layer",
          tech: "src/content/*.ts · strict TypeScript · satisfies",
          role: "Single source for brand, six services, 12 gallery looks, five process steps, eight FAQs, socials, certifications and SEO copy."
        },
        {
          name: "Design system",
          tech: "Tailwind 4 · @theme · Playfair Display · Plus Jakarta Sans",
          role: "Ivory/charcoal/champagne tokens, fluid display type, hairline rules, one Container width and restrained reveal motion."
        },
        {
          name: "Client islands",
          tech: "Header · MobileNav · Portfolio · Lightbox · Faq · Reveal",
          role: "Only the interactive pieces ship client-side: scroll-spy, body lock/focus, category filters, image lightbox and accordion."
        },
        {
          name: "SEO generator",
          tech: "Metadata API · JSON-LD · ImageResponse · sitemap/robots/manifest",
          role: "Builds local-business/person/service/FAQ/gallery structured data from the same content arrays and emits canonical/social metadata."
        },
        {
          name: "Vercel edge",
          tech: "static HTML · fingerprint assets · next/image",
          role: "Serves prerendered HTML with CSP and security headers; `/` is cached 1h + 1d SWR, images 1d + 7d SWR because filenames are replaceable."
        }
      ],
      flow: [
        "A visitor requests the Vercel URL. The edge serves prerendered HTML, fingerprint CSS/JS and optimized responsive images.",
        "The server-rendered page composes Hero, Stats, About, Services, Portfolio, Process, Testimonials, FAQ and CTA from content modules.",
        "Content arrays supply both visible copy and JSON-LD: services become OfferCatalog, FAQs become FAQPage, gallery images become ImageGallery.",
        "Small client islands hydrate for navigation and interaction; the page content still exists without them.",
        "The gallery filters local data by category; selecting a photo opens a lightbox with Esc/arrow keys and focus return.",
        "The FAQ uses accessible disclosure buttons; the mobile drawer locks body scroll and restores focus on close.",
        "Reveals respect prefers-reduced-motion; images use explicit dimensions/sizes and lazy loading below the fold.",
        "Every booking CTA opens a pre-filled wa.me deep link. Instagram, email and the rate-card download are external actions.",
        "Vercel applies the CSP/security and cache rules; metadata, sitemap and robots point at the canonical site URL."
      ],
      boundaries: [
        "No backend, database, CMS, account, checkout or payment: WhatsApp is the transaction boundary.",
        "No invented experience, ratings, testimonials, deposits or cancellation policy; missing client facts stay omitted.",
        "No live Instagram feed or analytics; social proof is limited to supplied photos, certifications and prices.",
        "The content layer is developer-edited TypeScript, not a client-facing CMS.",
        "Gallery images are replaceable, non-fingerprinted files, so image caching deliberately avoids immutable.",
        "CSP is enforced but allows inline bootstrap/styles to preserve static prerendering.",
        "The site is Indonesian-only and canonicalized to the Vercel subdomain until the client supplies a real domain.",
        "No automated tests: lint, typecheck and production build are the current CI gate."
      ],
      recovery: [
        "Vercel serves the previous deployment if a new production build fails.",
        "Static prerender removes runtime database/API failure modes from the marketing page.",
        "Images have explicit dimensions and alt text; missing sections hide rather than rendering empty shells.",
        "If the WhatsApp number or domain changes, it is one content/env update rather than a component rewrite.",
        "The rate card and portfolio files can be replaced in place; dimensions must be updated when aspect ratios change."
      ]
    },
    decisions: [
      {
        title: "Typed content modules instead of a CMS",
        context:
          "The client needed to change prices, photos, FAQ and copy without a dashboard, database or build-time content API.",
        options: ["WordPress/CMS", "MDX files", "Typed TypeScript content modules"],
        chosen:
          "One src/content layer for every visitor-facing string and list, with components rendering only from those modules.",
        why:
          "The client site stays static, typechecked and cheap to host while avoiding a second admin surface.",
        tradeoff:
          "Content changes require a developer/repository edit, and the client cannot self-serve without a future CMS."
      },
      {
        title: "Static prerender over nonce-dynamic CSP",
        context:
          "A strict nonce CSP needs per-request middleware; App Router also emits inline bootstrap scripts and some components use inline styles.",
        options: ["Nonce CSP + dynamic rendering", "No CSP", "Static page with enforced CSP and inline allowances"],
        chosen:
          "Keep the fully static prerender, enforce the rest of CSP and document the inline script/style allowance.",
        why:
          "A one-page marketing site benefits more from static delivery and caching than from a nonce it cannot use without giving that up.",
        tradeoff:
          "Inline script/style remains a weaker CSP boundary; this is explicitly accepted rather than hidden."
      },
      {
        title: "Server-render the gallery, hydrate only interaction",
        context:
          "A 12-image lightbox and filters do not justify a full client-rendered site, but the page still needs interaction.",
        options: ["Single-page client app", "Separate gallery route", "RSC page with small client islands"],
        chosen:
          "Prerender the gallery markup and hydrate only the filter/lightbox/navigation/accordion pieces.",
        why:
          "The content remains indexable and visible before hydration, while interaction stays local.",
        tradeoff:
          "State is split between server content and client islands, so interactive data must be passed explicitly."
      },
      {
        title: "One content source for page and structured data",
        context:
          "Pricing/FAQ/gallery structured data drifts when it is maintained separately from the visible page.",
        options: ["Hand-written JSON-LD", "Third-party SEO plugin", "Generate JSON-LD from content modules"],
        chosen:
          "Build BeautySalon, Person, OfferCatalog, FAQPage and ImageGallery from the same service/FAQ/gallery arrays.",
        why:
          "Adding a service or FAQ updates both the page and search data in one edit.",
        tradeoff:
          "Schema helpers become coupled to content shape and need type maintenance."
      },
      {
        title: "WhatsApp instead of a booking backend",
        context:
          "The client had no booking system, deposit rules or payment provider; building one would create unsupported policy and operational burden.",
        options: ["Custom booking/payment backend", "Contact form", "Pre-filled WhatsApp deep link"],
        chosen:
          "Every primary CTA opens WhatsApp with a prefilled message; the conversation remains with the artist.",
        why:
          "It matches how the business already books, avoids a fake checkout and keeps scope to a marketing site.",
        tradeoff:
          "No structured availability, deposit, analytics or automated confirmation; conversion happens off-site."
      },
      {
        title: "Self-hiding unconfirmed social proof",
        context:
          "Stats and testimonials were requested by the layout but no real figures or reviews were supplied.",
        options: ["Invent placeholder proof", "Hide the sections", "Show fake numbers marked placeholder"],
        chosen:
          "Wire the sections to arrays but leave stats/testimonials empty; they render nothing until real content exists.",
        why:
          "The client explicitly asked not to publish unconfirmed claims, and empty-but-honest beats fabricated trust signals.",
        tradeoff:
          "The initial production page has no social-proof block, reducing marketing impact until the client supplies data."
      }
    ],
    roadmap: [
      {
        date: "6 OCT 2026",
        phase: "Phase 00 · Branch",
        title: "A production branch with a clear release path",
        summary:
          "The repository starts with separate development and main branches; main is the production feed while development previews on Vercel.",
        actions: ["28c88b2 initialise production branch", "README/PLAN define content, quality and deploy rules"],
        decision: "Keep production deploys deliberate even for a one-page site.",
        evidence: [{ label: "Production branch commit", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/28c88b2" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 01 · Content",
        title: "Client rate card, photos and typed modules",
        summary:
          "Six services, 12 gallery looks, a profile portrait, rate card and FAQ/process copy move into typed content files with semantic image slugs and alt text.",
        actions: ["Prices copied verbatim from the client flyer", "12 portfolio images + profile + rate card", "Stats/testimonials intentionally empty"],
        decision: "Separate client content from JSX so copy changes never touch layout.",
        evidence: [{ label: "Services content", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/content/services.ts" }, { label: "Portfolio content", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/content/portfolio.ts" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 02 · Design",
        title: "Ivory, charcoal and champagne tokens",
        summary:
          "Tailwind 4 theme tokens, Playfair Display/Plus Jakarta Sans and shared Container/Section/Button primitives establish the editorial system.",
        actions: ["@theme ivory/charcoal/champagne/gold", "Fluid clamp type scale", "Hairline borders and restrained motion"],
        decision: "Use photography and typography for luxury instead of shadows and decoration.",
        evidence: [{ label: "Global styles", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/app/globals.css" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 03 · Sections",
        title: "Nine sections from one page composition",
        summary:
          "Hero, About, Services, Portfolio, Process, Testimonials, FAQ and CTA are composed into one prerendered page; stats/testimonials self-hide when empty.",
        actions: ["Hero + certifications", "Six-card rate card", "Portfolio/process/FAQ/CTA"],
        decision: "Build one scrolling narrative with no secondary marketing routes.",
        evidence: [{ label: "Page composition", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/app/page.tsx" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 04 · Interaction",
        title: "Filter, lightbox, scroll-spy and mobile nav",
        summary:
          "Small client islands add category filtering, a keyboard lightbox, sticky-nav scroll spy, mobile drawer focus management and accordion FAQs.",
        actions: ["Esc/arrow lightbox", "Body-scroll lock and focus return", "prefers-reduced-motion reveals"],
        decision: "Hydrate only interactive islands; keep the page server-rendered.",
        evidence: [{ label: "Portfolio component", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/components/sections/Portfolio.tsx" }, { label: "Lightbox", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/components/ui/Lightbox.tsx" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 05 · SEO",
        title: "Metadata and JSON-LD from the content arrays",
        summary:
          "Canonical/Open Graph/Twitter metadata, BeautySalon/Person/OfferCatalog/FAQPage/ImageGallery JSON-LD, sitemap, robots, manifest and generated OG image ship together.",
        actions: ["1200×630 ImageResponse", "FAQ/service/gallery schema", "One H1 and descriptive alt text"],
        decision: "Search data must be generated from the same source as visible content.",
        evidence: [{ label: "Metadata/layout", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/app/layout.tsx" }, { label: "Schema helpers", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/lib/schema.ts" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 06 · Accessibility",
        title: "Keyboard, focus and responsive pass",
        summary:
          "A manual responsive/accessibility implementation pass covers semantic landmarks, focus styles, gallery keyboard controls, mobile focus trapping and reduced motion. These checks are not reproducible in CI.",
        actions: ["Responsive hero/services/gallery", "Keyboard-operable lightbox/accordion", "Accessible gold contrast token"],
        decision: "Accessibility constraints shape the design tokens, not a post-launch patch.",
        evidence: [{ label: "Accessibility plan", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/PLAN.md" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 07 · Release",
        title: "v0.1.0 deployed to Vercel",
        summary:
          "The site is tagged and released, with the production URL serving the static page and canonical subdomain.",
        actions: ["v0.1.0 release", "Production URL live", "Lint/typecheck/build gate"],
        decision: "Ship the small complete product instead of waiting for a custom domain.",
        evidence: [{ label: "Release", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/releases/tag/v0.1.0" }, { label: "Live site", href: "https://muafabycion.vercel.app/" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 08 · Integration fixes",
        title: "Canonical WhatsApp glyph, CI and rate card",
        summary:
          "PR #2 fixes the WhatsApp icon, adds the CI workflow, refreshes the rate-card image and aligns the public metadata.",
        actions: ["cf0d1b9 PR #2", "CI on pushes/PRs", "Refreshed rate-card asset"],
        decision: "Treat the primary conversion CTA and build gate as production features.",
        evidence: [{ label: "Integration fix", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/cf0d1b9" }],
        status: "done"
      },
      {
        date: "6 OCT 2026",
        phase: "Phase 09 · Canonical host",
        title: "Point every SEO surface at the live domain",
        summary:
          "PR #3 fixes metadataBase/canonical behavior so the canonical URL, sitemap and social card resolve to the deployed Vercel host.",
        actions: ["2cec397 PR #3", "Canonical metadata corrected", "NEXT_PUBLIC_SITE_URL documented"],
        decision: "A working page with the wrong canonical host is still broken SEO.",
        evidence: [{ label: "Canonical fix", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/2cec397" }],
        status: "done"
      },
      {
        date: "7 OCT 2026",
        phase: "Phase 10 · Security and caching",
        title: "Headers, cache directives and brand favicon",
        summary:
          "PR #4 adds enforced CSP/security headers, edge/image cache rules and the geometric F favicon/apple icon. The homepage remains statically prerendered.",
        actions: ["85a62f3 PR #4", "CSP/frame/referrer/permissions", "1h edge + image cache rules"],
        decision: "Keep the static tradeoff explicit: CSP inline allowances are weaker but preserve prerender.",
        evidence: [{ label: "Security/cache commit", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/85a62f3" }, { label: "Current config", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/next.config.ts" }],
        status: "current"
      }
    ],
    optimizationTitle: "Delivery and content proof",
    optimizationDescription:
      "What the static site actually ships, what search engines receive, and which parts remain deliberately unmeasured or client-dependent.",
    optimizationTables: [
      {
        title: "Current repository and page inventory",
        description: "From the clean main branch at HEAD 85a62f3, after the v0.1.0 tag (2cec397).",
        columns: ["Surface", "Measured", "Method"],
        rows: [
          { label: "Repository", values: ["5 commits / 70 tracked files", "git history + ls-files"], emphasis: true },
          { label: "Source", values: ["44 files", "src/"], emphasis: true },
          { label: "Page sections", values: ["9 components / 7 rendered", "Stats + Testimonials self-hide while empty"] },
          { label: "UI primitives", values: ["7", "Button/Container/Icon/Lightbox/Motion/Reveal/Section"] },
          { label: "Services", values: ["6", "typed rate card"], emphasis: true },
          { label: "Portfolio", values: ["12 looks / 4 filters", "typed gallery"], emphasis: true },
          { label: "Booking process", values: ["5 steps", "typed content" ] },
          { label: "FAQ", values: ["8 questions", "typed content + JSON-LD"] },
          { label: "Images", values: ["14 assets", "12 gallery + profile + rate card"] },
          { label: "Tests", values: ["0", "lint + typecheck + build only"] }
        ],
        footnote: "Empty stats/testimonials are intentional; the sections hide until the client supplies real data.",
        emphasisLast: false
      },
      {
        title: "Static delivery and SEO surface",
        description: "Verified in the repo and against the live deployment on 29 Nov 2026.",
        columns: ["Control", "Current state", "Evidence"],
        rows: [
          { label: "Rendering", values: ["8 static routes + not-found", "next build"], emphasis: true },
          { label: "Homepage cache", values: ["1h s-maxage + 1d SWR", "strict revalidation for content edits"] },
          { label: "Image cache", values: ["1d + 7d SWR, not immutable", "replaceable client photos"] },
          { label: "Security", values: ["CSP + frame/referrer/permissions", "inline script/style accepted"], emphasis: true },
          { label: "Structured data", values: ["BeautySalon/Person/Offers/FAQ/Gallery", "generated from content"], emphasis: true },
          { label: "SEO files", values: ["sitemap + robots + manifest + OG", "live endpoints return 200"] },
          { label: "Conversion", values: ["wa.me + Instagram + email", "no form/database"] },
          { label: "CI", values: ["10/10 workflow runs successful", "lint + typecheck + build; no rendered-output tests"] }
        ],
        footnote: "No Lighthouse/Core Web Vitals result is claimed for this site because no reproducible local/CI measurement is stored in the repository.",
        emphasisLast: false
      },
      {
        title: "Honest boundaries",
        description: "The small-site tradeoffs and client-dependent gaps are part of the case study.",
        columns: ["Area", "Limitation", "Impact"],
        rows: [
          { label: "Content editing", values: ["developer-edited TS modules", "no client CMS"] },
          { label: "Social proof", values: ["stats/testimonials empty", "no invented ratings"] },
          { label: "Photos", values: ["formal-01/02 different model", "client replacement needed"], emphasis: true },
          { label: "Service copy", values: ["descriptions need sign-off", "client promise review"] },
          { label: "Booking", values: ["WhatsApp only", "no availability/deposit automation"] },
          { label: "CSP", values: ["inline script/style allowed", "weaker than nonce CSP"] },
          { label: "Domain", values: ["Vercel subdomain", "custom domain later"] },
          { label: "Measurement", values: ["no tests/analytics/Lighthouse baseline", "build + live smoke only"] }
        ],
        footnote: "The site is intentionally a complete marketing page, not an unbuilt booking platform.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "A content-first marketing page",
        detail: "Prices, gallery entries, process steps, FAQs, contact/social details and certifications live in typed modules, so structured content can change without component surgery; major marketing prose remains component-owned."
      },
      {
        title: "An editorial identity rather than a template",
        detail: "Playfair Display, Plus Jakarta Sans, ivory/charcoal/champagne tokens and photography-led sections give the makeup artist a distinct premium surface."
      },
      {
        title: "Search data stays synchronized",
        detail: "Services, FAQs and gallery entries generate JSON-LD from the same arrays as the page, alongside canonical metadata, sitemap, robots and an OG image."
      },
      {
        title: "WhatsApp is the real conversion path",
        detail: "The site does not fake a checkout. Every primary CTA opens a pre-filled conversation with the artist, and the rate card remains downloadable."
      },
      {
        title: "The missing client data stays missing",
        detail: "Stats and testimonials self-hide, unconfirmed policies are omitted, and the photo/copy gaps are documented instead of filled with invented proof."
      }
    ],
    learnings: [
      "A small site still benefits from a content contract; typed modules make copy and SEO changes reviewable.",
      "Static rendering is a feature for a one-page marketing site, even when it forces a documented CSP compromise.",
      "Structured data should be generated from the same source as visible content, or it will drift.",
      "WhatsApp can be the honest transaction boundary when the client has no booking system or deposit policy.",
      "For a visual portfolio, image dimensions, alt text and replaceable filenames matter as much as the grid.",
      "Self-hiding sections are better than fabricated stats/testimonials when client proof is unavailable."
    ],
    nextSteps: [
      "Get client sign-off for the six service one-liners and the exact rate-card wording.",
      "Replace formal-01/02 with consistent client photos and add supplied graduation/commercial images.",
      "Supply real stats and testimonials, then let the existing self-hiding sections render.",
      "Decide whether a real domain and analytics/conversion tracking are wanted; update NEXT_PUBLIC_SITE_URL and privacy copy if so.",
      "Add a small Playwright smoke suite for WhatsApp links, gallery filter/lightbox, FAQ and mobile navigation.",
      "Consider a nonce CSP only if the site moves away from static prerender or the inline-style dependency is removed."
    ],
    evidence: [
      { label: "GitHub repository", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-" },
      { label: "README", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/README.md" },
      { label: "Build plan", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/PLAN.md" },
      { label: "Service content", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/content/services.ts" },
      { label: "Portfolio content", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/content/portfolio.ts" },
      { label: "SEO schema", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/src/lib/schema.ts" },
      { label: "Security and cache config", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/blob/main/next.config.ts" },
      { label: "sitemap", href: "https://muafabycion.vercel.app/sitemap.xml" },
      { label: "Live site", href: "https://muafabycion.vercel.app/" },
      { label: "v0.1.0 release", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/releases/tag/v0.1.0" },
      { label: "Initial production branch", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/28c88b2" },
      { label: "Landing-page build", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/9682428" },
      { label: "Canonical metadata fix", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/2cec397" },
      { label: "Security and cache pass", href: "https://github.com/davinakmalyasha/MUALanding-FabyCion-/commit/85a62f3" }
    ]
  },
  {
    id: 9,
    title: "DFD Agency — Freelance Operating System",
    category: "Freelance Operating System",
    year: "2026",
    num: "09",
    status: "Deployed",
    description:
      "The operating system for a one-person freelance studio: bilingual acquisition site, order-to-project pipeline, client portal, admin/CMS and a 22-tool agent surface on one shared Go/Postgres runtime.",
    tagline:
      "Agency site, delivery pipeline and client portal — productized so one engineer can sell, deliver and operate with agents on the repetitive edges.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Zod",
      "Go 1.27",
      "Chi",
      "PostgreSQL",
      "Redis",
      "JWT",
      "Google OAuth",
      "MCP",
      "Vercel"
    ],
    images: [
      "/imgOrIcon/projects/dfd/dfd-cover.svg",
      "/imgOrIcon/projects/dfd/dfd-landing-en.png",
      "/imgOrIcon/projects/dfd/dfd-landing-id.png",
      "/imgOrIcon/projects/dfd/dfd-services.png",
      "/imgOrIcon/projects/dfd/dfd-process.png",
      "/imgOrIcon/projects/dfd/dfd-pricing.png",
      "/imgOrIcon/projects/dfd/dfd-client-login.png",
      "/imgOrIcon/projects/dfd/dfd-admin-login.png",
      "/imgOrIcon/projects/dfd/dfd-mobile.png",
      "/imgOrIcon/projects/dfd/dfd-delivery-model.svg",
      "/imgOrIcon/projects/dfd/dfd-architecture.svg"
    ],
    imageCaptions: [
      "The official DFD monogram and the freelance operating-system inventory.",
      "English landing: precision-engineering positioning, service marquee and consultation CTA.",
      "Indonesian landing: the same product with locale-aware copy and routing.",
      "The DFD advantage: expert + AI hybrid, architecture and value-engineering pillars.",
      "The engineering-edge comparison table: delivery speed, quality, pricing, security and scale.",
      "Historical pricing capture: four published packages at capture time. The current live API returns 0 packages, so this is not the current catalogue.",
      "Live client login: first-party cookies, email/password and Google. The UI says 30 days; the backend caps sessions at 7.",
      "Live admin login for SUPERADMIN and content roles. Frontend e963761 carries the current OTP contract.",
      "Mobile landing at 390px: stacked headline, project CTA and responsive navigation. No PWA manifest/service worker exists in this repo.",
      "The freelance delivery model: acquire, order, deliver, approve, operate and automate, with the human boundary on money and design.",
      "One Go/Postgres runtime, two tenancy models: DFD's single-agency plane, Centrum's project tenant and Stark's non-money bridge."
    ],
    galleryTitle: "Inside the freelance operating system",
    galleryDescription:
      "Live public/login screens, one historical pricing capture and the current agency/tenant/agent architecture. The current trees are clean; the remaining gap is the restore-grants deploy.",
    linkGithub: "https://github.com/davinakmalyasha/DFDAgencyWebsite",
    linkDemo: "https://dfdagency.vercel.app/",
    role: "Founder & Engineer",
    timeline: "1 Mar 2026 — Now",
    overview:
      "DFD Agency is a freelance operating system, not just an agency website. It combines a bilingual acquisition site, a signed-in order flow, a client project portal, a SUPERADMIN/EDITOR back office and a machine surface that lets Stark operate the non-money parts of the business. The frontend lives in DFDAgencyWebsite; the agency plane and the isolated project tenants live in AgentsProxy. Centrum Badminton is the first client and the first project tenant; its DFD project card is the next publish step.",
    context: [
      "The public surface is a bilingual /en and /id agency site: service positioning, the package/pricing surface, a comparison table, workflow, FAQ, legal pages and a WhatsApp CTA. Signed-in clients get orders, projects, milestones, approvals, invoices/contracts, files and requests; staff get an admin console for leads, orders, clients, packages, projects, articles, promos, settings, hosting, audit logs and API keys. At final review the live catalogue is empty — 0 packages, 0 projects and 0 articles — so the pricing cards and portfolio render honest empty states. The screenshots are labelled as historical or seeded where they show a fuller catalogue.",
      "The point is not to sell more agency websites. It is to make bespoke freelance delivery repeatable: acquire through a public site, turn an order into a project, expose milestones and approvals in a client portal, keep the back office in one admin, and let a personal agent operate the repetitive reads and writes. One Go/Postgres runtime, one auth model and one portal replace a pile of per-client dashboards and ad-hoc spreadsheets. That is the efficiency that makes lower prices possible without turning the work into a template mill.",
      "The product began in March 2026 as a Next.js + Express + Prisma/MySQL monorepo. It added an order-to-project pipeline, WhatsApp automation and a Midtrans phase, then removed online payments on 30 August. On 17 November the backend moved to Go 1.27 + Postgres in AgentsProxy; DFDAgencyWebsite became frontend-only. The current frontend has 64 commits, 25 page files, 34 rendered locale/admin URLs and 12 Node tests. The Go agency plane has 121 route patterns, 26 agency tables and 38 agency tests. Both current trees are clean.",
      "The live deployment is frontend e963761 and API 7114283. The local frontend is the same commit; the local backend branch ops/restore-grants is 6ad765b, and origin/main is ea35267. Live includes the #166 security hardening; only the #178 restore-grants fix is one merge behind. The live public API returns 0 packages, 0 projects and 0 articles. Centrum is the first client and is being published as the first real project; no fabricated packages, projects, testimonials or metrics fill the gap.",
      "The tenancy model is deliberately split. AgentsProxy is the shared multi-tenant runtime, but DFD's own agency plane is single-tenant: users, leads, orders, projects, packages, articles, promos and clients live in public tables with no project-tenant RLS, because DFD is the only agency. Centrum is a project tenant: /v1/p/centrum, project_centrum, tenant_id and FORCE RLS. The paused dfd-agency row in clients exists only for CORS; it is not a customer tenant. Stark sits on the machine edge: its dfd_bridge calls /api/agent/* with a bearer key, and AgentsProxy mirrors the same contract as 22 MCP tools."
    ],
    scope: [
      "Public: bilingual /en and /id landing, service positioning, package/pricing surface, comparison, workflow, FAQ, legal pages and WhatsApp CTA.",
      "Order flow: signed-in package selection, project brief, currency and summary; server-side order ownership and manual invoice/payment state.",
      "Client portal: dashboard, order/project detail, milestones and approvals, invoices/contracts, files, requests, feedback and profile/password.",
      "Admin: leads, orders, clients, milestones, projects, packages, articles, promos, settings, hosting, dashboard analytics, audit logs and API keys.",
      "Auth: httpOnly JWT cookie, SUPERADMIN email OTP, CLIENT password/Google, EDITOR content role, server-side revocation/versioning and same-origin mutations.",
      "Machine access: bearer API keys, agent REST alias, 22 MCP tools and the Stark dfd_bridge contract.",
      "Tenancy: DFD agency plane in public tables, Centrum in project_centrum with FORCE RLS, and a paused dfd-agency CORS row that is not a customer tenant.",
      "Platform: Next.js locale/auth proxy, same-origin API rewrite, shared Zod contracts, Redis limits, Postgres soft deletes/audit, Vercel deploy gates."
    ],
    constraints: [
      "DFDWebsite is frontend-only today. The backend is AgentsProxy; the old Express/Prisma route is historical and must not be presented as current.",
      "Production API origin is pinned in code. Preview builds without a non-production target fail closed instead of reading live data.",
      "Both current trees are clean. The OTP/RBAC fix is committed at frontend e963761; the remaining release gap is deployment, not source control.",
      "Live API 7114283 includes the #166 security hardening; origin/main ea35267 adds the #178 restore-grants fix, which is not live.",
      "Live public data is 0 packages, 0 projects and 0 articles at final review; Centrum is the first project being published now.",
      "No online payment gateway remains: Midtrans was removed on 30 August. Orders use manual invoice/hosting/payment operations.",
      "WhatsApp manager, AI copywriter, external concierge and background agency outbox are stubs or provider-dependent; live delivery is not claimed.",
      "Shared Zod contracts are only partially adopted: the frontend imports a few entity types and still duplicates runtime form schemas, while some backend/frontend field names drift.",
      "The frontend has no CI workflow; the 12 Node tests pass locally but are not a deployment gate."
    ],
    challenges: [
      "Keeping a bilingual public site, order flow, client portal and back office coherent across two repositories.",
      "Productizing a bespoke freelance service without turning it into a template mill.",
      "Sharing one Go/Postgres runtime across a single-agency plane and isolated project tenants.",
      "Turning a paid order into a project, milestones, documents and an approvable client workspace.",
      "Letting a personal agent operate leads, orders, projects and content without money access.",
      "Preventing preview deployments from accidentally reading production data.",
      "Shipping an admin/CMS surface without an OpenAPI spec while frontend/backend payloads drift.",
      "Publishing real proof when the live catalogue starts empty.",
      "Deploying auth and security fixes in the right order when an OTP contract change can break old clients."
    ],
    solutions: [
      "Separate public, client and admin route trees with named layouts, locale routing and server-only API access.",
      "A reusable acquisition → order → project → portal → admin pipeline on one runtime; scoping and design stay human.",
      "The DFD agency plane stays single-tenant in public tables; Centrum runs as project_centrum with tenant_id and FORCE RLS, behind /v1/p/centrum.",
      "Backend orders/projects/milestones/resources/activities tables and portal endpoints, with soft delete and audit records.",
      "Stark's dfd_bridge and the mirrored 22 MCP tools use scoped bearer keys, non-money operations and explicit approval for client creation.",
      "A pinned same-origin `/api/v1` rewrite with preview fail-closed behavior and production-origin validation.",
      "A shared Zod/type package plus explicit normalization helpers for legacy/new OTP challenge shapes.",
      "Empty states and no invented proof; Centrum is published as the first real project instead of seeding fake logos.",
      "Auth-contract tests plus a staged deploy; frontend e963761 and backend ea35267 are committed, with live one restore-grants fix behind."
    ],
    highlights: [
      { label: "Commits", value: "64 + 417", note: "frontend + AgentsProxy" },
      { label: "Planes", value: "2", note: "single agency + project tenant" },
      { label: "Agent tools", value: "22", note: "MCP · Stark dfd_bridge" },
      { label: "Tests", value: "12 + 38", note: "Node + agency Go" },
      { label: "First client", value: "Centrum", note: "first project tenant · DFD card pending" }
    ],
    architecture: {
      summary:
        "DFD Agency is a Next.js frontend and a shared Go/Postgres runtime with two tenancy models. The DFD agency plane (`/api/v1/*`) owns public catalog, intake, auth, client portal, admin, content and machine access in single-tenant public tables. Centrum is the first project tenant (`/v1/p/centrum`, `project_centrum`) with tenant_id and FORCE RLS. Stark's `dfd_bridge` calls the agency `/api/agent/*` surface with a scoped bearer key; AgentsProxy mirrors the same operations as 22 MCP tools. The frontend is pinned to one production API and previews fail closed. Live frontend e963761 and live API 7114283 are current; origin/main ea35267 adds a restore-grants fix not yet live.",
      diagram: "/imgOrIcon/projects/dfd/dfd-architecture.svg",
      components: [
        {
          name: "Next.js frontend",
          tech: "DFDWebsite · Next.js 16.4.6 · React 19.3 · TypeScript 7 · Tailwind 4",
          role: "Bilingual public site, order flow, client portal, admin back office, locale/auth proxy, metadata and uploaded project covers."
        },
        {
          name: "API bridge",
          tech: "api-origin.mjs · next.config.mjs rewrite · axios",
          role: "Pins production to agents-proxy-nine.vercel.app, rejects a conflicting target, disables preview rewrites without a safe target and forwards browser calls same-origin."
        },
        {
          name: "Agency plane",
          tech: "AgentsProxy · Go 1.27 + chi · 121 route patterns · 26 agency tables",
          role: "Public catalog, intake, auth, client portal, admin, content, agent API, MCP, PDFs/uploads and rate limits. Single-tenant public tables; no project-tenant RLS."
        },
        {
          name: "Centrum project tenant",
          tech: "CentrumBadminton · /v1/p/centrum · project_centrum · 18 tables · FORCE RLS",
          role: "The first live client. Bookings, payments, kantin, members, pricing, series and reports in an isolated project schema on the same Go/Postgres runtime."
        },
        {
          name: "Identity and roles",
          tech: "JWT cookie · OTP · Google · API keys",
          role: "SUPERADMIN password+OTP, CLIENT password/Google, EDITOR content routes, server-side role/version checks, SameSite/HttpOnly cookies and bearer agent scopes."
        },
        {
          name: "PostgreSQL domain",
          tech: "public agency tables + project_centrum · soft delete · audit",
          role: "The agency domain is single-tenant public; project_centrum uses tenant_id, FORCE RLS and project/schema pinning. One Postgres instance, two explicit boundaries."
        },
        {
          name: "Agent/MCP surface",
          tech: "agent REST alias · 22 MCP tools · scopes · non-money",
          role: "Leads, orders, milestones, notes, activities, requests, projects and articles over scoped bearer keys. Money operations are excluded by design."
        },
        {
          name: "Stark dfd_bridge",
          tech: "Rust tool · DFD_API_URL · DFD_API_KEY · 20 REST actions",
          role: "The personal-agent operator. Reads and updates the agency surface, sends progress email/WhatsApp, and requires explicit owner approval for client creation."
        },
        {
          name: "Shared contracts",
          tech: "@dfd/shared · 12 validation files + response types",
          role: "Zod/type definitions for auth, packages, projects, leads, orders, settings, articles, hosting, clients, milestones and users. Runtime use is partial."
        },
        {
          name: "Provider edges",
          tech: "Supabase Storage · Resend · WhatsApp CTA",
          role: "Image uploads, optional OTP email and customer consultation links. WhatsApp automation/AI copy are stubs rather than live delivered integrations."
        }
      ],
      flow: [
        "A visitor hits `/`; Next proxy negotiates `/en` or `/id` from cookie, Vercel country and Accept-Language.",
        "The landing server component fetches packages/projects through the pinned API origin, caches ISR for one hour and renders empty states if collections are absent.",
        "Login posts identity/password to the Go auth plane. SUPERADMIN gets an email OTP step; CLIENT may use Google. The backend returns a JWT cookie.",
        "Next proxy decodes cookie claims only for routing. Every protected API route re-resolves the live user, role and token version server-side.",
        "An authenticated client places an order with an ownership check and idempotency header; the backend creates the order and later links it to a project.",
        "Admin/staff manage milestones, notes, resources, activities, documents, invoices and requests. Client portal endpoints expose only the signed-in client’s records.",
        "Centrum is a separate project tenant: its frontend calls `/v1/p/centrum`, not the agency plane, and its tables live in `project_centrum` with FORCE RLS.",
        "Stark calls `/api/agent/*` with a scoped bearer key; the same operations are exposed as MCP tools. Money is not on the tool surface, and client creation needs approval.",
        "Vercel serves both frontends; the same AgentsProxy Go API and Postgres/Redis deployment owns the agency plane and the project tenant."
      ],
      boundaries: [
        "The frontend has no database, migrations, auth server or API implementation beyond a locale redirect.",
        "Preview deployments must not reach production data; the rewrite fails closed unless a non-production target is supplied.",
        "Backend authorization is authoritative; Next proxy claims are only a navigation hint.",
        "DFD agency tables are single-tenant public tables and do not use project-tenant RLS; Centrum's project_centrum does.",
        "The paused `dfd-agency` row in clients is a CORS entry, not a customer tenant; Centrum is the first real project tenant.",
        "Agent tools are non-money. create_client requires explicit owner approval; a missing scope fails closed.",
        "Public content is data-driven; empty packages/articles and a single real Centrum project are shown honestly instead of invented proof.",
        "No online payment, live WhatsApp delivery, AI copywriter or background agency worker is claimed in production."
      ],
      recovery: [
        "Backend deploy stages a migration check, build, unprefixed deployment, smoke test, promotion and alias smoke; failure restores the previous deployment.",
        "The frontend build tolerates a partial API failure and renders empty collections, but this can hide backend outages on public pages.",
        "JWT cookies are HttpOnly/Secure/SameSite with token-version revocation and a seven-day absolute cap; re-login is required after expiry.",
        "Soft delete keeps orders/projects/content recoverable and audit rows record privileged changes.",
        "Preview API target validation prevents a misconfigured preview from reading production.",
        "Agent keys are scoped, expiring and optionally CIDR-bound; missing scopes fail closed.",
        "Backend backups/restore and schema checks run in separate workflows; live is one restore-grants merge behind origin/main."
      ]
    },
    decisions: [
      {
        title: "Split frontend from the agency backend",
        context:
          "The original Next.js/Express monorepo concentrated UI, auth, database and deploy concerns in one codebase.",
        options: ["Keep fullstack Next.js", "Keep Express/Prisma", "Next.js frontend + Go AgentsProxy agency plane"],
        chosen:
          "DFDWebsite became frontend-only; AgentsProxy owns the agency API, authentication, Postgres data and machine surface.",
        why:
          "The frontend can deploy independently while one Go binary shares hardened infrastructure with other client projects.",
        tradeoff:
          "Contract drift, live/local version skew and a frontend with no CI become more visible cross-repo problems."
      },
      {
        title: "One runtime, two tenancy models",
        context:
          "DFD needs its own single-agency back office, while client projects such as Centrum need isolated data and routes.",
        options: ["One shared schema for everything", "Separate database per client", "One runtime with a single-agency plane plus project schemas"],
        chosen:
          "DFD agency tables stay single-tenant in public; Centrum runs as project_centrum with tenant_id, FORCE RLS and /v1/p/centrum routing.",
        why:
          "One Go binary and one Postgres instance keep operations cheap, while the project boundary remains explicit and testable.",
        tradeoff:
          "Two tenancy assumptions in one codebase. The boundary must be enforced by route pinning, schema checks and RLS, not by naming."
      },
      {
        title: "Pin production API and fail previews closed",
        context:
          "A preview or leftover localhost value must never read the production agency's client data.",
        options: ["Trust NODE_ENV", "Allow arbitrary NEXT_PUBLIC_API_URL", "Pin production origin + explicit preview target"],
        chosen:
          "One production origin module feeds both the server API base and the Next rewrite; previews without a safe non-production target disable the rewrite.",
        why:
          "Deployment safety becomes code, not an operator convention.",
        tradeoff:
          "Preview QA requires deliberate API configuration; otherwise the preview is intentionally non-functional."
      },
      {
        title: "Backend-authoritative JWT roles",
        context:
          "The frontend needs route hints, but it cannot be trusted to enforce CLIENT/EDITOR/SUPERADMIN permissions.",
        options: ["Client-side role guards", "Server sessions with live role lookup", "Static API keys for humans"],
        chosen:
          "HttpOnly JWT cookie plus server-side live role/version resolution; Next proxy only performs optimistic redirects.",
        why:
          "Revocation and role changes take effect at the API boundary, including admin/client cross-role attempts.",
        tradeoff:
          "Auth contract changes are cross-repo and must be deployed in order; the frontend fix at e963761 is live, while origin/main's restore-grants fix is not."
      },
      {
        title: "A real project/milestone portal",
        context:
          "An agency order is not finished when payment is recorded; the client needs visible progress, approvals and documents.",
        options: ["Email-only project updates", "Generic ticket system", "Order→project + milestones + client workspace"],
        chosen:
          "Backend projects, milestones, activities, resources, invoices/contracts and client requests, with admin and portal surfaces.",
        why:
          "The client sees the same project record staff update; approvals and deliverables stay attached to the order.",
        tradeoff:
          "More tables, role paths and UI states; some admin CRUD contracts still drift."
      },
      {
        title: "Shared contracts as a package, not a shared runtime",
        context:
          "Frontend and backend need the same input/response vocabulary without coupling deployments.",
        options: ["No shared contracts", "Duplicate everything", "Workspace Zod/type package"],
        chosen:
          "`@dfd/shared` holds validation schemas and API entity types, with the frontend importing selected types and the Go handlers re-validating.",
        why:
          "Contract intent is visible in one place and can evolve independently of the Go binary.",
        tradeoff:
          "Adoption is partial: runtime form schemas are duplicated and several fields/paths have already drifted."
      },
      {
        title: "Remove online payments instead of faking checkout",
        context:
          "The Midtrans phase added payment plumbing, but the agency workflow still requires human scoping, invoices and project approval.",
        options: ["Keep Midtrans", "Build a full payment portal", "Manual invoice/WhatsApp operations"],
        chosen:
          "Remove Midtrans and keep orders in a manual invoice/payment state, with no fake checkout or unverified revenue.",
        why:
          "The real agency process is consult-first; a half-integrated gateway would add failure modes without solving it.",
        tradeoff:
          "No online conversion or automated payment reconciliation; payment remains operational/manual."
      },
      {
        title: "Expose machine access through agent/MCP",
        context:
          "DFD wanted automation over leads, orders, projects, milestones, articles and WhatsApp operations.",
        options: ["Browser-only admin", "Ad-hoc scripts", "Bearer API keys + REST alias + MCP"],
        chosen:
          "A scope-guarded agent API, 22 MCP tools and Stark's `dfd_bridge` share the same Go store, with API-key lifecycle and rate limits.",
        why:
          "Stark can operate leads, orders, milestones, notes, projects and articles without a second admin application.",
        tradeoff:
          "Machine credentials add a second authorization surface. The surface is non-money and client creation needs explicit approval."
      },
      {
        title: "Productize delivery, keep design bespoke",
        context:
          "A one-person studio cannot compete on custom scope if every project rebuilds its own portal, admin and delivery process.",
        options: ["Sell only custom builds", "Use a template builder", "Reuse one delivery platform and keep the design work bespoke"],
        chosen:
          "Reuse the acquisition → order → project → portal → admin pipeline and the shared Go/Postgres runtime; scope and design remain human.",
        why:
          "The repeatable overhead shrinks without pretending every client can get the same website.",
        tradeoff:
          "The platform carries more responsibility than a simple site, and the product must not drift into a template mill."
      },
      {
        title: "Prefer empty data over fabricated portfolio proof",
        context:
          "The live public catalogue starts empty and the landing advertises success stories.",
        options: ["Seed fake projects/testimonials", "Hide the portfolio", "Render an explicit initializing empty state"],
        chosen:
          "Keep the empty states but publish one real client, Centrum, and do not invent projects, reviews or metrics.",
        why:
          "The site remains structurally complete while the business data is honestly absent, and the first real project replaces the empty state.",
        tradeoff:
          "The public proof starts with one project and no packages/articles; the pricing section remains empty until real offers are published."
      }
    ],
    roadmap: [
      {
        date: "1 MAR 2026",
        phase: "Phase 00 · Blueprint",
        title: "API contract and fullstack scaffold",
        summary:
          "The repository starts with a blueprint/API contract, then a Next.js frontend plus Express/Prisma/MySQL backend.",
        actions: ["f3bfe0d blueprint/contract", "c48f85b scaffold"],
        decision: "Define the order/client vocabulary before building the UI.",
        evidence: [{ label: "Blueprint", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/f3bfe0d" }, { label: "Scaffold", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/c48f85b" }],
        status: "done"
      },
      {
        date: "1 MAR 2026",
        phase: "Phase 01 · Backend",
        title: "Prisma phase-3 API",
        summary:
          "Auth, CRUD and migrations establish the first agency backend and admin data model.",
        actions: ["da92964 Prisma backend", "Initial schema and routes"],
        decision: "Use a typed ORM for the first fullstack iteration.",
        evidence: [{ label: "Prisma backend", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/da92964" }],
        status: "done"
      },
      {
        date: "2 MAR 2026",
        phase: "Phase 02 · Orders",
        title: "Order→project pipeline and image upload",
        summary:
          "Orders gain a project handoff, admin workflow and upload support; the sidebar/layout is corrected.",
        actions: ["b980350 order-to-project", "Admin UI and upload"],
        decision: "The order is the source record for a delivery project.",
        evidence: [{ label: "Order pipeline", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/b980350" }],
        status: "done"
      },
      {
        date: "3 MAR 2026",
        phase: "Phase 03 · Integrations",
        title: "WhatsApp automation and Midtrans phase",
        summary:
          "WhatsApp workflow and a Midtrans integration phase land, later treated as historical after payment removal.",
        actions: ["2049c4b WhatsApp + Midtrans", "Operational notification flow"],
        decision: "Automate the existing consultation channel before adding checkout.",
        evidence: [{ label: "Integration phase", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/2049c4b" }],
        status: "done"
      },
      {
        date: "18 MAR 2026",
        phase: "Phase 04 · Delivery",
        title: "Order completion, success page and receipts",
        summary:
          "Order completion logic, a success landing page and a receipt-template generator make the client handoff concrete.",
        actions: ["dd45177 completion/receipts", "Success route"],
        decision: "Agencies need a visible completion artifact, not just a status flag.",
        evidence: [{ label: "Completion/receipts", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/dd45177" }],
        status: "done"
      },
      {
        date: "25 MAR 2026",
        phase: "Phase 05 · Performance and deploy",
        title: "Lighthouse pass and Railway/Vercel deployment",
        summary:
          "Image/logo optimizations and deploy fixes produce a historical Lighthouse 100/100 claim; the claim is not reproducible from the current repo.",
        actions: ["7aaa9c4 Lighthouse patch", "308c956 Railway/Vercel routing"],
        decision: "Treat performance as a release concern even while the backend host changes.",
        evidence: [{ label: "Lighthouse patch", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/7aaa9c4" }, { label: "Deploy routing", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/308c956" }],
        status: "done"
      },
      {
        date: "22 AUG 2026",
        phase: "Client zero · Centrum",
        title: "Centrum starts as the first client",
        summary:
          "The first real freelance engagement begins: a public booking site and staff operations PWA for a Cirebon badminton arena. It becomes the first project tenant on the shared runtime.",
        actions: ["Centrum repo + live build", "First client scope"],
        decision: "Use the engagement to prove the delivery model, not a throwaway demo.",
        evidence: [{ label: "Centrum project", href: "https://centrum-badminton.vercel.app" }, { label: "Centrum repository", href: "https://github.com/davinakmalyasha/CentrumBadminton" }],
        status: "done"
      },
      {
        date: "30 AUG 2026",
        phase: "Phase 06 · Portal backend",
        title: "Client invites, milestones and contracts",
        summary:
          "Soft delete/select-only queries, a client portal backend, invites/password change, milestones, activity feed and contract generation.",
        actions: ["a69511e portal backend", "c3d8591 milestones/contracts", "2acf172 soft delete/cache"],
        decision: "Make the client portal a first-class product, not an email thread.",
        evidence: [{ label: "Portal backend", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/a69511e" }, { label: "Milestones/contracts", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/c3d8591" }],
        status: "done"
      },
      {
        date: "30 AUG 2026",
        phase: "Phase 07 · Portal UI",
        title: "Admin portal and shareable project links",
        summary:
          "The admin portal UI, client portal pages and shareable project links expose the backend workflow.",
        actions: ["c4fcee9 admin portal", "2f2ef97 client pages/share links"],
        decision: "One project record should drive staff and client views.",
        evidence: [{ label: "Admin portal", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/c4fcee9" }, { label: "Client pages", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/2f2ef97" }],
        status: "done"
      },
      {
        date: "30 AUG 2026",
        phase: "Phase 08 · Payment removal",
        title: "Drop Midtrans and harden the API",
        summary:
          "Online payments are removed; pino logging, shared response schemas, CSRF and upload magic-byte checks harden the remaining workflow.",
        actions: ["f8564da remove Midtrans", "55296f1 shared responses", "0657691 CSRF/upload checks"],
        decision: "Prefer an honest invoice workflow over an under-integrated gateway.",
        evidence: [{ label: "Midtrans removal", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/f8564da" }, { label: "Hardening", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/0657691" }],
        status: "done"
      },
      {
        date: "17 NOV 2026",
        phase: "Phase 09 · Go migration",
        title: "Go 1.27 API replaces Express and MySQL",
        summary:
          "The backend becomes Go/chi + pgx + Postgres, with an agent bridge and MCP surface.",
        actions: ["410147e Go/Postgres API", "Agent bridge + MCP"],
        decision: "Move the backend onto the shared hardened infrastructure.",
        evidence: [{ label: "Go API", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/410147e" }],
        status: "done"
      },
      {
        date: "17 NOV 2026",
        phase: "Phase 10 · Backend extraction",
        title: "Agency plane moves into AgentsProxy",
        summary:
          "AgentsProxy merges the DFD agency backend as a chi plane; DFDWebsite becomes frontend-only and its API rewrite targets the deployed Go origin.",
        actions: ["4569b94 agency chi plane", "c29aef7 frontend-only", "affe55e API rewrite"],
        decision: "One backend deployment serves DFD and other client planes.",
        evidence: [{ label: "Agency plane", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/4569b94" }, { label: "Frontend-only", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/c29aef7" }],
        status: "done"
      },
      {
        date: "17 NOV 2026",
        phase: "Phase 11 · Auth",
        title: "Password + OTP + Google login",
        summary:
          "The golden-path auth flow adds password login, SUPERADMIN OTP, CLIENT Google login and a same-origin cookie contract.",
        actions: ["bfac504 frontend auth", "39a1265 backend auth"],
        decision: "Different roles need different proof, but one session boundary.",
        evidence: [{ label: "Frontend auth", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/bfac504" }, { label: "Backend auth", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/39a1265" }],
        status: "done"
      },
      {
        date: "18 NOV 2026",
        phase: "Phase 12 · Client signup",
        title: "Self-service client onboarding and owned orders",
        summary:
          "CLIENT signup, order ownership, track removal and PDF length fixes make the portal usable by real customers.",
        actions: ["b796e12 signup/ownership", "110faf6 portal flow", "2a91517 PDF fix"],
        decision: "A portal needs a safe self-service path before it needs more features.",
        evidence: [{ label: "Signup/ownership", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b796e12" }, { label: "Portal flow", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/110faf6" }],
        status: "done"
      },
      {
        date: "19 NOV 2026",
        phase: "Phase 13 · Bilingual",
        title: "/en and /id locale routing",
        summary:
          "The site moves to locale-prefixed routes with dictionaries, locale cookies, country/language negotiation and localized legal/portal pages.",
        actions: ["26c2266 locale routes + Indonesian copy", "Proxy negotiation"],
        decision: "Bilingual strategy is a route contract, not a client-side toggle.",
        evidence: [{ label: "Locale routing", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/26c2266" }],
        status: "done"
      },
      {
        date: "20 NOV 2026",
        phase: "Phase 14 · Landing",
        title: "System copy, services marquee and favicon",
        summary:
          "The landing is rewritten around engineering/system positioning, with client-facing services and a real DFD favicon.",
        actions: ["3ebd1b9 landing copy", "3fc5f45 services/favicon"],
        decision: "Sell the delivery system, not generic agency adjectives.",
        evidence: [{ label: "Landing copy", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/3ebd1b9" }],
        status: "done"
      },
      {
        date: "21–23 NOV 2026",
        phase: "Phase 15 · API safety",
        title: "Pin production and fail previews closed",
        summary:
          "Preview builds reject localhost and production targets; production accepts only the pinned agents-proxy origin. Docs and tests land with the change.",
        actions: ["941323e preview fail-closed", "7c74f6d production pin", "d2b876d production pin at capture"],
        decision: "A preview must never be able to read live agency data.",
        evidence: [{ label: "Preview guard", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/941323e" }, { label: "Production pin", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/7c74f6d" }],
        status: "done"
      },
      {
        date: "24 NOV 2026",
        phase: "Phase 16 · Platform boundary",
        title: "Architecture and performance baseline",
        summary:
          "AgentsProxy closes tenant/feature/manifest boundaries and records the first production stability/performance baseline for the shared API.",
        actions: ["5078223 boundary closure", "docs/PERF-BASELINE-2026-11.md"],
        decision: "Measure the shared backend before claiming performance or scale.",
        evidence: [{ label: "Boundary closure", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/5078223" }, { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" }],
        status: "done"
      },
      {
        date: "28–29 NOV 2026",
        phase: "Phase 17 · Security",
        title: "Least privilege reaches live",
        summary:
          "PR #166 lands the agency_runtime least privilege, same-origin mutation guards, role fixes, API-key lifecycle and security migrations. Live API 7114283 includes the hardening; origin/main ea35267 adds the #178 restore-grants fix, which is not live.",
        actions: ["58e4596 security hardening", "7114283 live API includes #166", "ea35267 origin/main adds #178"],
        decision: "Ship the security layer before the next content release, then close the restore-grants gap.",
        evidence: [{ label: "Security hardening", href: "https://github.com/davinakmalyasha/AgentsProxy/pull/166" }, { label: "Agency runtime design", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/HARDENING-2026-11.md" }],
        status: "done"
      },
      {
        date: "29 NOV 2026",
        phase: "Phase 18 · Contract fix",
        title: "OTP/RBAC compatibility committed",
        summary:
          "Frontend e963761 lands legacy/new OTP challenge adapters, EDITOR content access, safe redirects and 12 Node tests. The tree is clean and the same commit is live; there is still no frontend CI.",
        actions: ["e963761 on main + live", "12 Node tests pass", "No frontend CI workflow"],
        decision: "Commit the auth fix with its tests; treat deployment and CI as separate gates.",
        evidence: [{ label: "Frontend contract fix", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/e963761" }],
        status: "done"
      },
      {
        date: "30 NOV 2026",
        phase: "Phase 19 · Restore",
        title: "Restore-grants fix merged, not live",
        summary:
          "origin/main ea35267 merges the #178 restore-grants fix (6ad765b). Live API 7114283 is one merge behind; the local tree is clean.",
        actions: ["ea35267 origin/main", "6ad765b restore grants", "Live 7114283"],
        decision: "Do not call the restore fix live until the deploy gate promotes it.",
        evidence: [{ label: "Restore-grants merge", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/6ad765b" }],
        status: "current"
      }
    ],
    optimizationTitle: "Delivery model, tenancy and live proof",
    optimizationDescription:
      "What the platform actually does, how the two tenancy models differ, and what is live versus committed.",
    optimizationTables: [
      {
        title: "Current platform inventory",
        description: "Clean current trees, current live deployment and current public data.",
        columns: ["Surface", "Measured", "Method"],
        rows: [
          { label: "Frontend history", values: ["64 commits", "main · e963761"] },
          { label: "Page files", values: ["25", "16 admin + 9 localized site"], emphasis: true },
          { label: "Rendered URLs", values: ["34", "16 admin + 9 × 2 locales"], emphasis: true },
          { label: "Frontend tests", values: ["12 tests / 2 files", "committed · no frontend CI"], emphasis: true },
          { label: "Agency API", values: ["121 route patterns", "61 admin · 22 agent · 22 MCP tools"], emphasis: true },
          { label: "Agency tables", values: ["26", "Postgres public agency domain"] },
          { label: "Agency tests", values: ["38", "12 test files at HEAD"], emphasis: true },
          { label: "Live surface", values: ["e963761 / 7114283", "frontend / API"], emphasis: true },
          { label: "Public data", values: ["0 projects / 0 packages / 0 articles", "live GET · Centrum card pending"] }
        ],
        footnote: "Local frontend e963761 clean; local backend 6ad765b clean; origin/main ea35267. Live API 7114283 is one merge behind (#178 restore-grants).",
        emphasisLast: false
      },
      {
        title: "Agency plane vs project tenant",
        description: "One runtime, two explicit tenancy models — not one label applied to everything.",
        columns: ["Boundary", "DFD agency plane", "Centrum project tenant"],
        rows: [
          { label: "Route", values: ["/api/v1/*", "/v1/p/centrum/*"] },
          { label: "Schema", values: ["public agency tables", "project_centrum"] },
          { label: "Tenancy", values: ["single agency · no RLS", "tenant_id · FORCE RLS"], emphasis: true },
          { label: "Identity", values: ["JWT/OTP/Google + API keys", "project staff sessions"] },
          { label: "Data", values: ["26 agency tables", "18 project tables · 71 endpoints"] },
          { label: "Shared runtime", values: ["same Go binary · Postgres · Redis", "same Go binary · Postgres · Redis"] },
          { label: "CORS row", values: ["dfd-agency paused · not a customer", "real project tenant"], emphasis: true }
        ],
        footnote: "AgentsProxy is the shared multi-tenant runtime; DFD is the single-agency operator; Centrum is the first project tenant.",
        emphasisLast: false
      },
      {
        title: "Freelance delivery model and agent surface",
        description: "Where the platform removes repeatable work, and where a human still owns the decision.",
        columns: ["Stage", "Platform surface", "Agent operation", "Human boundary"],
        rows: [
          { label: "Acquire", values: ["bilingual site · packages · WhatsApp CTA", "read/update leads, projects, articles", "positioning, pricing, sales"] },
          { label: "Order", values: ["signed-in brief · manual invoice", "read/update orders, milestones", "scoping, payment confirmation"] },
          { label: "Deliver", values: ["order → project · milestones · notes", "create/update milestones, notes, activity", "design and build"] },
          { label: "Approve", values: ["client portal · documents · requests", "read/update requests", "client approval"] },
          { label: "Operate", values: ["admin · clients · content · hosting", "read/update projects/articles; send email/WhatsApp", "business decisions, money"] },
          { label: "Automate", values: ["Stark dfd_bridge · 22 MCP tools", "non-money, scoped, client-create approval", "owner approval"], emphasis: true }
        ],
        footnote: "Tool names from internal/agency/mcpserver; no money operations. Stark uses /api/agent/* with DFD_API_URL/DFD_API_KEY.",
        emphasisLast: false
      },
      {
        title: "Auth and role boundary",
        description: "The current committed code and the live deployment are now aligned except for the restore-grants fix.",
        columns: ["Control", "Current code", "Live e963761 / 7114283"],
        rows: [
          { label: "Human session", values: ["httpOnly JWT, 24h max, 7-day cap", "same"] },
          { label: "SUPERADMIN", values: ["password + 6-digit email OTP", "same"] },
          { label: "CLIENT", values: ["password or Google", "same"] },
          { label: "EDITOR", values: ["content routes + content API (articles/packages/projects/promos)", "same after e963761"], emphasis: true },
          { label: "Agency DB role", values: ["dedicated agency_runtime, NOBYPASSRLS", "included in #166"], emphasis: true },
          { label: "Mutations", values: ["SameOrigin wrapper", "included in #166"] },
          { label: "API keys", values: ["lifecycle routes + CIDR", "included in #166"] },
          { label: "OTP contract", values: ["legacy userId + new otpToken", "frontend e963761 + live API"] }
        ],
        footnote: "origin/main ea35267 adds the #178 restore-grants fix; live 7114283 does not include it yet. Both repositories are clean and committed.",
        emphasisLast: false
      },
      {
        title: "Current live truth",
        description: "What a visitor and a machine client can actually see at the 30 Nov review.",
        columns: ["Surface", "Current truth", "Boundary"],
        rows: [
          { label: "Frontend", values: ["e963761 live", "bilingual public, portal, admin"] },
          { label: "API", values: ["7114283 live", "db + redis healthy"] },
          { label: "Local backend", values: ["6ad765b clean", "origin/main ea35267"] },
          { label: "Packages", values: ["0", "pricing cards empty"], emphasis: true },
          { label: "Projects", values: ["0", "Centrum card pending publish"], emphasis: true },
          { label: "Articles", values: ["0", "no public article proof"], emphasis: true },
          { label: "Frontend CI", values: ["none", "12 tests pass locally"], emphasis: true },
          { label: "Payments", values: ["manual invoice", "no online gateway"] }
        ],
        footnote: "Live reads captured at the 30 Nov review. A Vercel redeploy may be required for the new project to pass the one-hour ISR cache.",
        emphasisLast: false
      },
      {
        title: "Honest limitations",
        description: "The platform is real, but the public proof and several integrations are still incomplete.",
        columns: ["Area", "Limitation", "Impact"],
        rows: [
          { label: "Public packages", values: ["0 live", "pricing section has no cards"], emphasis: true },
          { label: "Public articles", values: ["0 live", "no long-form proof"], emphasis: true },
          { label: "Public projects", values: ["0 live", "Centrum card is the next publish"], emphasis: true },
          { label: "Order create", values: ["authenticated POST 500s with Idempotency-Key", "pgx *int64 into $2::text advisory lock"], emphasis: true },
          { label: "Contract drift", values: ["PUT vs PATCH, field mismatch", "admin edits can drop data"] },
          { label: "Shared contracts", values: ["partial runtime adoption", "validation still diverges"] },
          { label: "Payments", values: ["Midtrans removed", "manual invoice/WhatsApp only"] },
          { label: "Providers", values: ["WhatsApp/AI copy stubs", "no live automated delivery"] },
          { label: "Background worker", values: ["disabled on Vercel", "nudges/outbox not guaranteed"] },
          { label: "Releases", values: ["no Git tags/releases", "commit/deploy is the release marker"] },
          { label: "Frontend CI", values: ["none", "12 tests never run automatically"], emphasis: true }
        ],
        footnote: "One real client proves the model, but the public DFD project card is still pending. The empty projects/packages/articles and the missing CI are visible, not hidden.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "A complete four-surface agency product",
        detail: "Bilingual public site, order intake, client workspace and admin back office are one product with separate role journeys."
      },
      {
        title: "Orders become deliverable projects",
        detail: "The backend connects orders, projects, milestones, activities, resources, invoices/contracts and client approvals instead of leaving delivery in email threads."
      },
      {
        title: "A real auth contract, committed and live",
        detail: "Superadmin OTP, client password/Google, editor content routes, JWT cookies, token-version revocation and machine API keys are implemented. Frontend e963761 and live API 7114283 carry the contract; the 12 Node tests and 38 agency tests pass."
      },
      {
        title: "Production API safety",
        detail: "The frontend pins one API origin and fails previews closed rather than letting a staging build read live agency data."
      },
      {
        title: "A repeatable freelance operating model",
        detail: "One Go/Postgres runtime, one acquisition-to-portal pipeline and one admin surface remove the per-client infrastructure that makes bespoke freelance delivery expensive."
      },
      {
        title: "Centrum is the first client and first project tenant",
        detail: "Centrum runs as project_centrum with tenant_id and FORCE RLS on the same runtime. It is the first real client delivery; the DFD public project card is the next publish step, not a seeded logo or a template demo."
      },
      {
        title: "Stark can operate the non-money surface",
        detail: "Stark's dfd_bridge and the mirrored 22 MCP tools read and update leads, orders, milestones, notes, projects and articles. Money is excluded; client creation needs owner approval."
      },
      {
        title: "The proof is bounded",
        detail: "The live catalogue starts with one project and zero packages/articles. Contract drift, missing frontend CI, stub providers and the restore-grants deploy gap are disclosed instead of papered over."
      }
    ],
    learnings: [
      "Multi-tenancy is a route/schema/RLS contract, not a label. The agency plane and the project tenant should not share the same assumption.",
      "Authorization must live at the backend. A proxy can redirect for UX, but it cannot be the role boundary.",
      "Deploy ordering matters for auth. A new OTP contract needs the frontend adapter in the same release window.",
      "A pinned production API and fail-closed previews are cheap insurance against reading live client data from a preview.",
      "A productized freelance business is an operations problem: acquisition, scoping, delivery, approvals, invoicing and follow-up. The portal is the product; the site is the storefront.",
      "Agent automation is only safe when the tool surface excludes money and has explicit scopes and approval.",
      "A shared runtime lowers cost but concentrates blast radius; least privilege and live/local discipline matter.",
      "Public proof must be real. One real client beats a grid of invented logos.",
      "Historical performance claims age quickly; current bundle size and latency must be measured separately."
    ],
    nextSteps: [
      "Publish Centrum as the first DFD project, then publish real packages and at least one article; all three public collections are still empty.",
      "Deploy origin/main ea35267 (#178 restore-grants) through the gate and verify the live API version changes.",
      "Add a frontend CI workflow for the 12 Node tests.",
      "Fix the frontend lint gate and keep it as a release check.",
      "Fix the intake advisory-lock parameter encoding ($2::text receives *int64) and add a store-level order test; authenticated checkout with an Idempotency-Key currently 500s wherever this code runs.",
      "Reconcile admin contract drift: PATCH package updates, field names, settings, draft/inactive lists and editor API permissions.",
      "Keep Stark's dfd_bridge non-money and add integration tests for both the live and local targets.",
      "Implement real WhatsApp/AI-copy providers or remove the administrative stubs from the product promise.",
      "Decide whether the agency background worker should run on Vercel cron or be removed from the live promise.",
      "Consider a long-form Centrum article on DFD once the project card has a testimonial or a second client."
    ],
    evidence: [
      { label: "Frontend repository", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite" },
      { label: "Backend repository", href: "https://github.com/davinakmalyasha/AgentsProxy" },
      { label: "Frontend README", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/blob/main/README.md" },
      { label: "Agency API router", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/internal/agency/router.go" },
      { label: "AgentsProxy architecture", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/ARCHITECTURE.md" },
      { label: "MCP server", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/internal/agency/mcpserver/mcpserver.go" },
      { label: "Agent API contract", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/internal/agency/agent/types.go" },
      { label: "Stark dfd_bridge", href: "https://github.com/davinakmalyasha/Stark_PersonalAgents/blob/master/backend-rs/crates/stark-tools/src/dfd.rs" },
      { label: "Centrum repository", href: "https://github.com/davinakmalyasha/CentrumBadminton" },
      { label: "Centrum live", href: "https://centrum-badminton.vercel.app" },
      { label: "Shared contracts", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/tree/main/shared/src" },
      { label: "Next API pin", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/blob/main/client/api-origin.mjs" },
      { label: "Next rewrite", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/blob/main/client/next.config.mjs" },
      { label: "Locale/auth proxy", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/blob/main/client/src/proxy.ts" },
      { label: "Frontend e963761", href: "https://github.com/davinakmalyasha/DFDAgencyWebsite/commit/e963761" },
      { label: "Restore-grants ea35267", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/ea35267" },
      { label: "Security hardening #166", href: "https://github.com/davinakmalyasha/AgentsProxy/pull/166" },
      { label: "Live site", href: "https://dfdagency.vercel.app/en" },
      { label: "Live API", href: "https://agents-proxy-nine.vercel.app/healthz" },
      { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" },
      { label: "Agency migrations", href: "https://github.com/davinakmalyasha/AgentsProxy/tree/main/internal/db/migrations" },
      { label: "Client signup/ownership", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b796e12" }
    ]
  },
  {
    id: 10,
    title: "Portfolio — 3D Journey",
    category: "Personal Portfolio · Interactive Web",
    year: "2026",
    num: "10",
    status: "Deployed",
    description:
      "This site: a scroll-driven Three.js journey with glass pods, a 15,600-point GPU particle wave, and a complete flowing 2D fallback carrying the same ten case studies.",
    tagline:
      "A monochrome 3D portfolio that still works when WebGL does not.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript 7",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Framer Motion 12",
      "Lenis",
      "Tailwind CSS 4",
      "Plus Jakarta Sans",
      "AVIF",
      "Vercel"
    ],
    images: [
      "/imgOrIcon/projects/portfolio/portfolio-cover.svg",
      "/imgOrIcon/projects/portfolio/portfolio-3d-hero.png",
      "/imgOrIcon/projects/portfolio/portfolio-3d-works.png",
      "/imgOrIcon/projects/portfolio/portfolio-2d-hero.png",
      "/imgOrIcon/projects/portfolio/portfolio-2d-works.png",
      "/imgOrIcon/projects/portfolio/portfolio-case-study.png",
      "/imgOrIcon/projects/portfolio/portfolio-mobile-works.png",
      "/imgOrIcon/projects/portfolio/portfolio-architecture.svg"
    ],
    imageCaptions: [
      "The monochrome cover, portrait and current inventory.",
      "3D home: the camera-mounted particle field, pod shell and scroll prompt.",
      "3D Works: glass cards float over the particle trench as the camera travels.",
      "2D home: the same introduction rendered as a typographic personal index.",
      "2D Works: the ten-project archive with direct case-study access.",
      "Case-study modal: Overview, Architecture, Roadmap and Outcomes tabs; proof tables live inside Outcomes.",
      "Mobile Works: the 2D fallback is the primary experience below 768px.",
      "One content graph, two renderers. WebGL is optional; the case studies are not."
    ],
    galleryTitle: "The portfolio as a product",
    galleryDescription:
      "The 3D journey, the flowing 2D fallback and the detail system added during the ten-case-study renewal.",
    linkGithub: "https://github.com/davinakmalyasha/Portofolio",
    linkDemo: SITE_URL,
    role: "Designer & Engineer",
    timeline: "23 Jan — 29 Nov 2026",
    overview:
      "This portfolio is a monochrome Next.js 16 application with two complete renderers. The 3D mode mounts seven content sections into React Three Fiber pods, moves a camera along a scroll-driven path and renders a vertex-shader particle wave with 15,600 points. The 2D mode is a flowing editorial layout with the same projects, experiences and certificates. Both open the same case-study system: overview, architecture, dated roadmap, proof tables, outcomes, evidence and gallery.",
    context: [
      "The portfolio is both a personal archive and an engineering proof. The public surface combines a 3D journey, a 2D fallback, project and experience detail systems, GitHub telemetry, credential archive and contact routes. The design is deliberately monochrome, with typography and motion carrying the identity rather than colour or stock imagery.",
      "The 3D renderer is a React Three Fiber scene: seven Pod3D section shells, a camera/scroll controller, starfield and atmosphere, a shader-driven particle wave and a custom orbit cursor. The 2D renderer uses Lenis smooth scrolling, IntersectionObserver section state and Framer Motion. Mobile screens, missing WebGL and context-loss errors are routed to the 2D experience rather than leaving an empty canvas.",
      "The current branch is the ten-case-study renewal: 93 working-tree status entries, 7,742 added lines in projects.ts and a new set of detail components, proof tables and roadmaps. It is uncommitted. The deployed custom domain still serves the previous dataset and the previous modal layout. Current measurements describe the working tree, not what is already public.",
      "The codebase has 29 commits, two tags (v2.1.1 and OptimizedVersion) and 62 React components. It contains 10 projects, 2 experiences, 4 certificates, 116 media files and a 10.8 MiB media directory. The new case-study system is statically typed, but there is no automated test suite; verification for this pass is typecheck, lint, production build and real 2D/3D/mobile browser runs."
    ],
    scope: [
      "3D: seven content pods, scroll-driven camera, shader particle wave, starfield, atmosphere, orbit cursor, theme and mode controls.",
      "2D: complete flowing portfolio with Hero, About, Works, Experience, GitHub, Certificates and Contact sections.",
      "Detail system: project/experience modals with overview, architecture, technology map, roadmap, decisions, proof tables, outcomes and evidence.",
      "Motion and loading: intro preloader, font/image decode progress, hover-prefetched 2D chunk, reduced-motion-aware reveals.",
      "Content: ten project case studies, two experiences, four credentials, GitHub telemetry, contact links and theme persistence.",
      "Fallback and resilience: mobile lock to 2D, WebGL support detection, context-loss handling and error-boundary fallback.",
      "Delivery: Next.js App Router, custom domain, metadata/OG, AVIF media and Vercel deployment."
    ],
    constraints: [
      "The current branch is uncommitted: all ten renewed case studies and the new detail components are working-tree work, not deployed.",
      "WebGL is a GPU-dependent optional path, not a prerequisite for content. The 2D mode must preserve every project and detail.",
      "The 3D scene must remain smooth on desktop while a 15,600-point wave, pods, camera, starfield and DOM overlays compete for frame time.",
      "The intro preloader waits for fonts and decoded thumbnails and intentionally stays visible for at least two seconds.",
      "The site has no CMS; project, experience and certificate content is developer-authored TypeScript.",
      "There is no automated test suite. The quality gate is typecheck, lint, production build and browser smoke.",
      "Media totals 116 files / 10.8 MiB; AVIF conversion reduced the historical source set by 88.7%, but that is a commit claim rather than a current benchmark.",
      "The custom domain is live, but the new ten-project dataset is not yet deployed."
    ],
    challenges: [
      "Synchronising a scroll-driven camera with DOM-mounted content so the pods and page state never drift.",
      "Keeping a dense GPU wave and glass-pod scene smooth without per-frame allocation churn.",
      "Making the particle ripple and pod trench land under the pointer at different camera distances.",
      "Providing a complete 2D experience that is not a degraded placeholder.",
      "Turning ten projects into a consistent case-study schema without inventing data or hiding limitations.",
      "Keeping case-study tabs, keyboard navigation, galleries and long proof tables usable on mobile.",
      "Shipping a large content/asset renewal without a test suite."
    ],
    solutions: [
      "One scroll-progress source drives eased pod waypoints and camera position; the active section stays explicit.",
      "The wave displacement runs in the vertex shader; vectors/planes/raycasters are hoisted and squared-distance checks bail early.",
      "Pointer coordinates are raycast onto the wave plane, converted to local space and fed into the shader's trench/ripple uniforms.",
      "The 2D renderer uses the same data and case-study components with flowing sections, so no content is WebGL-only.",
      "A strict DetailFields/Project schema plus shared sections for roadmap, decisions, tables and evidence keeps the ten studies consistent.",
      "The detail tabs implement roving focus, Arrow/Home/End navigation and responsive table scrolling; galleries have captions and alt text.",
      "Typecheck, lint, production build and 2D/3D/mobile browser checks are the current release evidence; deployment remains pending."
    ],
    highlights: [
      { label: "Commits", value: "29", note: "Jan → Nov 2026" },
      { label: "Projects", value: "10", note: "renewed case studies" },
      { label: "Sections", value: "7", note: "3D pods + 2D flow" },
      { label: "GPU points", value: "15,600", note: "65 × 240 wave grid" }
    ],
    architecture: {
      summary:
        "The portfolio is a Next.js 16 client application with a shared content graph and two renderers. The 3D branch uses React Three Fiber: seven Pod3D section shells, a scroll/camera controller, starfield, atmosphere and a 15,600-point vertex-shader wave. The 2D branch renders flowing editorial sections with Lenis and IntersectionObserver. Both renderers use the same project, experience and certificate data and open the same tabbed case-study modal. An intro preloader decodes fonts/thumbnails and prefetches GitHub telemetry. Mobile, no-WebGL and context-loss paths fall back to 2D.",
      diagram: "/imgOrIcon/projects/portfolio/portfolio-architecture.svg",
      components: [
        {
          name: "App shell",
          tech: "Next.js 16 · React 19 · App Router · page.tsx/layout.tsx",
          role: "Theme/font setup, mode state, intro loader, progress rail, project/experience modal state and responsive mode correction."
        },
        {
          name: "3D journey",
          tech: "React Three Fiber · Drei · Three.js",
          role: "Seven content pods, scroll-driven camera path, scene atmosphere, starfield and error boundary. The UI content is DOM mounted into the pods."
        },
        {
          name: "Particle wave",
          tech: "GLSL vertex shader · 65×240 grid",
          role: "GPU wave displacement, pod gravity trench, pointer ripple, hoisted vectors and squared-distance early bailouts."
        },
        {
          name: "2D portfolio",
          tech: "Portfolio2D · Lenis · IntersectionObserver · Framer Motion",
          role: "A complete flowing alternative with Hero, About, Works, Experience, GitHub, Certificates and Contact; it also handles mobile and WebGL failure."
        },
        {
          name: "Content graph",
          tech: "projects.ts · experiences.ts · certificates.ts · typed DetailFields",
          role: "Ten projects, two experiences, four certificates, roadmaps, decisions, proof tables, images, captions and evidence."
        },
        {
          name: "Case-study modal",
          tech: "DetailTabs · DetailSection · RoadmapTimeline · OptimizationTable · ProjectCarousel",
          role: "Keyboard-operable overview/architecture/roadmap/outcomes tabs, stack map, proof tables, evidence and image gallery."
        },
        {
          name: "Delivery",
          tech: "Vercel · custom domain · AVIF · next/font · /api/github",
          role: "Live custom domain, metadata, GitHub telemetry route and compressed media. No CMS or database."
        }
      ],
      flow: [
        "The app mounts with the 3D mode as the server/client default, then corrects small screens to 2D before revealing content.",
        "IntroLoader preloads fonts, the profile image, project/experience thumbnails and GitHub telemetry; it decodes images and reports real progress.",
        "In 3D, Lenis scroll drives a shared progress value. SceneController maps progress to eased pod waypoints and camera position.",
        "Seven Pod3D shells render section content; near-active pods are mounted while distant ones stay inactive to limit work.",
        "ParticleWave updates shader time/focus uniforms, renders the trench around the active pod and handles pointer ripples.",
        "The mode toggle swaps to the lazy-loaded 2D portfolio, scrolls to top and resets the active section; hover prefetches the 2D chunk.",
        "Selecting a project opens the same modal in either mode. Tabs expose overview, runtime architecture, dated roadmap and outcomes/evidence.",
        "The content layer supplies all metadata, galleries, captions and tables; no API is required for project data.",
        "If WebGL is missing, the context is lost or the renderer throws, WebGLErrorBoundary/Fallback2D preserves the experience."
      ],
      boundaries: [
        "WebGL is optional; mobile and error paths must never depend on a canvas to expose content.",
        "The 2D mode is a full renderer, not a text dump: it receives the same case-study system and data.",
        "Project content is static TypeScript; changing a case study requires a rebuild, not an admin edit.",
        "The intro loader trades at least two seconds for controlled asset readiness; it is not a network-time guarantee.",
        "The current branch is uncommitted and the deployed site still serves the previous dataset.",
        "No automated tests, CMS or database exist; browser smoke and the build gate are manual/repo checks.",
        "The 3D scene remains GPU/device-dependent despite fallbacks; performance on low-end hardware is not benchmarked here."
      ],
      recovery: [
        "No WebGL support → Fallback2D immediately.",
        "WebGL context loss or render error → WebGLErrorBoundary/Fallback2D.",
        "Small viewport → forced 2D with the same content and navigation.",
        "Intro asset failure → progress resolves and the loader still completes; images that fail do not block the page.",
        "Theme/mode state is local; a reload reconstructs the correct responsive mode.",
        "A failed 3D route never blocks case-study modals because the 2D dataset is statically available."
      ]
    },
    decisions: [
      {
        title: "Build a spatial portfolio instead of a template",
        context:
          "The site needed to demonstrate frontend engineering as well as list projects.",
        options: ["Editorial static site", "Generic template", "Custom WebGL journey"],
        chosen:
          "A custom React Three Fiber scene with DOM-mounted pods, a camera path and a shader wave.",
        why:
          "The portfolio itself becomes proof of interaction, rendering and performance work.",
        tradeoff:
          "GPU dependency, higher implementation complexity and a real need for a fallback."
      },
      {
        title: "Keep a complete 2D portfolio",
        context:
          "WebGL is unavailable on some devices and unnecessary on small screens; a canvas cannot be the only content path.",
        options: ["Canvas-only", "Static screenshot fallback", "Full flowing 2D renderer"],
        chosen:
          "A second renderer with Hero, About, Works, Experience, GitHub, Certificates and Contact and the same case-study modals.",
        why:
          "Content remains accessible, mobile-first and indexable without pretending the 3D scene is the product.",
        tradeoff:
          "Two renderers to maintain and test; every new section needs a 2D counterpart."
      },
      {
        title: "Move wave displacement to the GPU",
        context:
          "A 65×240 point grid updated in JavaScript every frame would allocate and copy a large buffer.",
        options: ["CPU vertex updates", "Static wave", "Vertex-shader displacement"],
        chosen:
          "Upload the static grid once and compute the two sine waves, trench and pointer ripple in GLSL.",
        why:
          "The CPU no longer rewrites 46,800 floats per frame; only uniforms and camera state change.",
        tradeoff:
          "Shader debugging is harder and the effect is coupled to Three.js material internals."
      },
      {
        title: "Drive both modes from one scroll state",
        context:
          "Camera position, pod activation and navigation must agree, even after mode switches and resizes.",
        options: ["Independent scroll listeners", "Per-section timers", "One shared progress source"],
        chosen:
          "Lenis and the scene controller share one scroll progress value; mode transitions reset scroll and active section deliberately.",
        why:
          "There is one notion of where the visitor is, so the rail and camera cannot disagree.",
        tradeoff:
          "Scroll behaviour must be tuned around reduced motion and mobile mode changes."
      },
      {
        title: "Preload only what the first journey needs",
        context:
          "The media directory is 10.8 MiB; blocking the intro on every full-size image would make the loader unusable.",
        options: ["Load everything", "Load nothing", "Profile + downscaled thumbnails + fonts"],
        chosen:
          "Preload/decode the profile image, downscaled project/experience thumbnails and fonts, and prefetch GitHub data in parallel.",
        why:
          "The visible journey starts with decoded assets while full case-study media loads on demand.",
        tradeoff:
          "The loader still has a two-second minimum and some later images can arrive after the first scroll."
      },
      {
        title: "Make the case study a real detail system",
        context:
          "Ten projects need consistent architecture, roadmap, outcomes, proof and evidence rather than a paragraph in a card.",
        options: ["Long modal prose", "External PDFs", "Typed tabs with tables and evidence"],
        chosen:
          "A shared Project/DetailFields schema with overview, architecture, roadmap, proof tables, outcomes, learnings and evidence tabs.",
        why:
          "Every project answers the same reviewer questions and the comparison stays legible.",
        tradeoff:
          "The data file now adds 7,742 lines (and removes 142); authoring and review cost moved into content."
      },
      {
        title: "Keep monochrome and one detail typeface",
        context:
          "The 3D scene already carries a strong visual identity; case-study readability must not compete with it.",
        options: ["Colour-coded detail cards", "Multiple display fonts", "Monochrome Plus Jakarta Sans detail surfaces"],
        chosen:
          "Monochrome detail surfaces with Plus Jakarta Sans, shared spacing, restrained rules and tabular proof blocks.",
        why:
          "The reading surface stays consistent across ten very different projects.",
        tradeoff:
          "Less per-project visual differentiation; imagery and content must carry the distinction."
      }
    ],
    roadmap: [
      {
        date: "23 JAN 2026",
        phase: "Phase 00 · Prototype",
        title: "Progress upload and CRUD backend",
        summary:
          "The first commits build a progress upload/CRUD backend, then a hero/project section — the portfolio begins as a dynamic app.",
        actions: ["6be8fd2 upload progress", "05ae925 progress CRUD", "0acf569 hero/project"],
        decision: "Start with content management before polishing the public surface.",
        evidence: [{ label: "Initial upload", href: "https://github.com/davinakmalyasha/Portofolio/commit/6be8fd2" }],
        status: "done"
      },
      {
        date: "27–28 JAN 2026",
        phase: "Phase 01 · V1",
        title: "Sections complete and portfolio V1",
        summary:
          "The final sections and a V1 portfolio site land; the README describes the first tech stack.",
        actions: ["8a7f05d final section", "3d5c3dc V1", "8f0467a README"],
        decision: "Ship the first complete portfolio before replacing its architecture.",
        evidence: [{ label: "Portfolio V1", href: "https://github.com/davinakmalyasha/Portofolio/commit/3d5c3dc" }],
        status: "done"
      },
      {
        date: "21 MAY 2026",
        phase: "Phase 02 · Rebuild",
        title: "Remove the legacy backend and rebuild the core",
        summary:
          "The old server/dashboard is removed; TypeScript, theme, hooks, static assets and the 3D canvas become the new core.",
        actions: ["639dc10 remove legacy backend", "68003db TS/deps", "c23a39a theme/assets", "8b3144a 3D engine"],
        decision: "Make the portfolio a frontend-first interactive artifact.",
        evidence: [{ label: "Legacy removal", href: "https://github.com/davinakmalyasha/Portofolio/commit/639dc10" }, { label: "3D engine", href: "https://github.com/davinakmalyasha/Portofolio/commit/8b3144a" }],
        status: "done"
      },
      {
        date: "21 MAY 2026",
        phase: "Phase 03 · Sections",
        title: "Pods, content and root layout",
        summary:
          "The custom slide sections, subcomponents, main entry and root layout establish the seven-section 3D journey.",
        actions: ["fc34e54 sections", "d750515 entry/layout"],
        decision: "Mount real DOM content into spatial pods rather than drawing text in WebGL.",
        evidence: [{ label: "Sections", href: "https://github.com/davinakmalyasha/Portofolio/commit/fc34e54" }],
        status: "done"
      },
      {
        date: "22 MAY 2026",
        phase: "Phase 04 · Media",
        title: "AVIF conversion and media budget",
        summary:
          "PNG/JPG assets convert to high-compression AVIF; the commit records an 88.7% asset-size reduction.",
        actions: ["3a2b3ce AVIF conversion", "Project/experience/certificate media"],
        decision: "Compress the media library before adding more visual complexity.",
        evidence: [{ label: "AVIF conversion", href: "https://github.com/davinakmalyasha/Portofolio/commit/3a2b3ce" }],
        status: "done"
      },
      {
        date: "22 MAY 2026",
        phase: "Phase 05 · WebGL",
        title: "Hoist math and stop per-frame allocation",
        summary:
          "Three.js/ParticleWave vectors and planes are hoisted, square-distance checks bail early and shader work replaces repeated JavaScript math.",
        actions: ["f11160e WebGL math", "Shader wave + cached allocations"],
        decision: "Optimize the frame loop before adding more particles.",
        evidence: [{ label: "WebGL optimization", href: "https://github.com/davinakmalyasha/Portofolio/commit/f11160e" }],
        status: "done"
      },
      {
        date: "22 MAY 2026",
        phase: "Phase 06 · DOM",
        title: "Remove layout thrashing from the cursor",
        summary:
          "The orbit cursor/rAF handlers are throttled and DOM scroll reads cached; event handlers stop forcing repeated layout.",
        actions: ["f921ecc DOM/scroll optimization", "Cached scroll reads"],
        decision: "The 3D frame budget also depends on the DOM layer.",
        evidence: [{ label: "DOM performance", href: "https://github.com/davinakmalyasha/Portofolio/commit/f921ecc" }],
        status: "done"
      },
      {
        date: "22 MAY 2026",
        phase: "Phase 07 · Mobile",
        title: "Responsive layout and jitter fixes",
        summary:
          "Mobile layout bugs and section-loading jitter are fixed; transition tracking is scoped and the 2D path becomes the practical small-screen mode.",
        actions: ["630de0d responsive/mobile", "Scoped transitions"],
        decision: "Small screens should not pay for a canvas they cannot comfortably use.",
        evidence: [{ label: "Mobile fixes", href: "https://github.com/davinakmalyasha/Portofolio/commit/630de0d" }],
        status: "done"
      },
      {
        date: "22 MAY 2026",
        phase: "Phase 08 · Content UI",
        title: "Bento cards, modals and image preloading",
        summary:
          "Cards, experience/project modals and efficient thumbnail preloading are refactored; the README records the optimization story.",
        actions: ["7b937e7 components/preload", "ef40c28 performance README"],
        decision: "Preload the visible journey, not the entire archive.",
        evidence: [{ label: "Preload/components", href: "https://github.com/davinakmalyasha/Portofolio/commit/7b937e7" }],
        status: "done"
      },
      {
        date: "8 SEP 2026",
        phase: "Phase 09 · Content sync",
        title: "Experiences, projects and certificates from CV",
        summary:
          "The data layer is synchronized with the latest CV, including work, stack, logs, GPA and credentials.",
        actions: ["420d220 data sync", "1c361ea About/CV"],
        decision: "Refresh the facts before adding more presentation.",
        evidence: [{ label: "Data sync", href: "https://github.com/davinakmalyasha/Portofolio/commit/420d220" }],
        status: "done"
      },
      {
        date: "8 SEP 2026",
        phase: "Phase 10 · 2D mode",
        title: "Flowing 2D portfolio and mode toggle",
        summary:
          "A complete 2D portfolio, certificates slide, navigation wiring and view-mode toggle are added.",
        actions: ["ca1ff84 2D mode", "5208d1f certificates", "aa334a9 nav wiring"],
        decision: "Treat 2D as a first-class mode, not a fallback page.",
        evidence: [{ label: "2D mode", href: "https://github.com/davinakmalyasha/Portofolio/commit/ca1ff84" }],
        status: "done"
      },
      {
        date: "8 SEP 2026",
        phase: "Phase 11 · Merge",
        title: "Portfolio data and 2D sync merge",
        summary:
          "PR #1 merges the data/2D synchronization branch into main.",
        actions: ["d82327f PR #1 merge", "2D and certificates on main"],
        decision: "Ship both renderers as one portfolio.",
        evidence: [{ label: "2D merge", href: "https://github.com/davinakmalyasha/Portofolio/commit/d82327f" }],
        status: "done"
      },
      {
        date: "5 NOV 2026",
        phase: "Phase 12 · Design",
        title: "Content sync, orbit cursor and polish",
        summary:
          "A November pass synchronizes portfolio content, adds the orbit cursor and polishes the design across sections.",
        actions: ["c41fa12 content/orbit/design", "3305156 branch merge"],
        decision: "Keep the custom cursor part of the spatial language, not a gimmick layer.",
        evidence: [{ label: "Design polish", href: "https://github.com/davinakmalyasha/Portofolio/commit/c41fa12" }],
        status: "done"
      },
      {
        date: "28 NOV 2026",
        phase: "Phase 13 · Security",
        title: "Next.js security update",
        summary:
          "Next.js moves from 16.4.2 to 16.4.6 for the security patch.",
        actions: ["fa81676 Next.js 16.4.6"],
        decision: "Framework security updates are part of the portfolio's own proof.",
        evidence: [{ label: "Repository (local update is unpushed)", href: "https://github.com/davinakmalyasha/Portofolio" }],
        status: "done"
      },
      {
        date: "29 NOV 2026",
        phase: "Phase 14 · Detail schema",
        title: "One case-study schema for ten projects",
        summary:
          "ProjectDetailContent, Decision/Table/Evidence types and shared sections are added so every project answers the same questions.",
        actions: ["DetailFields + Project schema", "Tabs, StackMap, roadmap and proof tables"],
        decision: "A portfolio archive needs a consistent review contract.",
        evidence: [{ label: "Detail components", href: "https://github.com/davinakmalyasha/Portofolio/tree/main/client/components/project-modal" }],
        status: "done"
      },
      {
        date: "29 NOV 2026",
        phase: "Phase 15 · Case studies I",
        title: "Renew Stark through AllStuff",
        summary:
          "The first five case studies are rebuilt with repository evidence, official media, measured tables and limitations.",
        actions: ["01 Stark", "02 4Ceria", "03 MindEase", "04 HRAgents", "05 AllStuff"],
        decision: "Use current working-tree facts where the repository has moved past its last commit.",
        evidence: [{ label: "Current branch", href: "https://github.com/davinakmalyasha/Portofolio/tree/feat/portfolio-data-and-2d-sync" }],
        status: "done"
      },
      {
        date: "29 NOV 2026",
        phase: "Phase 16 · Case studies II",
        title: "Renew VinCommerce, Centrum and the rest",
        summary:
          "VinCommerce, Centrum, Faby Cion, DFD Agency and the portfolio itself receive the same evidence-backed treatment.",
        actions: ["06 VinCommerce", "07 Centrum", "08 Faby Cion", "09 DFD Agency", "10 Portfolio"],
        decision: "The archive should include its own construction, not only client work.",
        evidence: [{ label: "Project data", href: "https://github.com/davinakmalyasha/Portofolio/blob/feat/portfolio-data-and-2d-sync/client/data/projects.ts" }],
        status: "done"
      },
      {
        date: "29 NOV 2026",
        phase: "Phase 17 · Verification",
        title: "Build and browser proof — still uncommitted",
        summary:
          "Typecheck, lint, production build, image/HTTP checks and 2D/3D/mobile browser runs pass. The 93 working-tree entries remain uncommitted and the new dataset is not deployed.",
        actions: ["Typecheck + lint + build", "2D/3D/mobile smoke", "Assets 200", "Commit and deploy pending"],
        decision: "Do not call working-tree work live until it is committed and promoted.",
        evidence: [{ label: "Repository", href: "https://github.com/davinakmalyasha/Portofolio" }],
        status: "current"
      }
    ],
    optimizationTitle: "Rendering and delivery proof",
    optimizationDescription:
      "Code-backed scene counts, media budgets and browser verification for the portfolio itself. Historical optimization claims are labelled as historical.",
    optimizationTables: [
      {
        title: "Current portfolio inventory",
        description: "Current working tree at branch feat/portfolio-data-and-2d-sync, not the deployed dataset.",
        columns: ["Surface", "Measured", "Method"],
        rows: [
          { label: "Repository", values: ["29 commits · 2 tags", "HEAD fa81676"] },
          { label: "Working tree", values: ["93 status entries", "10 renewed case studies uncommitted"], emphasis: true },
          { label: "Components", values: ["62 TSX", "client/components"], emphasis: true },
          { label: "Projects", values: ["10", "typed project data"], emphasis: true },
          { label: "Experiences/certificates", values: ["2 / 4", "typed data"] },
          { label: "Sections", values: ["7", "Home/About/Works/Experience/GitHub/Certificates/Contact"] },
          { label: "Media", values: ["116 files / 10.8 MiB", "client/public/imgOrIcon"], emphasis: true },
          { label: "Tests", values: ["0", "typecheck/lint/build + browser smoke only"] }
        ],
        footnote: "The deployed site still serves the previous dataset. Current counts describe the local branch used for this case study.",
        emphasisLast: false
      },
      {
        title: "3D and 2D rendering surface",
        description: "What the browser actually runs, with measured code counts and historical optimization claims separated.",
        columns: ["Control", "Current implementation", "Evidence / limit"],
        rows: [
          { label: "3D scene", values: ["7 pods + camera + starfield", "React Three Fiber"], emphasis: true },
          { label: "Particle wave", values: ["15,600 points", "65 × 240 grid in GLSL"], emphasis: true },
          { label: "Wave math", values: ["GPU vertex displacement", "hoisted vectors + early bailouts"] },
          { label: "2D fallback", values: ["complete 7-section renderer", "same content + modals"] },
          { label: "Mobile", values: ["forced 2D below 768px", "canvas inaccessible"] },
          { label: "Error path", values: ["support check + boundary fallback", "context loss handled"], emphasis: true },
          { label: "Preload", values: ["fonts + profile + thumbnails", "decode + GitHub prefetch"] },
          { label: "Asset reduction", values: ["AVIF −88.7% historical", "commit 3a2b3ce; not remeasured"] }
        ],
        footnote: "No current FPS, LCP or Lighthouse score is stored for this branch. The honest performance evidence is code shape, media budget, build and browser smoke.",
        emphasisLast: false
      },
      {
        title: "Detail-system quality and boundaries",
        description: "The ten-case-study renewal is structurally complete, but not yet released.",
        columns: ["Area", "Current state", "Boundary"],
        rows: [
          { label: "Case-study tabs", values: ["Overview/Architecture/Roadmap/Outcomes", "roving focus + arrow/Home/End"], emphasis: true },
          { label: "Evidence", values: ["repository, commits, docs, live links", "no invented metrics"] },
          { label: "Proof tables", values: ["responsive horizontal scroll", "case-study data is long"] },
          { label: "Galleries", values: ["captions + alt text", "real repository/live screens"] },
          { label: "Content editing", values: ["TypeScript data", "no CMS"] },
          { label: "Tests", values: ["none", "browser smoke manual"] },
          { label: "Deployment", values: ["custom domain live", "new dataset pending"], emphasis: true },
          { label: "Branch state", values: ["93 uncommitted entries", "review required before commit"] }
        ],
        footnote: "The portfolio is complete as a working tree; the final release step is commit, review and deploy.",
        emphasisLast: false
      }
    ],
    outcomes: [
      {
        title: "The archive proves the engineering",
        detail: "A custom 3D scene, GPU wave, scroll-driven camera and a second complete renderer make the portfolio itself a working technical artifact."
      },
      {
        title: "Ten projects now use one review contract",
        detail: "Every case study has context, scope, architecture, decisions, a dated roadmap, proof tables, outcomes, limitations and evidence."
      },
      {
        title: "The 2D mode is not a downgrade",
        detail: "Mobile and no-WebGL visitors get the same projects, experiences, certificates and case-study details."
      },
      {
        title: "Detail surfaces stay readable",
        detail: "Monochrome typography, Plus Jakarta Sans, keyboard tabs, responsive tables and real screenshots keep ten very different projects legible."
      },
      {
        title: "The release state is honest",
        detail: "The deployed site and the uncommitted ten-project renewal are clearly separated; the final commit/deploy is still pending."
      }
    ],
    learnings: [
      "A 3D portfolio needs a 2D product underneath it. The fallback cannot be an apology.",
      "Shader work is also allocation work: hoisting vectors and removing per-frame CPU math matters as much as the visual.",
      "A single scroll-progress source keeps camera, section rail and mode transitions coherent.",
      "Preloading should target the visible journey, not the entire media archive.",
      "A case-study schema is a design decision: the tabs and proof tables shape how reviewers read the work.",
      "Historical optimization claims age; label them and measure the current branch separately.",
      "An uncommitted branch is not deployed. The last mile is commit, review and promotion."
    ],
    nextSteps: [
      "Commit the ten renewed case studies and detail-system changes after review, then deploy the custom domain.",
      "Add a small Playwright/unit suite for mode switching, modal tabs, mobile fallback and asset preloading.",
      "Measure current LCP/INP/CLS and FPS on desktop/mobile, including the intro loader and 3D scene.",
      "Re-run the AVIF/media budget against the new screenshots and consider an asset CDN or route-level prefetch.",
      "Add reduced-motion and low-power-device behaviour for the intro and 3D camera.",
      "Consider a content validation script for project counts, image dimensions, unique roadmap dates and broken evidence links.",
      "Keep the 2D fallback current whenever a new section or case-study field is added."
    ],
    evidence: [
      { label: "GitHub repository", href: "https://github.com/davinakmalyasha/Portofolio" },
      { label: "Live portfolio", href: SITE_URL },
      { label: "Deployed project data (older dataset)", href: "https://github.com/davinakmalyasha/Portofolio/blob/main/client/data/projects.ts" },
      { label: "3D canvas", href: "https://github.com/davinakmalyasha/Portofolio/blob/main/client/components/Canvas3D.tsx" },
      { label: "Particle wave", href: "https://github.com/davinakmalyasha/Portofolio/blob/main/client/components/ParticleWave.tsx" },
      { label: "2D fallback", href: "https://github.com/davinakmalyasha/Portofolio/blob/main/client/components/Fallback2D.tsx" },
      { label: "Portfolio 2D renderer", href: "https://github.com/davinakmalyasha/Portofolio/tree/main/client/components/portfolio2d" },
      { label: "Deployed project-modal directory", href: "https://github.com/davinakmalyasha/Portofolio/tree/main/client/components/project-modal" },
      { label: "AVIF optimization", href: "https://github.com/davinakmalyasha/Portofolio/commit/3a2b3ce" },
      { label: "WebGL optimization", href: "https://github.com/davinakmalyasha/Portofolio/commit/f11160e" },
      { label: "2D mode", href: "https://github.com/davinakmalyasha/Portofolio/commit/ca1ff84" },
      { label: "Remote feature branch (older than working tree)", href: "https://github.com/davinakmalyasha/Portofolio/tree/feat/portfolio-data-and-2d-sync" },
      { label: "Repository history", href: "https://github.com/davinakmalyasha/Portofolio/commits/main" }
    ]
  }
];
