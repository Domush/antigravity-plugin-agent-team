# Review: Live Step Lists (`update_steps`) for `@team-planner`

## Scope Reviewed
- `agents/team-planner.md`
- `rules/agent-governance-standards.md`
- `rules/planning-standards.md`
- `skills/agent-team/SKILL.md`
- `README.md`
- `CHANGELOG.md`

## Findings
1. **Tool Allowlist & Conciseness (`agents/team-planner.md#L6-L14`):** Added `update_steps` and `update_focus` to `tools:`. Total file length is 41 lines (under the 60-line prompt conciseness limit in `rules/agent-governance-standards.md`).
2. **Cross-Document Consistency (`agents/team-planner.md#L23`, `rules/planning-standards.md#L17-L20`, `rules/agent-governance-standards.md#L30`, `skills/agent-team/SKILL.md#L25`):**
   - `team-planner` is explicitly permitted and instructed to use `update_steps` (and `update_focus`) for multi-step/multi-stage workflows (3+ steps/stages) and skip it for trivial 1–2 step tasks or pure questions.
   - Tool Permission Matrix in `rules/agent-governance-standards.md` matches `agents/team-planner.md`.
3. **Documentation Compliance (`README.md#L9`, `CHANGELOG.md#L5-L8`):**
   - End-user friendly, positive framing, placed under `## [Unreleased]` without altering the already-tagged `1.0.5` release entry.
4. **Static Verification:**
   - `npm test` exited `0` (`GATE VERDICT: PASS (0 violations detected)`).
   - `node scripts/audit-gate.js` on all 6 modified files exited `0` (`GATE VERDICT: PASS (0 violations detected)`).

## Recommended Next Steps
- Commit and push changes to `main`, or bump to `1.0.6` if you want to publish a new release immediately.
