# Plan: Generic Marketplace-Managed Install Detection & CLI Hygiene in `bin/cli.js`

**Date:** 2026-12-27
**Goal:** Update `bin/cli.js` to detect namespaced / marketplace-managed `agent-team` installs generically (without hardcoding any owner/publisher name), prevent accidental duplicate global installs, report managed copies in `status`, guide users in `uninstall`, remove the silent `catch` fallback on `package.json`, and properly forward arguments and exit codes in the `audit` subcommand.

## Files to Modify
- `bin/cli.js`:
  - Read `package.json` with fail-fast error reporting (no empty `catch (_) {}` fallback).
  - Add a generic `findMarketplaceInstalls(globalPluginsDir)` helper that scans sibling directories of `~/.gemini/config/plugins/` (excluding standalone `agent-team`) matching `entry.name.endsWith('--agent-team')` or containing a `plugin.json` with `name === 'agent-team'`, returning `{ dir, path, version }` entries.
  - Validate unreadable/malformed plugin manifests explicitly with a clear warning or skip only non-directories / missing `plugin.json` (never silently swallow unexpected errors).
  - **`--help` / `-h`:** Document `--force, -f` (for overriding the duplicate global install guard).
  - **`status`:** Display standalone global, marketplace-managed global install(s) (path + version), and workspace status.
  - **`install` (global only):** If marketplace-managed install(s) exist and `--force` / `-f` is not set, fail fast with exit code `1` explaining the existing path(s), recommending updating through the Plugins Manager, and noting `--force` if a standalone copy is truly intended. Never write to or delete marketplace-managed directories.
  - **`uninstall` (global only):** Continue removing only standalone `agent-team`; if standalone is absent and marketplace-managed install(s) exist, print their path(s) and direct the user to uninstall via the Plugins Manager.
  - **`audit`:** Spawn `scripts/audit-gate.js` with `child_process.spawnSync(process.execPath, [auditScript, ...args.slice(1)], { stdio: 'inherit' })` and exit with the child's exit code (`result.status ?? 1`) so CLI arguments and failures propagate cleanly.
- `README.md`: Targeted update under CLI Commands noting `--force` / marketplace install detection in `status`/`install`.
- `CHANGELOG.md`: Add an `[Unreleased]` entry written in positive, end-user-friendly prose.

## Edge Cases & Guardrails
- **Package Isolation:** Zero hardcoded owner/publisher/system names (never reference `domush` in `bin/cli.js` or docs).
- **Safe Non-Destructive Behavior:** Never edit, overwrite, or delete marketplace-managed plugin directories.
- **Cross-Platform:** Works on Windows (`USERPROFILE`) and POSIX (`HOME`). Handle missing `~/.gemini/config/plugins/` directory gracefully (`ENOENT` returns `[]`).
- **Fail-Fast & Line Ceiling:** Keep `bin/cli.js` well under 500 lines and validate `package.json` cleanly.

## Verification Strategy
1. Run `npm test` and `node scripts/audit-gate.js -f "bin/cli.js,README.md,CHANGELOG.md"`.
2. Smoke-test `bin/cli.js` commands:
   - `node bin/cli.js --help`
   - `node bin/cli.js status` (confirm it detects the live marketplace-managed install without modifying it!)
   - `node bin/cli.js install --global` (confirm it detects the existing marketplace install and fails fast with exit code 1, creating zero duplicate folder!)
   - `node bin/cli.js uninstall --global` (confirm it prints Plugins Manager guidance and touches nothing!)
   - `node bin/cli.js audit -f "bin/cli.js"` (confirm arg forwarding and exit code 0)
   - `node bin/cli.js audit -f "does-not-exist-file.js"` (confirm non-zero exit code propagation!)
3. Write a concise final review/summary artifact (`.artifacts/2026-12-27_cli-marketplace-detection-summary.md`).
