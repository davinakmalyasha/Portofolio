import { Experience } from "../types/portfolio.types";

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 1,
    title: "IT Development Intern",
    company: "PT Len Industri (Persero) | Bandung, Indonesia",
    category: "Internship",
    year: "2026",
    date: "February 2026 - August 2026",
    num: "01",
    description:
      "Six months across Camunda BPMN, Formsflow.ai, autonomous coding agents and a LangGraph SDLC prototype that later informed Stark.",
    tagline:
      "Six months, four approaches, one prototype: BPMN, low-code, agentic coding and a six-role SDLC pipeline.",
    techStack: [
      "Python",
      "LangChain",
      "LangGraph",
      "Deep Agents",
      "DeepSeek API",
      "Camunda 7",
      "BPMN 2.0",
      "React",
      "Formsflow.ai",
      "Keycloak",
      "Form.io",
      "Telegram Bot API",
      "JSON",
      "SPARC",
      "Google Antigravity",
      "Jules"
    ],
    images: [
      "/imgOrIcon/internship_len_itdev_6months.avif",
      "/imgOrIcon/internship_thumb.avif",
      "/imgOrIcon/experience/len/len-cover.svg",
      "/imgOrIcon/experience/len/len-bpmn-poc.svg",
      "/imgOrIcon/experience/len/len-sparc-build.jpg",
      "/imgOrIcon/experience/len/len-agent-architecture.svg"
    ],
    imageCaptions: [
      "The Len campus in Bandung. The internship sat inside the company's IT development function, with weekly progress presentations.",
      "The Len lobby. The six-month placement ran from February to August 2026.",
      "Six months, four approaches: Camunda, Formsflow.ai, Antigravity/Jules and LangGraph.",
      "Simplified reconstruction of the Camunda 7 proof: a React client drives a BPMN procurement process over REST. The internal model is not public.",
      "A frame from the recorded Antigravity build: SPARC documents, a Laravel backend and a Vite front end. The walkthrough runs 2h23m.",
      "The final prototype, reconstructed from the handover: a fixed six-role LangGraph sequence with tools, JSON memory and DeepSeek. Sequential, fragile outside the demo, never deployed."
    ],
    galleryTitle: "Inside the internship",
    galleryDescription: "The site, the recorded build and the architectures behind the work.",
    linkDemo: "https://youtu.be/rOu_jgi-4_A",
    demoLabel: "Watch walkthrough",
    role: "IT Development Intern — Automation & Agentic Systems",
    timeline: "Feb — Aug 2026",
    overview:
      "A six-month internship in PT Len Industri's IT development function, moving from classical BPMN workflow automation to low-code platforms, autonomous coding agents and finally a multi-agent software-development-lifecycle (SDLC) prototype. The work produced one Camunda proof of concept, one documented Formsflow.ai failure, a two-hour Antigravity build recorded end to end, and a LangGraph prototype that could call tools and keep JSON memory but remained fragile outside its demo path. That prototype became the architectural starting point for Stark.",
    context: [
      "PT Len Industri (Persero) is an Indonesian state-owned defense electronics company based in Bandung. I joined its IT development function for a six-month internship from February to August 2026. The format was research-heavy: each phase ended in a working session or a weekly presentation, and the next phase usually started from what the previous one exposed.",
      "Month one was Camunda. I studied BPMN 2.0, how a process engine executes a model, and the licensing and operational trade-offs around Camunda 7. The exercise was a laptop procurement system: model the request and approval flow, run it on Camunda, and connect a React front end over REST. It worked as a proof of concept. It was not a production system.",
      "Month two was Formsflow.ai, the low-code alternative. It bundles Form.io for forms, Camunda for workflow, Keycloak for identity and Redash for analytics. I deployed the stack on a virtual machine on my laptop and worked through the services one by one. I never got a working end-to-end deployment. Documentation gaps and setup errors blocked it. I learned how the pieces fit, but produced no working system.",
      "Months three and four moved to agentic coding. I used Google Antigravity with the SPARC framework — specification, pseudocode, architecture, refinement, completion — and rebuilt the laptop procurement system in about two hours. I recorded the full walkthrough and published it. I evaluated Google Jules in parallel; it was the weaker tool for this work because I could not see progress, could not see the code, and had no meaningful human-in-the-loop checkpoint.",
      "Months five and six came from the IT team's own pain point. The unit's General Manager introduced the idea of applying agents to the SDLC: one agent for the business analyst, one for the system analyst, one for the developer, one for developer testing, one for DevOps and one for the analyst. I found LangChain, LangGraph and Deep Agents, started with a bare Python file built through Antigravity, and iterated through a web UI and a Telegram bot. The final version could call tools, keep basic JSON memory, run through a Python backend and call DeepSeek through its API. It was still a prototype. Its architecture is the part that survived: Stark is the continuation, with a supervisor, policy, sandbox and durable sessions replacing the brittle layers."
    ],
    scope: [
      "Research Camunda 7, BPMN 2.0, process-engine concepts and licensing; present the findings to the team.",
      "Model the laptop procurement flow and connect a React front end to the Camunda engine over REST.",
      "Deploy and evaluate Formsflow.ai on a local virtual machine, including Form.io, Camunda, Keycloak and the surrounding services.",
      "Evaluate Google Antigravity and Jules under the SPARC framework; build and record the two-hour procurement demo.",
      "Design and iterate the six-role SDLC agent prototype: role prompts, LangGraph sequencing, tools, JSON memory, web UI and Telegram bot.",
      "Present progress weekly and hand over the prototype's architecture at the end of the placement."
    ],
    constraints: [
      "Six-month internship, four separate research tracks and a weekly presentation cadence.",
      "Internal environment and local virtual machines; no production access or deployment.",
      "Formsflow.ai's multi-service setup and documentation gaps blocked a working end-to-end deployment.",
      "No dedicated team or production SLO; the agent work was a prototype, not a product.",
      "Model access went through the DeepSeek API; the prototype did not add a separate provider layer.",
      "Internal BPMN models and source code are not public; the recorded walkthrough, site photos and reconstructed diagrams are the visible evidence."
    ],
    challenges: [
      "Turning a BPMN model into a working automation backend for a laptop procurement flow.",
      "Standing up Formsflow.ai as a full low-code alternative.",
      "Testing whether autonomous coding agents could deliver the procurement system quickly.",
      "Mapping an SDLC workflow to role-specific agents.",
      "Making the prototype usable outside a bare Python file."
    ],
    solutions: [
      "Researched Camunda 7 and BPMN 2.0, modeled the request and approval process, and connected a React front end to the engine over REST. The result was a proof of concept that demonstrated the pattern, not a deployed procurement system.",
      "Deployed the stack on a local VM and worked through Form.io, Camunda, Keycloak and the forms-flow services. The deployment never reached a working end-to-end state; documentation gaps and setup errors blocked it. I documented the failure and presented it as a negative result.",
      "Used Google Antigravity with SPARC to build the laptop procurement system in about two hours and recorded a 2h23m walkthrough. Jules was evaluated in parallel but gave poor results: no visible progress, no human-in-the-loop checkpoint and no code visibility.",
      "Derived six roles from the IT team's pain points — business analyst, system analyst, developer, developer testing, DevOps and analyst — and prototyped them as a fixed LangGraph sequence. The first version worked for the demo prompt ('make me a calculator') and failed on prompts outside that path.",
      "Added a web surface and a Telegram bot, then iterated on the architecture. The final version supported tool calling, JSON-based memory, a Python backend and DeepSeek through its API. It remained a prototype with no production deployment."
    ],
    highlights: [
      { label: "Duration", value: "6 mo", note: "Feb — Aug 2026" },
      { label: "Approaches", value: "4", note: "BPMN · low-code · agentic coding · agents" },
      { label: "SDLC roles", value: "6", note: "BA → SA → dev → test → DevOps → analyst" },
      { label: "Recorded build", value: "2 h", note: "Antigravity + SPARC; 2h23m video" }
    ],
    architecture: {
      summary:
        "The final prototype is a Python service around a LangGraph state graph. A web UI or Telegram bot starts a run; the graph executes six role agents in a fixed sequence; each role reads the previous artefact, can call a small tool set and writes its output to JSON state. DeepSeek is called through its API. The design is deliberately sequential: it has tool calling and basic memory, but the scope stopped at the graph, the JSON store, the two interfaces and the hosted model. Dynamic replanning, an independent verifier, a sandbox, a durable queue and production deployment were not part of the prototype.",
      diagram: "/imgOrIcon/experience/len/len-agent-architecture.svg",
      components: [
        {
          name: "Entry surfaces",
          tech: "Web UI · Telegram Bot API",
          role: "Start a run and receive the final artefact. Both surfaces call the same Python run path; neither triggers work in the background."
        },
        {
          name: "Python service",
          tech: "Python",
          role: "Owns request validation, the run lifecycle, the interface adapters and the JSON state writes."
        },
        {
          name: "LangGraph graph",
          tech: "LangGraph · LangChain",
          role: "Executes the six role nodes with deterministic edges and a shared state object."
        },
        {
          name: "Role agents",
          tech: "Deep Agents · role prompts",
          role: "Business analyst, system analyst, developer, developer testing, DevOps and analyst. Each owns one prompt and one expected artefact."
        },
        {
          name: "Tool layer",
          tech: "Python functions",
          role: "A small set of wired functions the agents can call during a run. A sandbox, approval gate or policy layer was outside the prototype scope."
        },
        {
          name: "Memory",
          tech: "JSON",
          role: "Stores the project brief and prior artefacts between steps and runs. Inspectable, but not transactional or replayable."
        },
        {
          name: "Model",
          tech: "DeepSeek API",
          role: "Generates each role output. A hosted API dependency; the prototype did not add a second provider."
        }
      ],
      flow: [
        "A human starts a run from the web UI or Telegram bot and supplies a project brief.",
        "The Python service creates the run and writes the brief into JSON state.",
        "LangGraph executes the fixed sequence: business analyst → system analyst → developer → developer testing → DevOps → analyst.",
        "Each role reads the accumulated artefacts, calls an allowed tool if needed and writes its output back to state.",
        "DeepSeek generates the role output through the API; the next node receives it without an independent verifier.",
        "The final artefact returns to the entry surface. The next run starts from persisted JSON state, not an autonomous loop."
      ],
      boundaries: [
        "The graph is sequential. It does not choose roles dynamically or replan after a failed handoff.",
        "JSON is a prototype store, not a database, queue or event log; concurrent runs and replay are not supported.",
        "Tools are wired functions; a sandbox, approval gate or policy layer was outside the prototype scope.",
        "The prototype was not deployed to production; authentication, an SLA and monitoring were outside the handover.",
        "Formsflow.ai never reached a working end-to-end state; the attempt is documented as a negative result.",
        "The Camunda POC, the two-hour Antigravity build and the LangGraph prototype are three separate artefacts, not one production system."
      ],
      recovery: [
        "A failed model call could stop the run; retry and checkpointing were not part of the first design.",
        "A bad artefact could propagate to the next role; the pipeline had no independent verifier or approval gate.",
        "JSON state can be overwritten; there is no append-only log or replay.",
        "Out-of-distribution prompts fail because the pipeline is tuned to a narrow demo path.",
        "Stark later adds a supervisor, policy, sandbox, durable sessions and replay to address these gaps."
      ]
    },
    decisions: [
      {
        title: "Camunda 7 for the first automated procurement flow",
        context: "The brief needed a real process engine, not a hard-coded status field.",
        options: ["Camunda 7 with BPMN 2.0", "Formsflow.ai", "Custom workflow code"],
        chosen: "Camunda 7 with a BPMN 2.0 model and a React client over REST.",
        why: "The process could be inspected and changed in a BPMN model; the engine owned task state and the approval gateway.",
        tradeoff: "Another runtime to operate, and the proof never reached production identity, integrations or audit."
      },
      {
        title: "Evaluate Formsflow.ai instead of building the low-code stack in-house",
        context: "Formsflow.ai advertised the pieces the procurement flow needed: forms, workflow, identity and analytics.",
        options: ["Build forms, auth and workflow in-house", "Adopt Formsflow.ai", "Stay on Camunda 7"],
        chosen: "Deploy Formsflow.ai on a local VM and evaluate the full stack.",
        why: "It was the closest bundled answer to the brief and a useful comparison against the Camunda-only proof.",
        tradeoff: "Form.io, Camunda, Keycloak and Redash are separate services; documentation gaps and setup errors blocked a working deployment."
      },
      {
        title: "Antigravity with SPARC for the rapid procurement build",
        context: "The team wanted to see how fast an agentic IDE could produce the same system.",
        options: ["Hand-build the demo", "Use Antigravity with SPARC", "Use Jules"],
        chosen: "Antigravity with the SPARC framework.",
        why: "SPARC gave the build a visible specification-to-completion structure; Antigravity could work across the repository and show progress.",
        tradeoff: "A two-hour demo is not a delivery estimate; the output still needed review and production hardening."
      },
      {
        title: "A fixed LangGraph sequence over an autonomous supervisor",
        context: "The SDLC pain point mapped cleanly to six roles, but the first prototype had to stay debuggable.",
        options: ["One prompt with all roles", "Fixed sequential graph", "Autonomous supervisor with dynamic routing"],
        chosen: "A fixed sequential LangGraph graph, one node per role.",
        why: "It matched the six-role mental model, made each handoff inspectable and was small enough to iterate weekly.",
        tradeoff: "It could not replan, choose roles dynamically or recover from a bad handoff; prompts outside the demo path failed."
      },
      {
        title: "JSON memory for the prototype",
        context: "Runs needed to retain the brief and prior artefacts between steps.",
        options: ["In-memory only", "JSON file state", "A database or event log"],
        chosen: "A JSON project store.",
        why: "It was inspectable, required no infrastructure and made the state visible during demos.",
        tradeoff: "No transactions, concurrency, replay or durable queue; Stark later moved to SQLite/JSONL."
      },
      {
        title: "DeepSeek API as the model backend",
        context: "The prototype needed a hosted model that could be called from Python without local GPU infrastructure.",
        options: ["Local model", "DeepSeek API", "Multiple hosted providers"],
        chosen: "DeepSeek through its API.",
        why: "It gave the prototype a usable model without owning inference infrastructure.",
        tradeoff: "Network dependency; the prototype did not add a fallback provider."
      }
    ],
    roadmap: [
      {
        date: "Feb 2026",
        phase: "Phase 01 / Camunda",
        title: "BPMN and Camunda 7 research",
        summary: "Studied BPMN 2.0, process-engine execution, deployment options and the licensing questions around Camunda 7.",
        actions: [
          "Built a working understanding of BPMN tasks, gateways and process state.",
          "Reviewed the community and commercial editions before choosing the proof-of-concept path."
        ],
        evidence: [{ label: "Camunda 7 docs", href: "https://docs.camunda.org/manual/latest/" }],
        status: "done"
      },
      {
        date: "Feb 2026",
        phase: "Phase 01 / Camunda",
        title: "Laptop procurement proof",
        summary: "Modeled the request and approval flow and connected a React surface to the engine over REST.",
        actions: [
          "Modeled request → manager review → approval gateway → IT fulfilment.",
          "Kept BPMN logic in Camunda and the React surface thin."
        ],
        decision: "Use BPMN for process state; do not rebuild the workflow in React.",
        status: "done"
      },
      {
        date: "Mar 2026",
        phase: "Phase 02 / Formsflow",
        title: "Formsflow.ai deployment attempt",
        summary: "Stood up Form.io, Camunda, Keycloak and Redash on a local virtual machine to compare the full low-code stack.",
        actions: [
          "Worked through service configuration and the authentication flow.",
          "Tested the platform as a bundled alternative to the Camunda-only proof."
        ],
        evidence: [{ label: "Formsflow architecture", href: "https://aot-technologies.github.io/forms-flow-ai-doc/system-architecture" }],
        status: "done"
      },
      {
        date: "Mar 2026",
        phase: "Phase 02 / Formsflow",
        title: "Documented failure",
        summary: "The stack never reached a working end-to-end state. Documentation gaps and setup errors blocked the deployment.",
        actions: [
          "Recorded the failing services and configuration points.",
          "Presented the negative result instead of claiming a working system."
        ],
        decision: "Stop the deployment and keep the findings; do not present a broken stack as delivered.",
        status: "done"
      },
      {
        date: "Apr 2026",
        phase: "Phase 03 / Agentic coding",
        title: "SPARC with Antigravity",
        summary: "Wrote the five SPARC documents and used Antigravity to implement the laptop procurement system against them.",
        actions: [
          "Produced specification, pseudocode, architecture, refinement and completion documents.",
          "Built the procurement system inside the agentic IDE."
        ],
        evidence: [{ label: "SPARC methodology", href: "https://github.com/ruvnet/sparc" }],
        status: "done"
      },
      {
        date: "10 Apr 2026",
        phase: "Phase 03 / Agentic coding",
        title: "Two-hour build recorded",
        summary: "The procurement demo reached a working state in about two hours; the published walkthrough runs 2h23m.",
        actions: [
          "Recorded the full Antigravity session.",
          "Published the walkthrough on YouTube."
        ],
        evidence: [{ label: "YouTube walkthrough", href: "https://youtu.be/rOu_jgi-4_A" }],
        status: "done"
      },
      {
        date: "Apr–May 2026",
        phase: "Phase 03–04 / Evaluation",
        title: "Jules evaluation",
        summary: "Jules was tested in parallel and produced poor results for this workflow: no visible progress, no human-in-the-loop checkpoint and no code visibility.",
        actions: [
          "Compared the asynchronous agent against the IDE-centric Antigravity workflow.",
          "Recorded the visibility and review gaps."
        ],
        evidence: [{ label: "Google Jules", href: "https://jules.google/" }],
        status: "done"
      },
      {
        date: "May 2026",
        phase: "Phase 04 / SDLC discovery",
        title: "Six-role SDLC map",
        summary: "The IT team's pain point was the SDLC handoff, not a single coding task. The unit's General Manager introduced the agent-per-role direction.",
        actions: [
          "Mapped business analyst, system analyst, developer, developer testing, DevOps and analyst.",
          "Turned each role into a prompt and an expected artefact."
        ],
        decision: "Start with a fixed sequence, not an autonomous supervisor.",
        status: "done"
      },
      {
        date: "Jun 2026",
        phase: "Phase 05 / Prototype",
        title: "First LangGraph pipeline",
        summary: "A bare Python file built with Antigravity ran the six roles in one direction. The calculator demo worked; prompts outside that path failed.",
        actions: [
          "Implemented the sequential graph.",
          "Tested the happy path and recorded the failure modes."
        ],
        evidence: [{ label: "LangGraph", href: "https://langchain-ai.github.io/langgraph/" }],
        status: "done"
      },
      {
        date: "Jun 2026",
        phase: "Phase 05 / Prototype",
        title: "Web UI and Telegram bot",
        summary: "Two entry surfaces made the prototype demonstrable without a terminal.",
        actions: [
          "Added a browser surface for starting runs and reading output.",
          "Added a Telegram bot using the same Python run path."
        ],
        status: "done"
      },
      {
        date: "Jul 2026",
        phase: "Phase 06 / Iteration",
        title: "Architecture rewrites",
        summary: "Weekly demos exposed the weak points: state, tool access, interface coupling and the lack of a verifier. The prototype was rewritten around those boundaries.",
        actions: [
          "Separated the run lifecycle from the interfaces.",
          "Added tool calling and JSON state.",
          "Kept the role sequence deterministic."
        ],
        status: "done"
      },
      {
        date: "Jul 2026",
        phase: "Phase 06 / Iteration",
        title: "Final prototype capabilities",
        summary: "The last version could call tools, keep basic JSON memory, run through a Python backend and call DeepSeek through its API. It was still not production software.",
        actions: [
          "Verified the web and Telegram paths.",
          "Documented the boundaries and failure modes."
        ],
        evidence: [{ label: "Deep Agents", href: "https://docs.langchain.com/oss/python/deepagents/overview" }],
        status: "done"
      },
      {
        date: "Aug 2026",
        phase: "Handover",
        title: "Architecture carried into Stark",
        summary: "The internship ended with a prototype and a clear next architecture. Stark continues the work with a supervisor, policy, sandbox, durable sessions and replay.",
        actions: [
          "Handed over the role graph, tool/memory model and lessons.",
          "Kept the prototype's limits explicit."
        ],
        evidence: [{ label: "Stark repository", href: "https://github.com/davinakmalyasha/Stark_PersonalAgents" }],
        status: "done"
      }
    ],
    outcomes: [
      {
        title: "Camunda 7 proof of concept",
        detail: "Modeled the laptop procurement flow in BPMN 2.0 and connected a React front end to the engine over REST. It demonstrated the automation pattern; it was not deployed."
      },
      {
        title: "Formsflow.ai negative result",
        detail: "Deployed the stack on a local VM and documented where it broke. The failure clarified the operational cost behind a low-code platform: Form.io, Camunda, Keycloak and Redash are separate services with separate failure modes."
      },
      {
        title: "Two-hour agentic build",
        detail: "Used Antigravity with SPARC to build a working laptop procurement demo in about two hours and recorded the full 2h23m walkthrough. Jules was evaluated in parallel but gave poor visibility and no human-in-the-loop."
      },
      {
        title: "Six-role SDLC prototype",
        detail: "Mapped business analyst, system analyst, developer, developer testing, DevOps and analyst into a LangGraph sequence; added tool calling, JSON memory, a web UI and a Telegram bot, with DeepSeek as the model."
      },
      {
        title: "Architecture carried into Stark",
        detail: "The role graph, tool layer and memory model became the starting point for Stark's orchestrated multi-agent architecture. Stark's cloud surface drew on the Jules evaluation, and its group-project model on the SDLC handoff. Stark replaced the brittle parts with a supervisor, policy, sandbox and durable sessions."
      },
      {
        title: "Weekly research-to-demo cadence",
        detail: "Each phase ended in a presentation: research, build, show, critique and rewrite. The negative Formsflow result was presented as a result, not hidden."
      }
    ],
    optimizationTitle: "Four approaches, four outcomes",
    optimizationDescription:
      "A comparison of what each phase actually produced — including the phase that did not work.",
    optimizationTables: [
      {
        title: "Approach comparison",
        description: "The internship moved through four different answers to the same procurement and automation problem.",
        columns: ["Phase", "Approach", "What worked", "What did not"],
        rows: [
          {
            label: "01 · Feb",
            values: ["Camunda 7 + BPMN 2.0", "Process model ran; React connected over REST", "Proof only; no production deployment"]
          },
          {
            label: "02 · Mar",
            values: ["Formsflow.ai on a local VM", "Form.io, Camunda, Keycloak and Redash explored", "No working end-to-end; docs and setup blocked it"]
          },
          {
            label: "03–04 · Apr–May",
            values: ["Antigravity + SPARC / Jules", "Procurement demo in ~2h; 2h23m walkthrough recorded", "Jules: no visible progress, no HITL, no code visibility"]
          },
          {
            label: "05–06 · Jun–Jul",
            values: ["LangGraph + Deep Agents + DeepSeek", "Six-role pipeline; tools, JSON memory, web + Telegram", "Sequential; brittle outside demo; no production deploy"],
            emphasis: true
          }
        ],
        footnote: "Month-level dates. Internal BPMN models and source code are not public; the walkthrough, site photos and selected diagrams are the visible evidence."
      },
      {
        title: "Final prototype capability matrix",
        description: "What the last version could do, and the boundary that kept it a prototype.",
        columns: ["Capability", "Status", "Boundary"],
        rows: [
          { label: "Role sequence", values: ["Working", "Fixed BA → SA → dev → test → DevOps → analyst; no dynamic routing"] },
          { label: "Tool calling", values: ["Working", "Small wired tool set; sandbox and policy were out of scope"] },
          { label: "Memory", values: ["Working", "JSON state; no transactions, concurrency or replay"] },
          { label: "Interfaces", values: ["Working", "Web UI + Telegram bot; human-started runs"] },
          { label: "Model", values: ["Working", "DeepSeek API; no second provider in scope"] },
          { label: "Production readiness", values: ["Not claimed", "Prototype scope, not a production handover"] }
        ],
        footnote: "Based on the final prototype at handover; no benchmark was run."
      }
    ],
    learnings: [
      "Low-code is not low-effort: Formsflow.ai bundles Form.io, Camunda, Keycloak and Redash, and each service adds configuration and failure surface.",
      "A recorded two-hour build is a demo, not a delivery estimate; the video shows the happy path, not production hardening.",
      "Jules' asynchronous model made progress and code review opaque; human-in-the-loop visibility matters more than raw autonomy.",
      "A deterministic role pipeline is easy to explain and demo, but it fails on out-of-distribution prompts; the next step is a supervisor with verification and recovery.",
      "The most useful result of the internship was the architecture, not the prototype: Stark inherited the role graph and replaced the weak memory, policy and orchestration layers."
    ],
    nextSteps: [
      "Stark: replace the fixed graph with a supervisor, policy, sandbox and durable sessions.",
      "Keep the Camunda proof as a reference for explicit BPMN processes, not as a production deployment.",
      "Turn the Formsflow.ai failure into an operational checklist for future low-code evaluations.",
      "If the prototype is revived, add a real database or event log, authentication, provider fallback and an evaluation harness."
    ],
    evidence: [
      { label: "YouTube — two-hour SPARC build walkthrough", href: "https://youtu.be/rOu_jgi-4_A" },
      { label: "PT Len Industri — company profile", href: "https://len.co.id/len" },
      { label: "Camunda 7 documentation", href: "https://docs.camunda.org/manual/latest/" },
      { label: "Formsflow.ai architecture", href: "https://aot-technologies.github.io/forms-flow-ai-doc/system-architecture" },
      { label: "SPARC methodology", href: "https://github.com/ruvnet/sparc" },
      { label: "Google Antigravity", href: "https://antigravity.google/" },
      { label: "Google Jules", href: "https://jules.google/" },
      { label: "Stark — continuation repository", href: "https://github.com/davinakmalyasha/Stark_PersonalAgents" }
    ]
  },
  {
    id: 2,
    title: "Freelance Agentic Software Engineer",
    company: "Centrum Badminton (via DFD Agency) | Cirebon, Indonesia",
    category: "Freelance",
    year: "2026",
    date: "August 2026 - Now",
    num: "02",
    description:
      "First client of DFD Agency: a public booking site and staff operations PWA on a Go/Postgres project tenant, with payments, kantin, reports and a role-aware ADK assistant.",
    tagline:
      "The first client engagement that proved the DFD delivery model: one public site, one staff PWA and one project tenant on the shared Go/Postgres runtime.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Go 1.27",
      "Chi",
      "PostgreSQL",
      "Redis 8",
      "pgx",
      "Google ADK",
      "Supabase Edge",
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
      "The official Centrum Badminton Arena mark and the first-client inventory.",
      "Public landing: bilingual ID/EN, live pricing, availability and WhatsApp booking from a seeded local stack.",
      "Owner dashboard: today's court payments, kantin revenue, bookings, occupancy and live-court state.",
      "Schedule: eight seeded facilities, day/evening pricing bands and database-backed maintenance blocks.",
      "New booking: court/date/time selection, customer details and a server-priced confirmation summary.",
      "Payments on an empty seeded day: Rp0, zero transactions and a clear booking CTA instead of invented revenue.",
      "Financial report: monthly court revenue, expenses, court-only net and occupancy from seeded data.",
      "Kantin POS: six seeded products with stored prices, stock and category filters.",
      "AI assistant: role-aware prompt suggestions; no model response is fabricated in the screenshot.",
      "Next.js owns the staff session and UI contract; AgentsProxy owns the project tenant, booking rules, money writes and the ADK runtime."
    ],
    galleryTitle: "Inside the first client",
    galleryDescription:
      "Real screens from the committed Centrum frontend/backend running against an isolated seeded stack, plus the project-tenant architecture.",
    linkGithub: "https://github.com/davinakmalyasha/CentrumBadminton",
    linkDemo: "https://centrum-badminton.vercel.app",
    demoLabel: "Open live app",
    role: "Freelance Engineer — first client of DFD Agency",
    timeline: "22 Aug 2026 — Now",
    overview:
      "Centrum Badminton Arena is the first client of DFD Agency: a public booking site and staff operations PWA for a Cirebon venue. The frontend is Next.js 16; the backend is a project-scoped Go/AgentsProxy tenant at /v1/p/centrum and project_centrum, with bookings, cash/QRIS payments, kantin, reports, push reminders and a role-aware Google ADK assistant. The engagement is the proof that the DFD delivery model can ship a real client system on a shared Go/Postgres runtime.",
    context: [
      "Centrum Badminton Arena is a badminton venue in Cirebon and the first client of DFD Agency. The venue needed one system for the public booking journey and the daily staff operation: schedules, bookings, cash/QRIS payments, kantin sales, expenses, reports, reminders and a role-aware assistant. The engagement started on 22 August 2026.",
      "The public site is bilingual, shows date-aware prices and availability, and sends visitors to WhatsApp. The staff PWA is the operating loop: dashboard, court timeline, manual bookings, customers, payment ledger, court blocks, expenses, recurring series, kantin POS/stock, financial reports, push reminders and an AI assistant. The UI is mobile-first and installable, but private staff HTML is no-store and never cached by the service worker.",
      "The first build was a Next.js/Supabase/Gemini implementation. On 29 September it moved to the AgentsProxy connector and proxy agent endpoint; the backend gained tenant-scoped sessions, durable delivery, an ADK runtime and project-schema isolation. In November, Centrum moved to /v1/p/centrum and project_centrum, added deploy gates and a measured performance program. The live public site and staff app are deployed on Vercel.",
      "The current frontend main is 4843d1c with 98 commits and staff MFA/enrollment committed. The working tree still has 10 uncommitted changes across reports, customers, payments, navigation and guard plus two untracked components. It contains 21 page files, six same-origin API route files and 209 Vitest cases across 17 files; the current run has 208 passing and one appnav failure against the dirty pegawai settings route. The backend is AgentsProxy: the local committed baseline is 6ad765b / origin/main ea35267, and live is 7114283. Centrum has 18 project tables and 92 Go test functions. The backend safety layer includes staff MFA, human approval for mutating agent tools, token metering, least-privilege roles and one-use report tickets; live 7114283 includes the #166 hardening, while #178 and the frontend MFA deployment are the remaining gaps.",
      "Centrum is also the first project tenant in the DFD operating model. The DFD agency plane owns the public site, orders, milestones, client portal and admin; Centrum owns its own schema and route prefix. The same Go/Postgres/Redis runtime serves both, which is the efficiency that makes the DFD delivery model work. Stark's dfd_bridge is the machine edge for the agency, not the Centrum tenant; Centrum's own assistant uses Google ADK with 19 project tools plus the shared tenant_info tool."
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
      "The live backend is 7114283; the local baseline is 6ad765b / origin/main ea35267. The backend safety layer is committed and #166 is live; #178 and the frontend MFA deployment are not verified.",
      "Pegawai can create payments, but backend payment list/get/patch/delete are owner-only; the owner-only read/precheck breaks intended staff payment/report flows.",
      "Frontend kantin aggregates/exports include voided sales in several views even though backend money aggregates exclude them; court-only 'net' excludes COGS and payroll.",
      "Normal frontend writes do not send Idempotency-Key even though the backend supports optional keys for bookings, payments, kantin sales and member top-ups.",
      "WhatsApp booking is a real deep link, but booking notifications are only queued/logged; no customer WhatsApp message is actually transmitted.",
      "There is no WebSocket data path. Availability polls every five seconds, pauses when hidden, and is bounded by a 10-second origin cache and 30-second public edge cache.",
      "Agent availability omits court blocks, stock tools use sports_inventory instead of the POS's sports_kantin_product, and public-chat relay does not forward the backend's anonymous cookie."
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
      { label: "Client", value: "01", note: "first DFD engagement" },
      { label: "Commits", value: "97 + 417", note: "frontend + shared backend" },
      { label: "Tests", value: "209 + 92", note: "208 pass · 1 appnav failure" },
      { label: "Project tables", value: "18", note: "project_centrum + FORCE RLS" },
      { label: "Live", value: "PWA", note: "public site + staff operations" }
    ],
    architecture: {
      summary:
        "Centrum is a Next.js 16 frontend and a project-scoped Go/chi backend in AgentsProxy. The browser talks to Next.js; server components, actions and six same-origin shims forward an httpOnly session token to /v1/p/centrum, /v1/auth, /v1/agent and /v1/reports. PostgreSQL holds project_centrum plus staff/ADK sessions, clients and usage; Redis holds agent history, quota, rate limits, caches and report tickets. An OpenAI-compatible provider runs the ADK assistant with 19 Centrum tools. Supabase Edge/pg_cron drives push reminders and deferred reports. The MFA frontend is committed at 4843d1c, but its live deployment is unverified; approval/metering UX is still absent, and the whole safety layer is not a clean cross-repo release.",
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
          role: "Adds staff TOTP, single-use tool approvals, token reservations, split runtime roles and one-use report tickets. It builds and passes Centrum tests. MFA UI is committed at 4843d1c, but its deployment is unverified; approvals/metering remain unintegrated and the release is not a clean cross-repo gate."
        }
      ],
      flow: [
        "A visitor loads the Next.js landing page or a staff member opens /app. The optimistic proxy checks cookie presence only; the protected layout validates the session through /v1/auth/me.",
        "Login posts tenant_id/email/password to AgentsProxy. Next.js stores the returned bearer token in an httpOnly __Host-proxy_session cookie in production; browser JavaScript never reads it.",
        "A page or server action calls proxyFetch. Next.js attaches the session token from the cookie, or an optional client-token cookie, and calls the Go origin with no-store semantics.",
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
        "MFA is committed at frontend 4843d1c, but its live deployment is unverified; approval/metering UI is still missing and the current 209-test run has one appnav failure."
      ],
      recovery: [
        "Backend timeout/5xx is shown as an honest data-unavailable state, not an empty list or forced logout; only definitive auth failures redirect to login.",
        "Booking conflicts return 409; tenant transactions retry PostgreSQL deadlocks up to three times with bounded backoff.",
        "Payment deletion is a tombstone and triggers recalculate status; kantin void is guarded and restores tracked stock through explicit movements.",
        "Deferred report jobs are claimed, retried up to three attempts, reaped when stale and stored privately; live 7114283 uses a 30-minute reusable ticket while local 6ad765b changes it to a 10-minute one-use ticket.",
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
        date: "22 Aug 2026",
        phase: "Phase 00 · First client",
        title: "Next.js scaffold, schema and role auth",
        summary:
          "The engagement starts as a Next.js 16 app with Supabase schema/RLS and owner/staff roles. This is the historical baseline, later replaced by AgentsProxy.",
        actions: ["0a9e432 Next.js scaffold and role auth", "Original venue schema and RLS"],
        decision: "Start with a focused venue product, not a generic booking framework.",
        evidence: [{ label: "Initial frontend commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/0a9e432" }],
        status: "done"
      },
      {
        date: "22 Aug 2026",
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
        date: "22 Aug 2026",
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
        date: "22 Aug 2026",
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
        date: "22–23 Aug 2026",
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
        date: "24–25 Aug 2026",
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
        date: "22 Sep 2026",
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
        date: "29 Sep 2026",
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
        date: "29–30 Sep 2026",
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
        date: "1–4 Oct 2026",
        phase: "Phase 09 · Money, lifecycle and ADK",
        title: "Correctness fixes plus a new agent runtime",
        summary:
          "Pricing/lifecycle fixes remove zero-price fallback and align quote/charge; the old agent loop is replaced by ADK with Postgres-backed sessions and durable report storage.",
        actions: ["b6266b1 pricing/extension fixes", "dba7752 atomic booking status", "014ecbd ADK loop", "7426926 durable reports"],
        decision: "Own the agent runtime contract while fixing money paths with named failure modes.",
        evidence: [{ label: "Pricing fix", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/b6266b1" }, { label: "ADK loop", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/014ecbd" }],
        status: "done"
      },
      {
        date: "14–19 Oct 2026",
        phase: "Phase 10 · Push, backups and async reports",
        title: "Reminders and recovery become real infrastructure",
        summary:
          "Push registry/driver and Edge reminders land, followed by scheduled logical backups/restore smoke and deferred Excel report jobs. Encryption and offsite controls are added later.",
        actions: ["2c23959 push registry", "dd937da Edge reminder driver", "46ce8ff backup/restore", "24ce784 deferred reports"],
        decision: "A queued job or backup is not complete until its driver/restore path is proven.",
        evidence: [{ label: "Push registry", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/2c23959" }, { label: "Backup/restore", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/46ce8ff" }],
        status: "done"
      },
      {
        date: "31 Oct 2026",
        phase: "Phase 11 · Frontend security",
        title: "Nonce CSP, host-only cookie and lighter exports",
        summary:
          "The frontend adds per-request nonce CSP, __Host- session cookie, optional distributed rate limiting and a smaller server-only XLSX writer.",
        actions: ["cc3e594 nonce CSP + host cookie", "2cc5b09 distributed limiter", "09c8a37 write-excel-file"],
        decision: "Harden the browser/server boundary without pushing secrets into the client.",
        evidence: [{ label: "CSP and cookie", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/cc3e594" }, { label: "XLSX writer", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/09c8a37" }],
        status: "done"
      },
      {
        date: "20–23 Nov 2026",
        phase: "Phase 12 · Project isolation",
        title: "One project, one schema, /v1/p/centrum",
        summary:
          "AgentsProxy introduces project folders/schemas/generated imports, moves Centrum tables to project_centrum and makes /v1/p the only project surface; the frontend cuts over in PR #18.",
        actions: ["baffa20 project folders/schemas", "86796bf project_centrum", "8bf75c0 /v1/p only", "e3440b7 frontend route cutover"],
        decision: "Remove legacy vertical aliases and make the tenant boundary explicit end to end.",
        evidence: [{ label: "Project schema", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/86796bf" }, { label: "Route cutover", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/8bf75c0" }, { label: "Frontend PR #18", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/e3440b7" }],
        status: "done"
      },
      {
        date: "23–28 Nov 2026",
        phase: "Phase 13 · Hardening and performance",
        title: "Tenant/auth/RLS closure and measured round trips",
        summary:
          "A broad hardening sequence closes route, auth, RLS, backup, config and deploy-order gaps, then reduces tenant/auth/usage round trips and attributes cold/network latency separately.",
        actions: ["fa6f4f3 route/auth/RLS/backup", "5078223 tenant/feature boundaries", "594b18b round-trip pass", "65f7c61 agent stampede guards"],
        decision: "Turn audit findings into structural guards and executable release checks, then measure the hot loop.",
        evidence: [{ label: "Hardening pass", href: "https://github.com/davinakmalyasha/AgentsProxy/commit/fa6f4f3" }, { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" }],
        status: "done"
      },
      {
        date: "29 Nov 2026",
        phase: "Phase 14 · Safety and MFA",
        title: "MFA committed; release gate still open",
        summary:
          "Frontend 4843d1c commits staff MFA and secure enrollment; the backend safety layer includes TOTP, approvals, metering, least privilege and one-use report tickets. The current 209-test run is 208 pass / 1 appnav failure, and the working tree still has 10 unrelated changes. Live 7114283 includes #166; #178 and the frontend MFA deployment are not verified.",
        actions: ["4843d1c staff MFA + enrollment", "6ad765b restore-grants + safety baseline", "209 tests: 208 pass / 1 appnav failure", "Live #166; #178 + MFA frontend deploy pending"],
        decision: "Keep the live/local and test-gate boundaries explicit; do not call the MFA release fully shipped.",
        evidence: [{ label: "Frontend MFA commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/4843d1c" }, { label: "Backend repository", href: "https://github.com/davinakmalyasha/AgentsProxy" }],
        status: "current"
      },
      {
        date: "30 Nov 2026",
        phase: "Client zero · DFD",
        title: "First client delivery, DFD card pending",
        summary:
          "Centrum is live and remains the first project tenant on AgentsProxy. The DFD public project card is the next publish step; the live catalogue still shows zero projects.",
        actions: ["Centrum live PWA", "project_centrum + 18 tables", "DFD project card pending"],
        decision: "Keep the client delivery real and label the public proof gap instead of seeding a fake case study.",
        evidence: [{ label: "Centrum live", href: "https://centrum-badminton.vercel.app" }, { label: "Centrum repository", href: "https://github.com/davinakmalyasha/CentrumBadminton" }],
        status: "current"
      }
    ],
    outcomes: [
      {
        title: "A live public booking site",
        detail: "The bilingual landing shows date-aware pricing and availability and sends visitors to a real WhatsApp deep link. It is deployed on Vercel."
      },
      {
        title: "A working staff operations PWA",
        detail: "The protected staff app covers dashboard, schedule, bookings, customers, payments, blocks, expenses, series, kantin, reports, push and the assistant."
      },
      {
        title: "Transactional money and stock",
        detail: "The GiST exclusion constraint rejects double bookings; server pricing, payment tombstones and one-transaction kantin sales keep money and stock explainable."
      },
      {
        title: "A role-aware AI assistant",
        detail: "Google ADK derives tenant/role on the server, loads 3 public / 12 pegawai / 20 owner tools and bounds turns, model calls and daily usage."
      },
      {
        title: "The first DFD client proof",
        detail: "Centrum runs as project_centrum on the shared AgentsProxy runtime, proving the DFD delivery model can carry a real client system rather than a demo."
      },
      {
        title: "An honest release boundary",
        detail: "Backend safety is committed and #166 is live; the frontend MFA deployment is not verified, #178 is local, payments have an owner-only read mismatch, WhatsApp notifications are queued and there is no WebSocket path."
      }
    ],
    optimizationTitle: "First client, measured honestly",
    optimizationDescription:
      "The engagement inventory, the DFD tenant boundary and the release gaps that remain after the live launch.",
    optimizationTables: [
      {
        title: "Engagement inventory",
        description: "Committed frontend and current shared backend, with the live/local split named.",
        columns: ["Surface", "Measured", "Method"],
        rows: [
          { label: "Frontend", values: ["98 commits · 4843d1c", "21 page files · 6 API shims"] },
          { label: "Frontend tests", values: ["209 Vitest", "208 pass · 1 appnav failure"], emphasis: true },
          { label: "Backend", values: ["417 commits · 6ad765b", "origin/main ea35267 · live 7114283"] },
          { label: "Centrum domain", values: ["18 tables · 71 endpoints", "project_centrum + FORCE RLS"], emphasis: true },
          { label: "Backend tests", values: ["92 Centrum Go", "local baseline passes"], emphasis: true },
          { label: "Live", values: ["Vercel PWA", "public site + staff operations"] }
        ],
        footnote: "Frontend main 4843d1c has staff MFA committed; the working tree has 10 unrelated changes and one failing appnav test. Live 7114283 includes #166; #178 is local. These are release boundaries, not hidden facts.",
        emphasisLast: false
      },
      {
        title: "First client delivery model",
        description: "How Centrum fits the DFD operating model without pretending the agency plane and the tenant are the same.",
        columns: ["Layer", "What it owns", "Boundary"],
        rows: [
          { label: "DFD agency plane", values: ["public site · orders · milestones · portal · admin", "single agency · public tables · no project RLS"] },
          { label: "Centrum tenant", values: ["bookings · payments · kantin · reports · ADK", "project_centrum · tenant_id · FORCE RLS"] },
          { label: "Shared runtime", values: ["one Go binary · Postgres · Redis", "route + schema pinning per request"], emphasis: true },
          { label: "Stark bridge", values: ["agency leads/orders/projects/articles", "non-money · scoped · client-create approval"] },
          { label: "Human boundary", values: ["scope · design · client trust · money decisions", "the platform does not replace the engineer"] }
        ],
        footnote: "Centrum is the first real client/project tenant; the DFD public project card is still pending. Stark operates the agency surface, not the Centrum tenant.",
        emphasisLast: false
      },
      {
        title: "Honest release boundaries",
        description: "What a reader should not assume from the live PWA.",
        columns: ["Area", "Limitation", "Impact"],
        rows: [
          { label: "MFA/approvals", values: ["frontend committed 4843d1c; live deploy unverified", "not a clean release gate"], emphasis: true },
          { label: "AppNav test", values: ["1 failing against dirty settings route", "suite is not green"], emphasis: true },
          { label: "Payments", values: ["pegawai create allowed; owner-only reads", "staff payment/report flow breaks"], emphasis: true },
          { label: "Notifications", values: ["WhatsApp queued/logged", "no customer message delivered"] },
          { label: "Realtime", values: ["5s polling · no WebSocket", "freshness is bounded"] },
          { label: "Idempotency", values: ["backend optional; frontend does not send", "UI retries are not fully protected"] },
          { label: "Kantin reports", values: ["voided sales included in some aggregates", "exports can disagree with backend money"] },
          { label: "Agent tools", values: ["availability omits blocks; stock tool mismatch", "assistant can give incomplete answers"] }
        ],
        footnote: "The live PWA is real. The local safety layer is real code, but it is not shipped, and the remaining contract gaps are named.",
        emphasisLast: false
      }
    ],
    learnings: [
      "A project tenant is a contract: route, schema, RLS, session and feature gates must agree. A green build is not enough.",
      "Money and stock invariants belong in the database. Server pricing, exclusion constraints and atomic transactions survive retries better than UI checks.",
      "A first client is a release boundary, not a testimonial. The live/local split and the unshipped MFA layer have to be named.",
      "The DFD model works because the repeatable platform absorbs overhead; the human still owns scope, design and client trust.",
      "Polling with bounded caches is honest. A WebSocket claim would not make the venue realtime.",
      "An AI assistant is only safe when tenant, role and budget are enforced outside the prompt."
    ],
    nextSteps: [
      "Fix the appnav test, commit the remaining working-tree changes, and deploy the committed MFA frontend with a green suite.",
      "Fix the pegawai payment read/precheck mismatch so staff can complete the intended payment/report flow.",
      "Send Idempotency-Key from normal frontend writes and test retries end to end.",
      "Add outbound WhatsApp delivery or remove the queued-notification claim from the product promise.",
      "Reconcile kantin void aggregates/exports with backend money aggregates.",
      "Publish the Centrum project card on DFD as the first public case study; the live DFD catalogue is still empty."
    ],
    evidence: [
      { label: "Centrum repository", href: "https://github.com/davinakmalyasha/CentrumBadminton" },
      { label: "Frontend MFA commit", href: "https://github.com/davinakmalyasha/CentrumBadminton/commit/4843d1c" },
      { label: "Centrum live", href: "https://centrum-badminton.vercel.app" },
      { label: "AgentsProxy repository", href: "https://github.com/davinakmalyasha/AgentsProxy" },
      { label: "AgentsProxy architecture", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/ARCHITECTURE.md" },
      { label: "DFD Agency case study", href: "https://github.com/davinakmalyasha/Portofolio/blob/main/client/data/projects.ts" },
      { label: "Stark repository", href: "https://github.com/davinakmalyasha/Stark_PersonalAgents" },
      { label: "Performance baseline", href: "https://github.com/davinakmalyasha/AgentsProxy/blob/main/docs/PERF-BASELINE-2026-11.md" },
      { label: "Live API health", href: "https://agents-proxy-nine.vercel.app/healthz" }
    ]
  }
];
