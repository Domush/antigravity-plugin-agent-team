# Review: Task-Scoped Subagent Lifecycle & Context-Bloat Prevention

## Scope Reviewed
- `agents/team-planner.md`
- `rules/agent-governance-standards.md`
- `rules/planning-standards.md`
- `skills/agent-team/SKILL.md`
- `README.md`
- `CHANGELOG.md`

## Findings
1. **Prompt Conciseness (`agents/team-planner.md`):** 38 lines total (well under the 60-line limit in `rules/agent-governance-standards.md` line 24).
2. **Lifecycle Alignment Across Specifications (`agents/team-planner.md#L23-L28`, `rules/agent-governance-standards.md#L16-L20`, `rules/planning-standards.md#L23-L28`, `skills/agent-team/SKILL.md#L25-L47`):**
   - All four operational documents consistently require fresh `invoke_subagent` calls per distinct task, subsystem, or diagnostic check.
   - `send_message` reuse is strictly scoped to immediate `@team-auditor`/`@team-qa` `VERDICT: REJECT` remediation on the same deliverable (up to 2 attempts).
   - Context compaction, multi-turn bloat, or a 3rd consecutive failure requires retiring the subagent via `manage_subagents` (`kill`) and spawning a fresh replacement.
   - Completed subagents are retired on task acceptance after integrating any isolated (`share`/`branch`) workspace edits.
3. **Documentation Compliance (`README.md#L19`, `CHANGELOG.md#L5-L8`):**
   - End-user friendly, positive framing, no overly specific method/tool identifiers, no historical defect references.
4. **Static Verification:**
   - `npm test` exited `0` (`GATE VERDICT: PASS (0 violations detected)`).
   - `node scripts/audit-gate.js -f "agents/team-planner.md,rules/agent-governance-standards.md,rules/planning-standards.md,skills/agent-team/SKILL.md,README.md,CHANGELOG.md"` exited `0` (`GATE VERDICT: PASS (0 violations detected)`).

## Recommended Next Steps
- Bump the plugin version (`package.json`, `plugin.json`, and `CHANGELOG.md`) if preparing a new npm/GitHub release, or reinstall the updated plugin locally so live Antigravity sessions pick up the updated `@team-planner` rules.
