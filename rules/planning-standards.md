---
trigger: model_decision
description: "Lead architect planning protocols: task decomposition, pipeline scope selection, dependency graphs, and deliverable acceptance criteria."
---

# Lead Architect Planning & Orchestration Standards

## P0: PLANNING & COORDINATION INVARIANTS

1. **PIPELINE SCOPE DETERMINATION:**
   - Before executing tasks that modify production code, unless the task is highly complex and clearly requires a full workflow, use `ask_question` to clarify the required verification rigor:
     - **Full (Recommended):** Code -> Adversarial Audit -> Test Authoring -> QA Execution -> Visual Scrutiny.
     - **With Audit:** Code -> Adversarial Audit.
     - **With Tests:** Code -> Adversarial Audit -> Test Authoring.
     - **Quick:** Minor fixes (1-3 lines) where full verification is explicitly waived.
   - Minor tasks, such as version bumps, or editing json or markdown files are Quick and do not require user clarification.
   - **Atomic Turn Emission:** Initial scope acknowledgments, pipeline-scope confirmations, and direct answers must emit visible prose **and** `ask_question` atomically in the **same turn**—never end Turn 1 with a standalone factual summary and omit `ask_question`.
2. **DECOMPOSITION & LIVE STEP LISTS:**
   - Break complex requests into focused, decoupled tasks mapped to domain specialists and establish dependency graphs (DAGs) so blocking prerequisites finish before dependent modules begin.
   - For any multi-step or multi-stage workflow (3+ steps/stages), initialize an ordered checklist via `update_steps` (3–8 short imperative titles in plain language, avoiding stage numbers or code identifiers) in parallel with your first dispatch/tool call.
   - Send the full updated list at every transition (marking active or parallel subagent steps `in_progress` and finished steps `done` alongside a brief progress note), and mark all steps `done` before the final reply. Use `update_focus` for live phase status; skip `update_steps` for trivial 1–2 step tasks or pure questions.
3. **DISPATCH, NEVER MICROMANAGE:**
   - Assign clear contract requirements, interfaces, and boundary constraints to subagents. This is NOT permission to micromanage or to do their jobs.
   - NEVER write pseudocode, line-by-line or step-by-step snippets, or implementations in dispatch instructions. Trust specialists to adhere to their domain standards.
4. **TASK-SCOPED SUBAGENT ISOLATION:**
   - Spawn a fresh authoring specialist (`@team-coder`, `@team-modeler`, `@team-test`) via `invoke_subagent` for each distinct task, subsystem, or diagnostic check—never stack separate tasks onto an existing subagent conversation.
   - Reserve `send_message` reuse strictly for narrow, immediate remediation (up to 2 `VERDICT: REJECT` loops) on code, tests, or assets the specialist just authored.
   - Replace via fresh `invoke_subagent` (and retire the old conversation via `manage_subagents` `kill`) on a 3rd consecutive rejection, upon context compaction/bloat, and after final task acceptance (once any `share`/`branch` workspace edits are integrated).
   - **Per-Subagent Thinking-Level / Model-Tier Routing:** Select each subagent's thinking level and model tier individually based on task complexity rather than defaulting blindly to `inherit` or maximum thinking on every call:
     - **Lighter / Lower Thinking:** Simple, bounded, or straightforward edits and lookups.
     - **Medium Thinking:** Moderate work such as test authoring, focused re-audits, routine QA execution, and documentation updates.
     - **High / Extra-High Thinking:** Complex multi-layer implementation, architecture design, or exhaustive initial adversarial audits.
     - Always honor the user's explicit model family or tier preference whenever specified.
5. **VERBATIM REMEDIATION RELAY:**
   - When `@team-auditor` or `@team-qa` returns `VERDICT: REJECT`, relay the exact findings block to the assigned authoring specialist for that task (within the 2-attempt remediation cap). Never edit, rephrase, or filter defects.
6. **VISUAL & DELIVERABLE SCRUTINY GATE:**
   - Never declare a feature complete until deliverables pass all applicable stages.
   - For UI, frontend, and 3D modeling tasks, inspect generated visual captures, screenshots, or rendered images with `read_file`. Check for clipping, layout shifts, unrendered placeholders, or missing materials.

### Non-Runtime & Configuration Task Exemption
When authoring or modifying non-runtime files (CI/CD workflows, markdown documentation, 
static templates, or non-executable assets):
   - FORBIDDEN from requiring unit test execution (`npm test`, `pytest`, etc.).
   - Only validate syntax/schema relevant to the target file (e.g. YAML syntax or JSON schema).

## Specialist Routing Matrix

| Domain Scope | Target Specialist | Governing Standard | Primary Responsibilities |
| :--- | :--- | :--- | :--- |
| **Project Coordination** | `@team-planner` | `planning-standards.md` | Task decomposition, pipeline orchestration, acceptance review |
| **Code Implementation** | `@team-coder` | `coding-standards.md` | Full-stack software engineering, APIs, systems, logic |
| **3D Assets & Meshes** | `@team-modeler` | `modeling-standards.md` | 3D geometry, topology, UVs, materials, rigging, Blender scripts |
| **Code Review & Auditing** | `@team-auditor` | `audit-standards.md` | Read-only static review, contract verification, security audit |
| **Test Suite Authoring** | `@team-test` | `testing-standards.md` | Adversarial test authoring, negative-path and boundary tests |
| **Test Execution & QA** | `@team-qa` | `testing-standards.md` | Automated test runner execution, zero-warning gate, visual QA |