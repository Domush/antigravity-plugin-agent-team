# Plan: Non-Inherited Subagent Model Routing, Planner Artifact Writes, and Test-First Pipeline

**Date:** 2026-12-27
**Goal:** Eliminate wasted token spend in the Autonomous Agent Team by (1) stopping subagents from inheriting the planner's highest reasoning level, (2) allowing `@team-planner` to write Markdown plan/review/summary artifacts directly without spawning subagents, and (3) reordering the delivery pipeline so tests and QA run before a single consolidated audit, with Quick/Standard/Full scope tiers and localized delta remediation.

## Approved Decisions
1. **Planner Artifact Authoring:** Grant `write_file` and `edit_file` to `@team-planner`, strictly rule-scoped to Markdown plan/review/summary artifacts (`.artifacts/**/*.md` and the conversation brain artifact directory). Production source code, tests, scripts, and configuration files remain strictly forbidden.
2. **Explicit Non-Inherited Model Routing:** Pin concrete, non-`inherit` model/thinking defaults in the five specialist agent manifests (keeping `team-planner.md` at `model: inherit` so the user controls planner reasoning), and mandate passing an explicit non-`inherit` `Model` parameter on every `invoke_subagent` call using a complexity-based routing table that includes `"or equivalent"` guidance for future model updates and plan-availability fallbacks.
3. **Test-First, Single-Audit Pipeline & Scope Optimization:**
   - Reorder the 5-stage delivery pipeline to: **Authoring (`@team-coder`/`@team-modeler`) → Test Authoring (`@team-test`, when needed) → QA Execution (`@team-qa`, must pass first) → Single Consolidated Adversarial Audit (`@team-auditor`, code + tests together) → Final Scrutiny (`@team-planner`)**, removing the separate pre-QA and test-only double-audit passes.
   - Rebalance scopes so **Quick** covers trivial/docs/config/version-bump and small localized single-file tweaks without full audit/test/QA loops, **Standard** (recommended default for features/multi-line fixes) uses the single post-QA audit, and **Full** is reserved for complex/high-risk work.
   - Allow `@team-coder` to run targeted smoke/unit checks before handing off so obvious breakage is caught before spawning `@team-qa`, while keeping `@team-qa` as the independent full-suite runner and visual QA verifier.
   - Allow focused delta re-audits and targeted re-verification after localized remediation fixes instead of restarting the full pipeline.

## Files to Modify
- **Agent manifests:**
  - `agents/team-planner.md`
  - `agents/team-coder.md`
  - `agents/team-modeler.md`
  - `agents/team-auditor.md`
  - `agents/team-test.md`
  - `agents/team-qa.md`
- **Rules & skill:**
  - `rules/AGENTS.md`
  - `rules/agent-governance-standards.md`
  - `rules/planning-standards.md`
  - `skills/agent-team/SKILL.md`
- **User-facing docs:**
  - `README.md`
  - `CHANGELOG.md`
- **Artifacts:**
  - `.artifacts/2026-12-27_model-routing-artifacts-and-pipeline.md` (this plan)
  - `.artifacts/2026-12-27_model-routing-artifacts-and-pipeline-review.md`
  - `.artifacts/2026-12-27_model-routing-artifacts-and-pipeline-summary.md`

## Edge Cases & Guardrails
- **Plan Availability & Future Models:** Specialist frontmatter defaults use `Gemini Hydrogen` variants (broadly available across plans) rather than paid-only models, while the planner routing table lists Neon/Carbon/Helium/Hydrogen/tier aliases paired with `"or equivalent"` so future model updates and plan differences remain safe.
- **Package Isolation:** Keep all instructions project-agnostic and free of local machine paths or secrets.
- **Zero Legacy References:** Update every reference to the old Stage 2 audit-before-tests / Stage 3b double-audit / `model: inherit` / planner read-only-for-artifacts / sole-test-runner wording across agents, rules, `SKILL.md`, and `README.md`.
- **Line Ceiling & Formatting:** Preserve UTF-8 without BOM, keep source/agent files concise and well below the 500-line ceiling, and maintain end-user-friendly, positive, non-historical wording in `README.md` and `CHANGELOG.md`.

## Verification Strategy
1. Run `npm test` (static audit gate on repo baseline files).
2. Run `node scripts/audit-gate.js -f "<all modified files>"` and verify `GATE VERDICT: PASS (0 violations detected)`.
3. Run a targeted repository search confirming zero leftover stale references to `Stage 3b`, audit-before-QA order, `model: inherit` on specialists, or planner lacking artifact write access.
4. Inspect `git diff --stat` and review every changed file from line 1 to EOF in the review artifact.
