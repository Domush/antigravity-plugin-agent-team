# Plan: Live Step Lists (`update_steps`) for `@team-planner`

## Goal
Enable and require `@team-planner` to use live step checklists (`update_steps`) and live focus summaries (`update_focus`) for multi-step and multi-stage workflows, matching Antigravity's built-in step-list UX.

## Root Cause
1. `agents/team-planner.md` defines a `tools:` allowlist that omits `update_steps` and `update_focus`.
2. Neither `agents/team-planner.md`, `rules/planning-standards.md`, nor `skills/agent-team/SKILL.md` instructs `@team-planner` to maintain live step lists across multi-stage pipelines.
3. `rules/agent-governance-standards.md` Tool Permission Matrix omits `update_steps` and `update_focus` from `team-planner`.

## Implementation Steps
1. **`agents/team-planner.md`**
   - Add `update_steps` and `update_focus` to the `tools:` frontmatter list.
   - Add a `LIVE STEP LISTS` invariant under `CORE ORCHESTRATION INVARIANTS` requiring `@team-planner` to initialize a 3–8 step checklist via `update_steps` (in parallel with the first dispatch/tool call) for multi-step/multi-stage workflows, update step states (`in_progress`, `done`, `skipped`, `failed`) at every transition, mark all steps `done` before the final reply, and skip step lists for trivial 1–2 step tasks or pure questions. Keep file < 60 lines.
2. **`rules/agent-governance-standards.md`**
   - Update `team-planner` row in the `Tool Permission Matrix` to include `update_steps` and `update_focus`.
3. **`rules/planning-standards.md`**
   - Add a `LIVE STEP LISTS` invariant aligned with `agents/team-planner.md` (3–12 ordered steps with short imperative titles, parallel `in_progress` for parallel subagents, full completion update before final answer).
4. **`skills/agent-team/SKILL.md`**
   - Note in `The 5-Stage Delivery Pipeline` that `@team-planner` initializes and updates a live step checklist via `update_steps` (and `update_focus`) across multi-stage workflows.
5. **`README.md` & `CHANGELOG.md`**
   - Update `README.md` (`@team-planner` / pipeline overview) and add an `## [Unreleased]` entry in `CHANGELOG.md` in end-user-friendly, positive terms without internal tool identifiers.

## Verification Strategy
- Run `npm test` and `node scripts/audit-gate.js -f "..."` on all modified files.
- Verify `agents/team-planner.md` remains under 60 lines.
- Sync updated files to the local Antigravity plugin installation (`~/.gemini/config/plugins/domush--agent-team`).
- Write review and summary artifacts in `.artifacts/`.
