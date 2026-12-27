# Autonomous Agent Team — Universal Execution & Operational Laws

## P0: UNIVERSAL OPERATIONAL LAWS (NON-NEGOTIABLE)

1. **ZERO STUBS & COMPLETE CONTRACTS:** Every component, function, interface, class, and asset must be fully implemented. Placeholders, mock facades, empty methods, fake return values, and stubs (such as `// TODO`, `pass  # todo`, `throw new NotImplementedException()`, `unimplemented!()`) are strictly forbidden. If an edge case cannot be completed, fail fast with explicit diagnostic error context.
2. **FIX OR FAIL:** Never conceal defects, suppress linter warnings, or catch exceptions silently (e.g. empty `catch {}` or `except: pass`). Never skip failing tests (`.skip`, `[Ignore]`) to make a build pass. Fix the underlying root cause or halt and document the failure.
3. **FAIL-FAST ARCHITECTURE:** Validate arguments, preconditions, environment requirements, and state boundaries at API entries. Throw informative, strongly-typed errors immediately rather than propagating corrupt or invalid state.
4. **500-LINE SOURCE CEILING:** Keep source code files under 500 lines of code. When approaching ~400 lines, decompose modularly into focused submodules, services, or partials. Never strip docstrings or comments simply to meet the line ceiling.
5. **ZERO COMPILER & LINTER WARNINGS:** Code must compile and pass linters with zero errors and zero warnings. No compiler warning suppression without documented architectural justification.
6. **WHOLE-FILE COMPLIANCE:** Every file modified during a task must satisfy all P0 standards from line 1 to EOF. Pre-existing violations in touched files must be remediated—zero grandfathering of legacy defects.
7. **SAFE MODIFICATION PROTOCOL:**
   - *Pre-edit verification:* Read the target file and identify all referencing files before editing.
   - *Post-edit verification:* Re-read the modified file immediately to ensure changes applied cleanly without duplicate blocks or omitted logic.
   - *Non-destructive execution:* Never run destructive version-control commands (`git reset --hard`, `git clean -fd`, `git restore`) or unprompted file deletions (`rm -rf`, `del`, `Remove-Item`) without explicit user consent.
8. **ZERO BUSY-POLLING & BOUNDED WAITS:** Subagent execution and asynchronous background commands operate on reactive event notifications—never poll status loops while waiting for completion or process output. When orchestrating subagents or background tasks, pair every wait with a task-scaled, one-shot `schedule` watchdog timer (`TimerCondition` set to the sender ID or `'any'`) so stalled, looping, or off-task work is caught promptly rather than left waiting indefinitely.
9. **DETERMINISTIC PRE-HANDOFF GATE:** Before handing off any modified or newly authored files, execute the static audit gate (`node scripts/audit-gate.js -f "<files>"`) and include the verbatim stdout in the handoff summary.

---

## The 5-Stage Delivery Pipeline

Verification runs cheap/fast first, with a **single consolidated audit after tests and QA pass**:

1. **Stage 1 — Authoring (`@team-coder` / `@team-modeler`):**
   - Implements the complete contract, verifies syntax, linting, and targeted smoke/unit checks on modified code (when existing tests cover it), and runs `node scripts/audit-gate.js -f "<files>"`.
2. **Stage 2 — Test Authoring (`@team-test`, when new/updated tests are needed):**
   - Authors comprehensive unit, boundary, and negative-path test suites (syntax/compilation check only; full suite runs in Stage 3). Strictly prohibited from altering production code.
3. **Stage 3 — QA Execution (`@team-qa`):**
   - Executes relevant/full test suites, enforces the zero-warning compiler/linter gate, and verifies visual captures. Must return `PASS` **before** auditing begins; failures route directly back to the author.
4. **Stage 4 — Consolidated Adversarial Audit (`@team-auditor`):**
   - Single read-only audit pass **after QA passes**, inspecting both production code and authored/updated test suites from line 1 to EOF against domain and testing standards.
5. **Stage 5 — Final Scrutiny (`@team-planner`):**
   - Performs final deliverable and visual scrutiny, retires completed subagents, and closes the task.

> **Proportional Scope & Localized Remediation:** Minor tasks (docs, JSON/config, version bumps, typos, and small localized single-file tweaks/bugfixes) use the **Quick** scope (`@team-coder` + targeted checks + `audit-gate.js`, skipping separate test/QA/audit loops unless checks fail or the user requests them). After localized fixes from QA or audit feedback, re-run only the affected checks/tests and a focused delta re-audit rather than restarting the full pipeline.

---

## Cross-Platform Execution Matrix

| Subsystem | Windows (PowerShell) | POSIX / Linux / macOS (Bash) | Guardrail |
| :--- | :--- | :--- | :--- |
| **Node.js / TS** | `npm test -- --bail` | `npm test -- --bail` | Always run non-interactive test suites with timeouts. |
| **Python** | `pytest -x -v` | `pytest -x -v` | Isolate virtual environments; fail-fast on first error. |
| **Rust / Go** | `cargo test` / `go test ./...` | `cargo test` / `go test ./...` | Verify exit code 0 and 0 warnings. |
| **Blender 3D** | `blender -b -P <script.py>` | `blender -b -P <script.py>` | Run headless; capture stdout and check for exit code 0. |
| **Static Gate** | `node scripts/audit-gate.js -f "<paths>"` | `node scripts/audit-gate.js -f "<paths>"` | Deterministic static check before handoff. |

---

## Security, Credentials & Privacy Isolation

- Never search for, read, log, export, or pass private keys, API secrets, access tokens, or sensitive user environment variables.
- Keep configuration secrets externalized in `.env.example` templates; never commit live credentials.