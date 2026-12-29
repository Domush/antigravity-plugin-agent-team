# Changelog

All notable changes to `antigravity-plugin-agent-team` will be documented in this file.

## [1.0.13] - 2026-12-29

### Improvements
- **Reuse & Pre-Compute Planning Gate:** Plans creating or modifying a pipeline or script must now include a *"Reused Existing Modules"* section listing reused helpers/gates (justifying any new parallel module) and schedule real automated quality gates before expensive compute, render, or deploy steps.
- **Anti-Self-Review Audit Rule:** Cross-file audits now explicitly reject deliverables graded solely by an author-written checklist instead of real automated gates and independent verification against authoritative workspace rules and profiles.
- **Mandatory 5-Point Test-Audit Rejection Criteria:** Adversarial audits and testing standards now enforce automatic `VERDICT: REJECT` triggers for hardcoded/magic fixtures masking bugs, shortcuts bypassing real modules or negative paths, duplicated script loaders/boilerplate, over-mocking across module/repo boundaries, and weak presence-only assertions.
- **Marketplace-Aware CLI Install Safety:** The CLI automatically detects marketplace-managed global installations to report them accurately in `status`, prevent accidental duplicate global installs (with `--force` available when explicitly needed), guide users to the Plugins Manager during `uninstall`, and reliably forward arguments and exit codes in the `audit` command.

## [1.0.12] - 2026-12-27

### Improvements
- **Explicit Named Model & Thinking-Level Subagent Routing:** The lead planner specifies both an explicit named model and thinking level for every delegated subagent call—prohibiting ambiguous tier aliases and implicit inheritance—for predictable, complexity-matched reasoning across every workflow stage.

## [1.0.11] - 2026-12-27

### Improvements
- **Polished Plugin Icon:** Added a crisp, high-contrast rounded-badge icon (`assets/icon.svg`) matching the Antigravity plugin gallery aesthetic for sharp readability on both light and dark themes.
- **Direct Plan & Summary Artifact Authoring:** The lead planner now creates and updates Markdown plan, review, and summary artifacts directly while continuing to keep production source code, tests, scripts, and configuration strictly delegated to specialists—speeding up planning and cutting unnecessary token spend.
- **Complexity-Matched Specialist Model Selection:** The lead planner selects an explicit model and reasoning level for each delegated task based on complexity—favoring current balanced and high-reasoning tiers (with specialized opt-in models used only when explicitly requested and forward-compatible equivalent-tier guidance)—rather than inheriting the planner's maximum reasoning setting.
- **Clean, Compatible Agent Manifests:** Streamlined agent persona definitions for universal compatibility across Antigravity environments and plugin loaders.
- **Efficient Test-First Delivery Pipeline & Proportional Scopes:** Workflows run targeted implementation checks, test authoring, and quality assurance verification before a single consolidated adversarial audit covering both code and tests together. Everyday tweaks and minor fixes run through a streamlined Quick scope, and localized follow-up fixes use focused delta checks to keep iteration fast and economical.

## [1.0.10] - 2026-12-26

### Improvements
- **Bounded Watchdog Timers for Reliable Orchestration:** The lead planner now estimates expected completion time for every delegated task and pairs waits with auto-cancelling watchdog timers rather than waiting indefinitely. When a timer expires, the planner checks progress and recovers stalled or unresponsive work promptly—including re-arming timers for remaining parallel tasks—so multi-agent workflows stay responsive from dispatch through completion.

## [1.0.9] - 2026-12-25

### Improvements
- **Cross-Platform Runtime Skip Support in Static Audit Gate:** Refined the static audit gate so runtime test skips that explicitly guard operating-system permission restrictions (such as `EPERM` or `EACCES` errors during Windows symlink tests) pass cleanly, while continuing to reject unconditional skips and focused test modifiers.

## [1.0.8] - 2026-12-25

### Improvements
- **Adaptive Subagent Thinking-Level Routing:** Added guidance for the lead planner to match each subagent's reasoning effort and model tier to task complexity—using lighter thinking for simple bounded edits, medium thinking for moderate verification and documentation tasks, and higher thinking for complex architecture, implementation, and exhaustive initial audits—while honoring explicit user preferences.

## [1.0.7] - 2026-12-25

### Improvements
- **Seamless First-Turn Interactive Prompts:** Refined lead planner and planning standard guidance so initial scope acknowledgments, pipeline-scope confirmations, and direct answers present full visible context alongside clickable prompt choices in the same turn.

## [1.0.6] - 2026-12-05

### Improvements
- **Live Pipeline Progress Checklists:** Enabled live step-list and phase-focus tracking for `@team-planner` across multi-step and multi-stage workflows so progress stays visible from initial dispatch through final acceptance.
- **Expanded Built-In Team Capabilities:** Equipped team personas with background task management, web documentation lookup, parallel workflow orchestration, non-blocking timers, and live phase focus updates while preserving strict read/write role boundaries.

## [1.0.5] - 2026-12-05

### Improvements
- **Task-Scoped Specialist Lifecycle:** Refined orchestration and governance standards so every distinct task launches a fresh authoring specialist with clean context, reserving specialist resumption strictly for immediate audit and quality remediation loops and retiring completed specialists upon acceptance.

## [1.0.4] - 2026-11-27

### Improvements
- **Automated Release Notes**: Updated the GitHub Actions release workflow to automatically extract and publish the matching `CHANGELOG.md` entry for each tagged release.
- **Agent Definition Cleanup**: Streamlined formatting and whitespace across all agent persona files.

## [1.0.3] - 2026-11-27

### Improvements
- **Release Pipeline Update**: Streamlined the automated npm publishing workflow configuration.

## [1.0.2] - 2026-11-27

### Improvements
- **Refined Agent & Planning Workflows**: Updated agent definitions and planning standards to streamline scope determination for quick tasks and clarify interactive scope selection for larger features.
- **Repository Agent Guidelines**: Added root repository agent guidelines (`AGENTS.md`).

## [1.0.1] - 2026-11-27

### Improvements & Fixes
- **Clean UTF-8 Encoding Across Plugin Files**: Standardized all agent definitions, governance rules, SVG assets, and JSON manifests to UTF-8 without BOM for universal compatibility with automated plugin scanners and cross-platform tooling.
- **Improved Planner Autonomy**: Refined orchestration rules so the lead planner can coordinate specialist subagents smoothly without unnecessary micromanagement.
- **Updated Package Metadata**: Added display name and expanded package description for clearer discoverability.

## [1.0.0] - 2026-11-22

### Initial Release: Autonomous Multi-Disciplinary Agent Team

Initial release of the project-agnostic **Autonomous Agent Team** plugin for Google Antigravity, providing a structured, 6-role agent architecture designed for full-stack software development, 3D digital asset creation, adversarial code auditing, and automated quality assurance across any codebase or technology stack.

#### Core Agent Personas (`agents/`)
- **`@team-planner` (Lead Architect & Orchestrator)**: Coordinates tasks across specialists, formulates dependency graphs (DAGs), manages subagent lifecycles, and enforces the final acceptance and visual scrutiny gate. Strictly forbidden from writing production code directly to preserve architectural context.
- **`@team-coder` (Full-Stack & Systems Engineer)**: Implements production-grade software contracts across backend systems, APIs, user interfaces, CLI utilities, and algorithms in any target language (TypeScript/JavaScript, Python, Rust, Go, C#, C++, etc.). Enforces zero stubs and fail-fast invariants.
- **`@team-modeler` (3D Asset & Rigging Specialist)**: Authors 3D meshes, 2-manifold topology, quad-dominant edge flow, non-overlapping UVs in `[0, 1]` space, PBR materials, collision hulls, descending LOD chains, and headless Blender Python automation scripts (`blender -b -P script.py`).
- **`@team-auditor` (Adversarial Code & Asset Auditor)**: Read-only static analysis and security auditor. Operates with zero write or edit tools, conducting line 1 to EOF audits to catch stubs, mock facades, memory leaks, and contract violations. Issues binary `PASS` or `REJECT` verdicts with line citations and required fixes.
- **`@team-test` (Adversarial Test Author)**: Authors comprehensive unit, integration, boundary, and negative-path test fixtures. Strictly prohibited from running test suites (delegated to `@team-qa`) and from modifying production code. Enforces the Anti-Presence Law (concrete value assertions).
- **`@team-qa` (Test Execution Runner & Visual QA Gate)**: Sole execution runner for automated test suites across all frameworks (`npm test`, `pytest`, `cargo test`, `go test`, `dotnet test`). Enforces the zero-warning compiler and linter gate and inspects rendered visual captures with `read_file`.

#### Governance & Operational Standards (`rules/`)
- **Universal Root Operational Law (`rules/AGENTS.md`)**: Defines non-negotiable P0 laws including Zero Stubs, Fix or Fail, Fail-Fast Architecture, 500-Line Source Ceiling, Zero Warnings Barrier, Whole-File Compliance, Safe Non-Destructive Modifications, and Zero Busy-Polling.
- **Agent Governance (`rules/agent-governance-standards.md`)**: Codifies role boundaries, tool permission matrices, verbatim defect relay protocols, and asymmetric subagent lifecycles (fresh auditor/QA per pass; authoring specialists resumed up to 2 remediation attempts).
- **Universal Software Engineering (`rules/coding-standards.md`)**: Standards for modularity, typed error handling, deterministic resource disposal (`try...finally`, `using`, `defer`), immutability, and pre/post-edit verification.
- **3D Modeling & Digital Assets (`rules/modeling-standards.md`)**: Standards for 2-manifold geometry, metric scale (1 unit = 1m), applied transforms, non-overlapping UVs, metallic/roughness PBR channels, convex collision geometry, and LOD hierarchies.
- **Test Engineering (`rules/testing-standards.md`)**: Testing standards prohibiting shallow presence-only checks, mandating negative-path coverage, requiring symmetrical setup/teardown, and eliminating timing flakiness.
- **Adversarial Audit (`rules/audit-standards.md`)**: Exhaustive single-pass defect classification (`[P0]` blocker vs `[P1]` maintainability), line citations, and binary pass/reject criteria.
- **Planning & Coordination (`rules/planning-standards.md`)**: Scope selection (Full, With Audit, With Tests, Quick), task decomposition, specialist routing, and deliverable scrutiny protocols.

#### Tooling & CI/CD
- **Deterministic Static Audit Gate (`scripts/audit-gate.js` & `scripts/audit-gate.ps1`)**: Cross-platform pre-completion verification tools scanning for stubs, line limits, and banned terms with zero dependencies.
- **CLI Installer (`bin/cli.js`)**: Interactive and headless zero-configuration installation utility supporting `npx antigravity-plugin-agent-team install [--global|--workspace]`, `uninstall`, and `status`.
- **Automated CI/CD Pipeline (`.github/workflows/publish.yml`)**: GitHub Actions workflow automating test execution, npm publishing with provenance, and GitHub Release generation on `v*` tag pushes.
- **Workflows Skill (`skills/agent-team/SKILL.md`)**: Complete guide covering the 5-Stage Delivery Pipeline, remediation loops, and headless 3D asset generation workflows.