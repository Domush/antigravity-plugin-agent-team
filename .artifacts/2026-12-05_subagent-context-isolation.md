# Plan: Task-Scoped Subagent Lifecycle & Context-Bloat Prevention

## Goal
Prevent `@team-planner` from reusing the same authoring subagent (`@team-coder`, `@team-modeler`, `@team-test`) across multiple distinct tasks, while preserving narrow same-task remediation reuse (`send_message` for up to 2 `@team-auditor`/`@team-qa` `REJECT` loops) and fresh `@team-auditor`/`@team-qa` instances on every verification pass.

## Problem Analysis
1. `agents/team-planner.md` states only that authoring specialists should be resumed via `send_message` for up to 2 remediation attempts, without constraining reuse strictly to same-task remediation or requiring fresh `invoke_subagent` calls per distinct task.
2. `rules/agent-governance-standards.md` labels authoring specialists **"Persistent Authoring Specialists"**, reinforcing long-lived session reuse across unrelated tasks.
3. Neither `rules/planning-standards.md` nor `skills/agent-team/SKILL.md` establishes boundaries against cross-task stacking, context compaction/bloat replacement, or retiring finished specialists via `manage_subagents`.
4. `README.md` and `CHANGELOG.md` should reflect the task-scoped asymmetric lifecycle in end-user-friendly, positive language per repository guidelines.

## Implementation Steps
1. **`agents/team-planner.md`**
   - Refine `ASYMMETRIC SUBAGENT LIFECYCLE` into an explicit **TASK-SCOPED SUBAGENT LIFECYCLE** invariant (keeping the file concise and < 60 lines):
     - Spawn a fresh specialist via `invoke_subagent` for every distinct task, feature, bugfix, or diagnostic check.
     - Never stack separate or unrelated tasks onto an existing subagent conversation.
     - Resume an authoring specialist (`@team-coder`, `@team-modeler`, `@team-test`) via `send_message` **only** for immediate `@team-auditor`/`@team-qa` `VERDICT: REJECT` remediation on the exact code/tests/assets it just produced (up to 2 remediation attempts).
     - On a 3rd consecutive failure, or whenever a subagent hits context compaction or heavy multi-turn bloat, retire it via `manage_subagents` (`kill`) and spawn a fresh replacement.
     - Always spawn fresh `@team-auditor` and `@team-qa` instances on every verification pass.
     - Retire finished subagents via `manage_subagents` (`kill`) once their deliverable is accepted (after integrating any isolated workspace edits).

2. **`rules/agent-governance-standards.md`**
   - Replace **"Persistent Authoring Specialists"** with **"Task-Scoped Authoring Specialists"** (covering `@team-coder`, `@team-modeler`, and `@team-test`).
   - Add an explicit **Anti-Stacking & Compaction Guard** rule prohibiting cross-task reuse, defining narrow remediation-only `send_message` scope, requiring fresh replacement upon compaction/3rd failure, and mandating retirement of completed subagents.

3. **`rules/planning-standards.md`**
   - Add a **Task-Scoped Specialist Dispatch** invariant under `P0: PLANNING & COORDINATION INVARIANTS` aligned with `team-planner.md` and `agent-governance-standards.md` (fresh `invoke_subagent` per distinct work stream/task, narrow remediation-only reuse, retire on acceptance or compaction).

4. **`skills/agent-team/SKILL.md`**
   - Clarify in Stage 1 / Stage 2 / Stage 4 / Stage 5 that each distinct task gets a fresh specialist, `send_message` is strictly for immediate same-task remediation (up to 2 attempts, replaced on 3rd failure or context compaction), and completed specialists are retired upon Stage 5 acceptance.

5. **`README.md` & `CHANGELOG.md`**
   - Update `README.md` (Key Architectural Principles -> Asymmetric Lifecycle) to describe task-scoped subagent isolation and narrow remediation in clear, end-user-friendly, positive language.
   - Add an `## [Unreleased]` entry to `CHANGELOG.md` summarizing the task-scoped subagent lifecycle enhancement in positive, end-user-friendly terms without technical symbol names or historical defect references.

## Edge Cases & Constraints
- Keep `agents/team-planner.md` strictly under 60 lines (`PROMPT CONCISENESS` law in `rules/agent-governance-standards.md`).
- Keep all modified files under 500 lines and UTF-8 without BOM.
- Do not mention tool/method names or negative historical framing in `README.md` or `CHANGELOG.md` (`AGENTS.md` documentation rules).
- Ensure `manage_subagents` (`kill`) guidance notes integrating any isolated (`share`/`branch`) workspace edits first so work is never lost.

## Verification Strategy
- Run `npm test` (which invokes `scripts/audit-gate.js`).
- Run `node scripts/audit-gate.js -f "..."` explicitly against every created and modified file.
- Re-read all modified files line-by-line to verify formatting, line counts, consistency across all docs, and zero contradictions.
- Save review and implementation summary artifacts in `.artifacts/`.
