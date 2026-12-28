---
name: agent-team
description: "Orchestrates the project-agnostic autonomous agent team across planning, full-stack software development, 3D modeling, testing, QA, and post-QA adversarial auditing."
---

# Autonomous Agent Team Guide & Operational Workflows

The **Autonomous Agent Team** plugin provides a disciplined, 6-role agent architecture built to deliver software, systems, and 3D digital assets across any language or technology stack while matching reasoning effort and verification depth to task risk.

## Team Roster & Responsibilities

| Agent Handle | Role & Mandate | Recommended Routing Model | Tool Access | Governing Standard |
| :--- | :--- | :--- | :--- | :--- |
| **`@team-planner`** | **Lead Architect & Coordinator:** Task decomposition, Markdown plan/review/summary artifacts, explicit model routing, visual scrutiny gate. Never edits source code. | User-selected (no frontmatter `model:`) | Artifacts Only / Dispatch | `planning-standards.md` |
| **`@team-coder`** | **Software Engineer:** Implements complete production code contracts and runs targeted smoke/unit checks before handoff. | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | Authoring (Write/Edit) | `coding-standards.md` |
| **`@team-modeler`** | **3D Asset Specialist:** Authors 3D meshes, topology, UVs, PBR materials, LODs, collision hulls, and Blender headless scripts. | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | Authoring (Write/Edit) | `modeling-standards.md` |
| **`@team-test`** | **Adversarial Test Author:** Authors unit, integration, boundary, and negative-path test fixtures. Does not run full suites or edit production code. | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | Tests Only | `testing-standards.md` |
| **`@team-qa`** | **Test Runner & Visual QA:** Independent full-suite runner, zero-warning gatekeeper, and visual artifact verifier. Passes **before** audit runs. | `Gemini Helium (Low)` / `Gemini Neon (Low)` (or most recent equivalent) | Read-Only (Runner) | `testing-standards.md` |
| **`@team-auditor`** | **Adversarial Auditor:** Read-only consolidated code + test reviewer. Runs **once after QA passes** (or as a focused delta re-audit on localized fixes). | `Gemini Helium (High)` / `Gemini Neon (High)` (or most recent equivalent) | Read-Only (No Write) | `audit-standards.md` |

> **Explicit Model & Thinking-Level Selection:** `@team-planner` always passes an explicit named `Model` **with its explicit thinking level** (`(Low)`, `(Medium)`, `(High)`, or `(XHigh)`) on `invoke_subagent` calls based on task complexity using **Helium, Neon, or the most recent equivalent named models**, unless the user explicitly asks otherwise. Vague tier aliases (`flash`, `flash_lite` / `flash-lite`, `pro`) and `inherit` are prohibited. **Carbon, or a more recent equivalent**, should **ONLY** be used if explicitly allowed by the user.

---

## Proportional Verification Scopes

- **Quick** *(docs, JSON/config, version bumps, typos, small single-file tweaks/bugfixes)*: `@team-coder` implements and runs targeted build/lint/smoke/existing unit checks + `audit-gate.js`. No separate test/QA/audit subagents unless checks fail or the user requests them.
- **Standard** *(default for features & multi-line bugfixes)*: Full test-first-then-audit flow below, with a single consolidated post-QA audit.
- **Full / High-Risk** *(architecture/schema migrations, security/auth, multi-module refactors, 3D pipelines)*: Same test-first-then-audit flow with exhaustive negative-path testing, higher-tier auditor model, and visual scrutiny.

---

## The 5-Stage Delivery Pipeline (Test-First, Single Post-QA Audit)

For multi-step or multi-stage workflows (3+ steps/stages), `@team-planner` writes its plan artifact directly via `write_file`, initializes a live step checklist via `update_steps` (and phase summaries via `update_focus`), updates step states at each stage transition, and marks all steps `done` before the final response. Whenever waiting on dispatched subagents or background tasks, `@team-planner` sets a task-scaled one-shot `schedule` watchdog timer (with `TimerCondition` keyed to the subagent `conversationId`, re-arming remaining waits after parallel completions) instead of waiting indefinitely.

### Stage 1: Implementation
- `@team-planner` spawns a **fresh** authoring specialist (`@team-coder` for software or `@team-modeler` for 3D assets) via `invoke_subagent` with an explicit named `Model` and thinking level (never `inherit`, `flash`, `flash_lite` / `flash-lite`, or `pro`) matched to task complexity.
- The specialist implements the complete contract, runs local build/lint and targeted smoke/unit checks on modified code (when tests already exist), and runs `node scripts/audit-gate.js -f "<files>"`.

### Stage 2: Test Authoring (when new/updated tests are needed)
- `@team-planner` spawns a fresh `@team-test` via `invoke_subagent` to author comprehensive unit, boundary, and negative-path test suites (syntax/compile check only).

### Stage 3: Quality Assurance Execution (Must Pass First)
- `@team-planner` spawns a fresh `@team-qa` to run the project's native test runner (`npm test`, `pytest`, `cargo test`, `go test`, `dotnet test`) and inspect visual captures.
- Enforces the **Zero Warnings Gate**: any test failure, compiler warning, or unhandled deprecation notice triggers `VERDICT: REJECT` and routes verbatim back to the author (up to 2 attempts) **before** any expensive audit pass runs.

### Stage 4: Consolidated Adversarial Audit (Post-QA)
- Only **after** QA passes, `@team-planner` spawns a fresh `@team-auditor`.
- `@team-auditor` performs a single whole-file inspection from line 1 to EOF covering **both** production code and authored/updated test suites against `rules/coding-standards.md`, `rules/modeling-standards.md`, and/or `rules/testing-standards.md`.
- If a defect is found: emits `VERDICT: REJECT` with line citations and required fixes. `@team-planner` relays the exact defect report to the authoring specialist via `send_message` (up to 2 attempts; on a 3rd failure or context compaction, retire and replace).
- **Localized Delta Re-Checks:** After minor localized fixes, re-run only the affected checks/tests and a focused delta re-audit covering the changed files/lines instead of restarting the full pipeline.

### Stage 5: Acceptance & Visual Scrutiny
- `@team-planner` inspects deliverable artifacts:
  - For UI / frontend / 3D models: calls `read_file` on screenshots, renders, or visual captures to inspect layout, alignment, and absence of visual artifacts.
  - Verifies all acceptance criteria and retires finished task subagents via `manage_subagents` (`kill`) (after integrating any isolated workspace edits) before concluding the user task.

---

## Common Project Workflows

### 1. Standard / Full Feature Delivery
```text
User Request
     │
     ▼
@team-planner (Plan artifact + task breakdown + explicit model routing)
     │
     ├──► Stage 1: @team-coder (Implements code + targeted checks + audit-gate)
     ├──► Stage 2: @team-test (Authors negative-path & boundary tests, if needed)
     ├──► Stage 3: @team-qa (Executes test runners + zero-warning gate; passes first)
     ├──► Stage 4: @team-auditor (Single post-QA audit of code + tests)
     └──► Stage 5: @team-planner (Acceptance review & sign-off)
```

### 2. Headless 3D Asset Pipeline
1. `@team-modeler` authors geometry and automation script:
   ```bash
   blender -b -P scripts/generate_mesh.py -- --out assets/model.glb
   ```
2. Verifies geometry: manifold edges, quad topology, applied scale `(1,1,1)`, non-overlapping UVs in `[0, 1]`, and PBR textures.
3. `@team-qa` renders turnaround captures and verifies file size / asset headers.
4. `@team-auditor` reviews mesh metrics and script safety in a single post-QA pass.
5. `@team-planner` calls `read_file` on turnaround captures for visual scrutiny.
