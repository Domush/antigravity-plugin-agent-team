# Subagent Watchdog Timer Plan

## Goal
Update `@team-planner` and its governing standards so the planner never yields to an indefinite wait after dispatching subagents or background tasks. Instead, the planner estimates each task's completion time, sets a one-shot `schedule` watchdog timer with `TimerCondition` cancellation, re-arms timers for remaining parallel subagents, and escalates stalled, looping, or off-task subagents instead of waiting forever.

## Scope & Files to Modify
1. `agents/team-planner.md` — Replace vague timer wording in Core Orchestration Invariant #6 (`ZERO BUSY-POLLING`) with concrete **Bounded Wait & Watchdog Timer** instructions (estimate duration, per-subagent `schedule` with `TimerCondition`, re-arm remaining parallel waits, check-in/kill/replace timeout escalation), keeping total file length under 60 lines.
2. `rules/planning-standards.md` — Add P0 invariant `BOUNDED WAIT & WATCHDOG TIMERS` mirroring `team-planner.md` with task-complexity duration calibration baselines, parallel re-arming rule, and timeout escalation protocol.
3. `rules/AGENTS.md` — Align P0 law #8 (`ZERO BUSY-POLLING`) so reactive completion notifications are explicitly paired with bounded one-shot `schedule` watchdog timers rather than indefinite waits.
4. `skills/agent-team/SKILL.md` — Add a concise orchestration note in the 5-Stage Delivery Pipeline section documenting bounded watchdog timers for dispatched subagents.
5. `README.md` — Add a brief, end-user-friendly mention of watchdog timers under Key Architectural Principles.
6. `CHANGELOG.md` — Add an `## [Unreleased]` entry describing bounded watchdog timers in end-user-friendly, sales-appropriate language (no version bump or release tag).

## Edge Cases Considered
- **Parallel subagents:** Prefer one `schedule` timer per subagent keyed to its `conversationId`. If a shared `TimerCondition: "any"` timer is used, any early completion cancels the shared timer—so the planner must re-arm a timer covering the remaining active subagents before yielding again.
- **Legitimately long tasks:** Duration baselines are guidance scaled to task scope (builds, large test suites, headless 3D renders), not rigid hard caps that kill healthy work prematurely.
- **Timeout escalation without wasted loops:** On timer expiry, check live state via `manage_subagents` (`list`) / `manage_task`, request a concise status update via `send_message` with a shorter follow-up timer, and kill/replace (or surface to user) if the subagent is stuck, looping, off-task, or unresponsive.
- **Prompt length ceiling:** Keep `agents/team-planner.md` strictly under 60 lines per `rules/agent-governance-standards.md`.
- **Non-runtime documentation scope:** No unit test execution required per `rules/planning-standards.md`; validate with `scripts/audit-gate.js`, line-count check, and post-edit re-read.

## Verification Strategy
1. Re-read every modified file (post-edit verification per `rules/AGENTS.md` #7).
2. Confirm `agents/team-planner.md` is under 60 lines.
3. Run `node scripts/audit-gate.js -f "<modified files>"` and confirm exit code 0 / pass.
4. Record findings in `.artifacts/2026-12-26_subagent-watchdog-timers-review.md` and final summary in `.artifacts/2026-12-26_subagent-watchdog-timers-summary.md`.
