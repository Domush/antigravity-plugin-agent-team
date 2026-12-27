# Plan: Rounded-Badge Plugin Icon (`assets/icon.svg`)

**Date:** 2026-12-27
**Goal:** Add a high-contrast, rounded-badge `assets/icon.svg` matching the Antigravity plugin ecosystem convention (`128×128` dark rounded surface with gradient border and crisp hexagon/node motif) and wire `plugin.json` to reference it.

## Steps
1. Author `assets/icon.svg` (`128×128`, `#1e1e2e` rounded square badge, cyan-violet-magenta border gradient, dark inner hexagon frame, symmetric 6-node network, glowing central planner hub).
2. Point `plugin.json` `"logo"` to `"assets/icon.svg"` (matching the standard convention used across Antigravity plugins).
3. Update `README.md` directory tree and add an `[Unreleased]` note in `CHANGELOG.md`.
4. Render a preview PNG in scratch space and visually inspect it via `read_file`.
5. Validate `plugin.json` JSON syntax, run `node scripts/audit-gate.js`, and write review/summary artifacts.

## Edge Cases & Guardrails
- Keep `assets/logo.svg` intact (no unprompted file deletion).
- Ensure UTF-8 without BOM and crisp legibility at small icon sizes (32px–128px) on both light and dark UI themes.
- Keep `README.md` and `CHANGELOG.md` end-user friendly, positive, and free of historical references.
