# Review: `bin/cli.js` Marketplace-Managed Install Detection

**Date:** 2026-12-27
**Target:** `bin/cli.js`

## Findings

1. **Unchecked Namespaced / Marketplace Installs (`bin/cli.js#L48-L69`, `L86-L155`)**
   - `bin/cli.js` hardcodes only the standalone directory name (`agent-team`) for global (`~/.gemini/config/plugins/agent-team`) and workspace (`<cwd>/.gemini/plugins/agent-team`) operations.
   - Marketplace-managed installs live in namespaced sibling directories (for example `<namespace>--agent-team`) under `~/.gemini/config/plugins/`.
   - As a result:
     - `install --global` silently creates a duplicate copy alongside an existing marketplace install (as just happened during `v1.0.12`).
     - `status` falsely reports `✖ Not installed` when only a marketplace-managed install is present.
     - `uninstall` reports `Plugin not found` without pointing the user to the Plugins Manager.

2. **Secondary Code-Hygiene Observations (Optional)**
   - `bin/cli.js#L12-L15`: Empty `catch (_) {}` silently swallows `package.json` read/parse errors and falls back to `'1.0.0'`.
   - `bin/cli.js#L81-L84`: The `audit` subcommand calls `require('../scripts/audit-gate.js')` and exits `0` unconditionally (does not propagate non-zero exit codes or clearly forward args).

## Recommended Next Steps
- Add package-isolated detection in `bin/cli.js` (no hardcoded publisher/username) that scans `~/.gemini/config/plugins/` for sibling directories ending in `--agent-team` (or matching `plugin.json` `name === 'agent-team'`), excluding the standalone `agent-team` directory.
- **`status`:** Display detected marketplace-managed installs with their path and `plugin.json` version.
- **`install --global`:** Detect existing marketplace-managed installs and refuse to create a duplicate by default (fail-fast with guidance to update via the Plugins Manager), allowing override only with an explicit `--force` flag. Never write to or delete a marketplace-managed directory.
- **`uninstall --global`:** Continue removing only standalone `agent-team`; if only a marketplace-managed copy exists, print guidance to uninstall via the Plugins Manager.
- Keep `README.md` help text in sync if `--force` is added.
