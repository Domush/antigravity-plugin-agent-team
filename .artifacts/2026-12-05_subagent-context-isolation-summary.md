# Summary: Task-Scoped Subagent Lifecycle & Context-Bloat Prevention

## Modified & Created Files
- Modified [agents/team-planner.md](file:///c:/GitHub/antigravity-plugin-agent-team/agents/team-planner.md)
- Modified [rules/agent-governance-standards.md](file:///c:/GitHub/antigravity-plugin-agent-team/rules/agent-governance-standards.md)
- Modified [rules/planning-standards.md](file:///c:/GitHub/antigravity-plugin-agent-team/rules/planning-standards.md)
- Modified [skills/agent-team/SKILL.md](file:///c:/GitHub/antigravity-plugin-agent-team/skills/agent-team/SKILL.md)
- Modified [README.md](file:///c:/GitHub/antigravity-plugin-agent-team/README.md)
- Modified [CHANGELOG.md](file:///c:/GitHub/antigravity-plugin-agent-team/CHANGELOG.md)
- Modified [package.json](file:///c:/GitHub/antigravity-plugin-agent-team/package.json)
- Modified [plugin.json](file:///c:/GitHub/antigravity-plugin-agent-team/plugin.json)
- Created [.artifacts/2026-12-05_subagent-context-isolation.md](file:///c:/GitHub/antigravity-plugin-agent-team/.artifacts/2026-12-05_subagent-context-isolation.md)
- Created [.artifacts/2026-12-05_subagent-context-isolation-review.md](file:///c:/GitHub/antigravity-plugin-agent-team/.artifacts/2026-12-05_subagent-context-isolation-review.md)
- Created [.artifacts/2026-12-05_subagent-context-isolation-summary.md](file:///c:/GitHub/antigravity-plugin-agent-team/.artifacts/2026-12-05_subagent-context-isolation-summary.md)

## Implemented Behavior
- Replaced the open-ended "Persistent Authoring Specialists" lifecycle rule with a strict **Task-Scoped Subagent Lifecycle**:
  - `@team-planner` must spawn a fresh authoring specialist (`@team-coder`, `@team-modeler`, `@team-test`) via `invoke_subagent` for each distinct task, feature, bugfix, or diagnostic check, prohibiting cross-task stacking.
  - Resuming an authoring specialist via `send_message` is restricted solely to immediate `@team-auditor` / `@team-qa` `VERDICT: REJECT` remediation on the deliverable it just authored (maximum 2 remediation attempts).
  - On a 3rd consecutive rejection, or when a specialist hits context compaction or heavy multi-turn noise, `@team-planner` must retire it via `manage_subagents` (`kill`) and spawn a fresh replacement.
  - Finished subagents are retired via `manage_subagents` (`kill`) upon task acceptance (after integrating any `share`/`branch` workspace edits), while `@team-auditor` and `@team-qa` remain fresh on every verification pass.
- Updated `README.md`, `CHANGELOG.md` (`1.0.5`), `package.json`, and `plugin.json` for version `1.0.5` reflecting the task-scoped asymmetric lifecycle.
