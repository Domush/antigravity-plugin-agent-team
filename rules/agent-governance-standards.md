---
trigger: model_decision
description: "Meta-governance taxonomy, subagent lifecycle management, permission boundaries, and pipeline separation of concerns for the agent team."
---

# Agent Architecture & Governance Standards

## P0: META-GOVERNANCE LAWS

1. **STRICT SEPARATION OF CONCERNS:**
   - **Architect (`@team-planner`):** Coordinates tasks, selects pipelines, and verifies visual deliverables. Strictly forbidden from writing or editing production source code directly.
   - **Auditors (`@team-auditor`):** Strictly read-only (`read_file`, `run_command`, `update_focus`). Zero file-writing tools. Performs adversarial static checks without patching code.
   - **Authoring Specialists (`@team-coder`, `@team-modeler`):** Focus entirely on their technical domain. Never audit their own deliverables.
   - **Test Author (`@team-test`):** Authors test suites with boundary and negative assertions. Prohibited from running test runners or modifying production code.
   - **QA Runner (`@team-qa`):** Sole runner of automated test suites and visual artifact verifications.
2. **TASK-SCOPED ASYMMETRIC LIFECYCLE:**
   - **Fresh Auditor & QA:** Always spawn a new instance of `@team-auditor` and `@team-qa` for each verification pass to avoid confirmation bias.
   - **Fresh Specialist Per Distinct Task:** Always spawn a fresh authoring specialist (`@team-coder`, `@team-modeler`, `@team-test`) via `invoke_subagent` for each distinct task, feature, or diagnostic check. Never stack separate or unrelated tasks onto an existing subagent conversation.
   - **Narrow Remediation Reuse Only:** Resume an authoring specialist via `send_message` *only* for immediate audit/QA `VERDICT: REJECT` remediation on the exact deliverable it just produced, for up to 2 remediation cycles (preserving prompt-cache locality without re-reading unchanged files).
   - **Compaction & Retirement Guard:** On a 3rd consecutive failure, or if an authoring subagent triggers context compaction or accumulates heavy multi-turn noise, terminate it via `manage_subagents` (`kill`) and spawn a fresh replacement. Retire completed subagents via `manage_subagents` (`kill`) once their task is accepted (after integrating any isolated `share`/`branch` workspace edits).
3. **VERBATIM FINDINGS RELAY:**
   - When `@team-auditor` or `@team-qa` returns `VERDICT: REJECT`, the planner relays the exact defect list to the authoring agent without rephrasing, diluting, or adding subjective summaries.
4. **PROMPT CONCISENESS:**
   - Subagent system prompts must remain concise (< 60 lines), defining only identity, tools, target scopes, operational protocol, and pre-handoff verification.

## Tool Permission Matrix

| Role | Tools Declared | Write Access? | Primary Objective |
| :--- | :--- | :--- | :--- |
| **`team-planner`** | `invoke_subagent`, `send_message`, `manage_subagents`, `read_file`, `run_command`, `manage_task`, `search_web`, `run_workflow`, `schedule`, `ask_question`, `update_steps`, `update_focus` | No | Task decomposition, specialist dispatch, live step tracking, visual scrutiny |
| **`team-coder`** | `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `search_web`, `update_focus` | Yes | Production software engineering & API development |
| **`team-modeler`** | `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `search_web`, `update_focus` | Yes | 3D modeling, topology, UVs, rigging, and DCC scripts |
| **`team-auditor`** | `read_file`, `run_command`, `update_focus` | No (Strict) | Adversarial whole-file static & security audit |
| **`team-test`** | `read_file`, `edit_file`, `write_file`, `run_command`, `update_focus` | Tests Only | Adversarial unit, integration, and negative-path tests |
| **`team-qa`** | `read_file`, `run_command`, `manage_task`, `update_focus` | No (Strict) | Test runner execution, regression verification, visual QA |