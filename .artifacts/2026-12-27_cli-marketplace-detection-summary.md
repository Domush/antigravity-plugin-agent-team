# Summary: Generic Marketplace-Managed Install Detection & CLI Hygiene

**Date:** 2026-12-27
**Plan:** `.artifacts/2026-12-27_cli-marketplace-detection.md`
**Review:** `.artifacts/2026-12-27_cli-marketplace-detection-review.md`

## Files Modified
- `bin/cli.js`
- `README.md`
- `CHANGELOG.md`

## Artifacts Created
- `.artifacts/2026-12-27_cli-marketplace-detection.md`
- `.artifacts/2026-12-27_cli-marketplace-detection-review.md`
- `.artifacts/2026-12-27_cli-marketplace-detection-summary.md`

## Behavior Changed
- **Generic marketplace install detection (`findMarketplaceInstalls`):** Scans `~/.gemini/config/plugins/` for sibling directories ending in `--agent-team` or containing a `plugin.json` with `name === 'agent-team'` (excluding standalone `agent-team`), with zero hardcoded owner/publisher names.
- **`status`:** Reports standalone global status, any detected marketplace-managed global install(s) with path and version, and workspace status.
- **`install --global`:** Fails fast (exit code `1`) if a marketplace-managed install exists, guiding the user to the Plugins Manager or explicit `--force` / `-f` override; never modifies or deletes marketplace-managed directories.
- **`uninstall --global`:** Removes only standalone `agent-team`; prints Plugins Manager guidance if only marketplace-managed install(s) exist.
- **Fail-fast `package.json` validation:** Replaced the silent `catch (_) {}` fallback with explicit error output and non-zero exit when `package.json` is missing, unreadable, malformed, or lacks a valid `version`.
- **`audit` forwarding:** Spawns `scripts/audit-gate.js` with `child_process.spawnSync`, forwarding all arguments and propagating the exact child exit code.
- **Documentation:** Updated `README.md` CLI examples and added an `[Unreleased]` entry in `CHANGELOG.md`.

## Verification
- `npm test`: PASS (`5` files, `0` violations).
- `node scripts/audit-gate.js -f "bin/cli.js,README.md,CHANGELOG.md"`: PASS (`3` files, `0` violations).
- `node bin/cli.js --help`: Displays updated commands and `--force, -f`.
- `node bin/cli.js status`: Detected live marketplace-managed install (`v1.0.11`) alongside standalone status.
- `node bin/cli.js install --global`: Blocked duplicate install with exit code `1`.
- `node bin/cli.js uninstall --global`: Left marketplace-managed install untouched and printed Plugins Manager guidance (`exit 0`).
- `node bin/cli.js audit -f "bin/cli.js"`: `PASS` (`exit 0`).
- `node bin/cli.js audit -f "bin/cli.js" --max-lines 10`: `REJECT` (`exit 1`).
