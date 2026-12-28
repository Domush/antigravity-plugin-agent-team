# Plan: Explicit Named Model & Thinking-Level Subagent Routing

**Date:** 2026-12-27
**Goal:** Adjust the planner guidelines, governance standards, skill documentation, and user-facing docs to prohibit vague `flash`, `flash_lite` / `flash-lite`, and `pro` model tier aliases (in addition to `inherit`) and require explicit named models paired with explicit thinking levels (`(Low)`, `(Medium)`, `(High)`, or `(XHigh)`) on every `invoke_subagent` call.

## Scope
**Quick** (targeted Markdown documentation and rule/manifest guideline updates; zero runtime code changes).

## Files to Modify
- `agents/team-planner.md` — Update invariant 5 to prohibit `inherit`, `flash`, `flash_lite` / `flash-lite`, and `pro`, and require an explicit named model plus thinking level (`(Low)`, `(Medium)`, `(High)`, `(XHigh)`) on every `invoke_subagent` call.
- `rules/planning-standards.md` — Update invariant 5, the complexity matrix (including the `Exceptional` row), and the plan-availability fallback rule to prohibit vague tier aliases and require explicit named models with explicit thinking levels.
- `rules/agent-governance-standards.md` — Update invariant 2 (`Explicit Named Subagent Models & Thinking Levels`) to prohibit vague tier aliases and require explicit named models and thinking levels.
- `skills/agent-team/SKILL.md` — Update the model selection callout and Stage 1 dispatch wording to match.
- `README.md` — Targeted update to principle 2 ("Complexity-Matched Model Routing") reflecting explicit named models and reasoning levels.
- `CHANGELOG.md` — Add an `[Unreleased]` improvement entry written in positive, end-user-friendly prose.

## Edge Cases & Guardrails
- **User Override:** Explicit user requests for a specific model family, tier, or inheritance continue to take precedence.
- **Plan Availability & Future Models:** Keep `"or the most recent equivalent named model"` wording so guidelines remain valid as model names evolve, while still requiring an explicit thinking level and never falling back to vague `flash`/`flash_lite`/`pro` aliases or silent `inherit`.
- **Carbon Restriction:** Preserve the existing rule restricting `Gemini Carbon` (or a more recent equivalent) to explicit user opt-in.
- **Zero Legacy Code / Package Isolation:** Update all affected guideline files uniformly with zero project-specific or machine-specific references.

## Verification Strategy
1. Re-read modified sections across all edited files to confirm clean edits without duplication or omissions.
2. Search the repository (excluding `.git`, `node_modules`, `dist`, `.artifacts`) for `flash`, `flash_lite`, `flash-lite`, and `\bpro\b` to confirm every remaining occurrence is an explicit prohibition.
3. Run `npm test` and `node scripts/audit-gate.js -f "<modified files>"` and confirm exit code 0 with zero violations.
4. Record findings and final changes in `.artifacts/2026-12-27_explicit-model-thinking-routing-review.md` and `.artifacts/2026-12-27_explicit-model-thinking-routing-summary.md`.
