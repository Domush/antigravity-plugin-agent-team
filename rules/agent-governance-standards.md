---
trigger: model_decision
description: "Meta-governance taxonomy, subagent lifecycle management, permission boundaries, model routing, and pipeline separation of concerns for the agent team."
---

# Agent Architecture & Governance Standards

## P0: META-GOVERNANCE LAWS

1. **STRICT SEPARATION OF CONCERNS:**
   - **Architect (`@team-planner`):** Coordinates tasks, authors Markdown plan/review/summary artifacts directly (`.artifacts/**/*.md` and the conversation brain artifact directory), selects proportional pipelines, and verifies visual deliverables. Strictly forbidden from writing or editing production source code, tests, scripts, or configuration files—and never spawns a subagent just to write a plan artifact.
   - **Auditors (`@team-auditor`):** Strictly read-only (`read_file`, `run_command`, `update_focus`). Zero file-writing tools. Runs **once after tests and QA pass** as a single consolidated audit covering both production code and tests (or as a focused delta re-audit after minor localized remediation fixes).
   - **Authoring Specialists (`@team-coder`, `@team-modeler`):** Focus on their technical domain. `@team-coder` may run targeted smoke/unit checks on modified code before handoff to catch obvious breakage early, while never auditing its own deliverables or running full regression suites.
   - **Test Author (`@team-test`):** Authors test suites with boundary and negative assertions. Prohibited from running full test suites or modifying production code.
   - **QA Runner (`@team-qa`):** Independent full-suite test execution runner, zero-warning gatekeeper, and visual artifact verifier. Runs **before** `@team-auditor` so broken code never wastes an audit pass.
2. **TASK-SCOPED ASYMMETRIC LIFECYCLE & NON-INHERITED MODEL SELECTION:**
   - **Fresh Auditor & QA:** Always spawn a new instance of `@team-auditor` and `@team-qa` for each verification pass to avoid confirmation bias.
   - **Fresh Specialist Per Distinct Task:** Always spawn a fresh authoring specialist (`@team-coder`, `@team-modeler`, `@team-test`) via `invoke_subagent` for each distinct task, feature, or diagnostic check. Never stack separate or unrelated tasks onto an existing subagent conversation.
   - **Narrow Remediation Reuse Only:** Resume an authoring specialist via `send_message` *only* for immediate QA/audit `VERDICT: REJECT` remediation on the exact deliverable it just produced, for up to 2 remediation cycles (preserving prompt-cache locality without re-reading unchanged files).
   - **Compaction & Retirement Guard:** On a 3rd consecutive failure, or if an authoring subagent triggers context compaction or accumulates heavy multi-turn noise, terminate it via `manage_subagents` (`kill`) and spawn a fresh replacement. Retire completed subagents via `manage_subagents` (`kill`) once their task is accepted (after integrating any isolated `share`/`branch` workspace edits).
   - **Explicit Named Subagent Models & Thinking Levels:** Agent manifests omit hardcoded frontmatter `model:` lines so they stay valid across model updates. `@team-planner` MUST explicitly pass a named `Model` **with its explicit thinking level** (`(Low)`, `(Medium)`, `(High)`, or `(XHigh)`) on every `invoke_subagent` call based on task complexity using **Helium, Neon, or the most recent equivalent named models**, unless the user explicitly asks otherwise. NEVER pass `inherit` or vague tier aliases (`flash`, `flash_lite` / `flash-lite`, `pro`). **Carbon, or a more recent equivalent**, should **ONLY** be used if explicitly allowed by the user.
3. **VERBATIM FINDINGS RELAY:**
   - When `@team-qa` or `@team-auditor` returns `VERDICT: REJECT`, the planner relays the exact defect list to the authoring agent without rephrasing, diluting, or adding subjective summaries.
4. **PROMPT CONCISENESS:**
   - Subagent system prompts must remain concise (< 60 lines), defining only identity, tools, target scopes, operational protocol, and pre-handoff verification.

## Tool Permission & Default Model Matrix

| Role | Recommended Routing Model | Tools Declared | Write Access? | Primary Objective |
| :--- | :--- | :--- | :--- | :--- |
| **`team-planner`** | User-selected (no frontmatter `model:`) | `invoke_subagent`, `send_message`, `manage_subagents`, `read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`, `search_web`, `run_workflow`, `schedule`, `ask_question`, `update_steps`, `update_focus` | Artifacts Only (`.artifacts/**/*.md` & brain artifact dir) | Task decomposition, plan artifacts, explicit model routing, live step tracking, visual scrutiny |
| **`team-coder`** | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `search_web`, `update_focus` | Yes | Production software engineering & targeted smoke checks |
| **`team-modeler`** | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `search_web`, `update_focus` | Yes | 3D modeling, topology, UVs, rigging, and DCC scripts |
| **`team-auditor`** | `Gemini Helium (High)` / `Gemini Neon (High)` (or most recent equivalent) | `read_file`, `run_command`, `update_focus` | No (Strict) | Post-QA consolidated whole-file static, test & security audit |
| **`team-test`** | `Gemini Helium (Medium)` / `Gemini Neon (Medium)` (or most recent equivalent) | `read_file`, `edit_file`, `write_file`, `run_command`, `update_focus` | Tests Only | Adversarial unit, integration, and negative-path tests |
| **`team-qa`** | `Gemini Helium (Low)` / `Gemini Neon (Low)` (or most recent equivalent) | `read_file`, `run_command`, `manage_task`, `update_focus` | No (Strict) | Independent full-suite test execution, zero-warning gate, visual QA |

> **Carbon Restriction:** `Carbon` (or a more recent equivalent) should **ONLY** be used if explicitly allowed by the user.
