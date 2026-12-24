# Plan: Built-In Antigravity Tool Expansion Across Agent Team

## Goal
Equip each agent team persona with the appropriate built-in Antigravity tools (`manage_task`, `search_web`, `update_focus`, `run_workflow`, `schedule`) while preserving strict separation of concerns, retail package isolation, and the < 60-line agent prompt ceiling.

## Tool Mapping
- **`agents/team-planner.md`**: Add `manage_task`, `search_web`, `run_workflow`, `schedule` (retaining existing `invoke_subagent`, `send_message`, `manage_subagents`, `read_file`, `run_command`, `ask_question`, `update_steps`, `update_focus`). Mention `schedule` / `manage_task` under `ZERO BUSY-POLLING` and `run_workflow` for large multi-module fan-outs.
- **`agents/team-coder.md`**: Add `manage_task`, `search_web`, `update_focus`.
- **`agents/team-modeler.md`**: Add `manage_task`, `search_web`, `update_focus`.
- **`agents/team-qa.md`**: Add `manage_task`, `update_focus`.
- **`agents/team-test.md`**: Add `update_focus`.
- **`agents/team-auditor.md`**: Add `update_focus`.

## Governance & Documentation Updates
- **`rules/agent-governance-standards.md`**: Synchronize the `Tool Permission Matrix` with every agent's updated `tools:` frontmatter.
- **`CHANGELOG.md`**: Expand `[Unreleased]` in positive, end-user-friendly language without technical tool identifiers.

## Verification Strategy
- Verify every `agents/*.md` file remains strictly under 60 lines.
- Run `npm test` and `node scripts/audit-gate.js` on all modified files.
- Sync updated files to `C:\Users\domus\.gemini\config\plugins\domush--agent-team`.
- Write review and implementation summary artifacts in `.artifacts/`.
