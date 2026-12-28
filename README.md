# Autonomous Agent Team Plugin

A project-agnostic, multi-disciplinary agent team plugin for Antigravity. It coordinates planning, full-stack software development, 3D modeling, adversarial auditing, testing, and quality assurance across any codebase or technology stack.

## Team Roster

| Agent | Role | Write Access | Primary Standard | Focus Area |
| :--- | :--- | :--- | :--- | :--- |
| **`@team-planner`** | Lead Architect | Artifacts Only | `planning-standards.md` | Task decomposition, plan artifacts, explicit model routing, live progress tracking, acceptance scrutiny |
| **`@team-coder`** | Software Engineer | Yes | `coding-standards.md` | Production code, backend, frontend, APIs, algorithms, targeted smoke checks |
| **`@team-modeler`** | 3D Asset Specialist | Yes | `modeling-standards.md` | Meshes, manifold topology, UVs, PBR materials, LODs, DCC scripts |
| **`@team-auditor`** | Adversarial Auditor | No (Strict) | `audit-standards.md` | Read-only post-QA consolidated code and test audit, binary pass/reject |
| **`@team-test`** | Test Engineer | Tests Only | `testing-standards.md` | Unit, integration, boundary, and negative-path test authoring |
| **`@team-qa`** | QA Runner | No (Strict) | `testing-standards.md` | Independent full-suite test execution, zero-warning gate, visual artifact QA |

### Screenshot of Token Tracker plugin showing the Agent Team in action

<img width="899" height="838" alt="image_bf7452d2c0437c91" src="https://github.com/user-attachments/assets/713238c4-5d39-402f-afce-d5fcf284efb0" />

Token Tracker plugin: https://github.com/Domush/antigravity-plugin-token-tracker

## Key Architectural Principles

1. **Strict Separation of Concerns:** The planner writes plan and tracking artifacts directly while coordinating specialists without modifying production code. The auditor reviews read-only after tests pass. Specialists implement and run quick targeted checks without self-reviewing. The test author writes tests without running full suites. The QA runner verifies independently without editing tests.
2. **Complexity-Matched Model Routing:** Every specialist is dispatched with an explicit, named model and reasoning level instead of vague tier aliases or blindly copying the planner's highest setting, delivering fast, cost-efficient execution for routine work and deeper reasoning for complex architecture and audits.
3. **Task-Scoped Asymmetric Lifecycle:** Each distinct task starts with a fresh authoring specialist to keep context clean and focused, while `@team-auditor` and `@team-qa` are spawned as fresh instances on every pass to eliminate confirmation bias. Authoring specialists are resumed only for immediate same-task QA or audit fixes (up to two remediation cycles) and retired upon completion.
4. **Bounded Watchdog Timers:** The lead planner estimates expected completion time for every dispatched task and monitors progress with auto-cancelling watchdog timers, keeping workflows responsive by checking in on or replacing stalled work rather than waiting indefinitely.
5. **P0 Operational Laws:** Zero stubs, fail-fast boundary validation, 500-line modularity ceiling, whole-file compliance, and safe non-destructive file operations.
6. **Proportional, Test-First 5-Stage Delivery Pipeline:**
   - **Quick** handles docs, configuration, version bumps, and small localized tweaks directly with targeted checks.
   - **Standard** and **Full** verify working code before auditing:
     - Stage 1: Implementation (`@team-coder` / `@team-modeler`)
     - Stage 2: Test Authoring (`@team-test`, when needed)
     - Stage 3: QA Execution (`@team-qa` — passes before audit begins)
     - Stage 4: Consolidated Adversarial Audit (`@team-auditor` — code and tests together)
     - Stage 5: Final Scrutiny (`@team-planner`)

## Directory Layout

```text
antigravity-plugin-agent-team/
├── .github/workflows/
│   └── publish.yml             # Automated npm publish & GitHub release
├── bin/
│   └── cli.js                  # CLI & npx installation script
├── plugin.json                 # Antigravity plugin manifest
├── package.json                # Project, test, and npm package configuration
├── CHANGELOG.md                # Release history and feature notes
├── assets/
│   └── icon.svg                # Rounded-badge plugin icon
├── agents/                     # Subagent persona definitions
│   ├── team-planner.md
│   ├── team-coder.md
│   ├── team-modeler.md
│   ├── team-auditor.md
│   ├── team-test.md
│   └── team-qa.md
├── rules/                      # Universal and conditional rulesets
│   ├── AGENTS.md               # Universal root operational law
│   ├── agent-governance-standards.md
│   ├── coding-standards.md
│   ├── modeling-standards.md
│   ├── testing-standards.md
│   ├── audit-standards.md
│   └── planning-standards.md
├── skills/                     # Detailed team workflows
│   └── agent-team/
│       └── SKILL.md
└── scripts/                    # Static audit gate verification
    ├── audit-gate.js
    └── audit-gate.ps1
```

## Quick Installation via npx

Install globally into Antigravity with a single command:

```bash
npx antigravity-plugin-agent-team install
```

Or install scoped to your current workspace:

```bash
npx antigravity-plugin-agent-team install --workspace
```

### CLI Commands

```bash
# Check installation status (including marketplace-managed installs)
npx antigravity-plugin-agent-team status

# Uninstall the standalone plugin
npx antigravity-plugin-agent-team uninstall

# Force a standalone global install even if a marketplace-managed copy exists
npx antigravity-plugin-agent-team install --global --force
```

## Verification Gate

Run the deterministic static audit gate against any set of files:

```bash
npm test
# Or directly:
node scripts/audit-gate.js -f "path/to/file1.ext,path/to/file2.ext"
```
