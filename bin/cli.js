#!/usr/bin/env node
/**
 * Autonomous Agent Team — CLI & Installation Utility
 * Supports zero-config installation into Google Antigravity via npx.
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const packagePath = path.join(__dirname, '..', 'package.json');
let pkg;
try {
  pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
} catch (err) {
  console.error(`Failed to read package metadata from ${packagePath}: ${err.message}`);
  process.exit(1);
}
if (!pkg || typeof pkg.version !== 'string' || !pkg.version.trim()) {
  console.error(`Invalid or missing "version" field in ${packagePath}`);
  process.exit(1);
}
const pkgVersion = pkg.version.trim();

const args = process.argv.slice(2);
const command = args[0] || 'install';

if (args.includes('--help') || args.includes('-h') || command === 'help') {
  console.log(`
Autonomous Agent Team CLI (v${pkgVersion})

Usage:
  npx antigravity-plugin-agent-team [command] [options]

Commands:
  install        Install the agent team plugin into Antigravity (default)
  uninstall      Remove the standalone agent team plugin
  status         Show installation status and paths (including marketplace installs)
  audit          Run the deterministic static audit gate (forwards all flags)

Options:
  --global, -g    Install globally in ~/.gemini/config/plugins/agent-team (default)
  --workspace, -w Install in current workspace (.gemini/plugins/agent-team)
  --force, -f     Install standalone global copy even if a marketplace install exists
  --help, -h      Show this help message
  --version, -v   Print plugin version
`);
  process.exit(0);
}

if (args.includes('--version') || args.includes('-v') || command === 'version') {
  console.log(`antigravity-plugin-agent-team v${pkgVersion}`);
  process.exit(0);
}

const isWorkspace = args.includes('--workspace') || args.includes('-w');
const isForce = args.includes('--force') || args.includes('-f');
const homeDir = process.env.USERPROFILE || process.env.HOME || '';
const pluginDirName = 'agent-team';
const globalPluginsDir = path.join(homeDir, '.gemini', 'config', 'plugins');
const globalPath = path.join(globalPluginsDir, pluginDirName);
const workspacePath = path.join(process.cwd(), '.gemini', 'plugins', pluginDirName);

const targetDir = isWorkspace ? workspacePath : globalPath;
const sourceRoot = path.join(__dirname, '..');

function findMarketplaceInstalls(pluginsRoot) {
  if (!homeDir || !fs.existsSync(pluginsRoot)) {
    return [];
  }
  const matches = [];
  const entries = fs.readdirSync(pluginsRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name === pluginDirName) {
      continue;
    }
    const candidateDir = path.join(pluginsRoot, entry.name);
    const manifestPath = path.join(candidateDir, 'plugin.json');
    const nameMatchesSuffix = entry.name.endsWith(`--${pluginDirName}`);
    let manifest = null;
    if (fs.existsSync(manifestPath)) {
      try {
        manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      } catch (err) {
        console.warn(`Warning: could not parse ${manifestPath}: ${err.message}`);
      }
    }
    const manifestMatches = manifest && manifest.name === pluginDirName;
    if (nameMatchesSuffix || manifestMatches) {
      matches.push({
        dir: entry.name,
        path: candidateDir,
        version: manifest && typeof manifest.version === 'string' ? manifest.version : 'unknown'
      });
    }
  }
  return matches;
}

if (command === 'status') {
  const marketplaceInstalls = findMarketplaceInstalls(globalPluginsDir);

  console.log('\n==================================================');
  console.log('   AUTONOMOUS AGENT TEAM INSTALLATION STATUS      ');
  console.log('==================================================');
  console.log(`Global (Standalone):    ${fs.existsSync(globalPath) ? '✔ Installed' : '✖ Not installed'}`);
  console.log(`  Path: ${globalPath}`);
  if (marketplaceInstalls.length > 0) {
    console.log(`Global (Marketplace):   ✔ Detected (${marketplaceInstalls.length})`);
    for (const install of marketplaceInstalls) {
      console.log(`  Path: ${install.path} (v${install.version})`);
    }
  } else {
    console.log('Global (Marketplace):   ✖ Not detected');
  }
  console.log(`Workspace Installation: ${fs.existsSync(workspacePath) ? '✔ Installed' : '✖ Not installed'}`);
  console.log(`  Path: ${workspacePath}\n`);
  process.exit(0);
}

if (command === 'uninstall') {
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    console.log('\n✔ Autonomous Agent Team successfully removed from:');
    console.log(`  ${targetDir}\n`);
  } else {
    console.log(`\nℹ Standalone plugin not found at: ${targetDir}`);
    if (!isWorkspace) {
      const marketplaceInstalls = findMarketplaceInstalls(globalPluginsDir);
      if (marketplaceInstalls.length > 0) {
        console.log('  Detected marketplace-managed install(s):');
        for (const install of marketplaceInstalls) {
          console.log(`    • ${install.path} (v${install.version})`);
        }
        console.log("  Uninstall marketplace-managed copies via Antigravity's Plugins Manager.");
      }
    }
    console.log('');
  }
  process.exit(0);
}

if (command === 'audit') {
  const auditScript = path.join(sourceRoot, 'scripts', 'audit-gate.js');
  if (!fs.existsSync(auditScript)) {
    console.error(`Audit gate script not found at: ${auditScript}`);
    process.exit(1);
  }
  const result = spawnSync(process.execPath, [auditScript, ...args.slice(1)], { stdio: 'inherit' });
  if (result.error) {
    console.error(`Failed to execute audit gate: ${result.error.message}`);
    process.exit(1);
  }
  process.exit(typeof result.status === 'number' ? result.status : 1);
}

if (command === 'install') {
  if (!isWorkspace && !isForce) {
    const marketplaceInstalls = findMarketplaceInstalls(globalPluginsDir);
    if (marketplaceInstalls.length > 0) {
      console.error('\n✖ Marketplace-managed Autonomous Agent Team install already detected:');
      for (const install of marketplaceInstalls) {
        console.error(`  • ${install.path} (v${install.version})`);
      }
      console.error("\nUpdate it via Antigravity's Plugins Manager to avoid duplicate plugins.");
      console.error('To install a separate standalone copy anyway, re-run with --force.\n');
      process.exit(1);
    }
  }

  console.log('\n==================================================');
  console.log(`   INSTALLING AUTONOMOUS AGENT TEAM v${pkgVersion}   `);
  console.log('==================================================');
  console.log(`Scope:    ${isWorkspace ? 'Workspace' : 'Global'}`);
  console.log(`Location: ${targetDir}\n`);

  try {
    fs.mkdirSync(targetDir, { recursive: true });

    const filesToCopy = [
      'plugin.json',
      'package.json',
      'README.md',
      'CHANGELOG.md'
    ];

    const dirsToCopy = [
      'agents',
      'rules',
      'skills',
      'scripts',
      'assets'
    ];

    for (const file of filesToCopy) {
      const src = path.join(sourceRoot, file);
      const dest = path.join(targetDir, file);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      }
    }

    for (const dir of dirsToCopy) {
      const srcDir = path.join(sourceRoot, dir);
      const destDir = path.join(targetDir, dir);
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
    }

    console.log('✔ Copied plugin manifest & personas:');
    console.log('  • @team-planner  (Lead Architect & Orchestrator)');
    console.log('  • @team-coder    (Full-Stack & Systems Engineer)');
    console.log('  • @team-modeler  (3D Asset & Rigging Specialist)');
    console.log('  • @team-auditor  (Adversarial Read-Only Auditor)');
    console.log('  • @team-test     (Adversarial Test Author)');
    console.log('  • @team-qa       (Test Runner & Visual QA Gate)');
    console.log('\n✔ Copied governance & quality standards:');
    console.log('  • rules/AGENTS.md (Universal Operational Laws)');
    console.log('  • rules/agent-governance-standards.md');
    console.log('  • rules/coding-standards.md');
    console.log('  • rules/modeling-standards.md');
    console.log('  • rules/testing-standards.md');
    console.log('  • rules/audit-standards.md');
    console.log('  • rules/planning-standards.md');
    console.log('\n✔ Copied workflows & verification tools:');
    console.log('  • skills/agent-team/SKILL.md');
    console.log('  • scripts/audit-gate.js');
    console.log('  • scripts/audit-gate.ps1');

    console.log('\n✨ Installation successful!');
    console.log(`📍 Installed to: ${targetDir}`);
    console.log('🚀 Restart or open Antigravity to activate the Autonomous Agent Team.\n');
  } catch (err) {
    console.error(`\n❌ Installation failed: ${err.message}\n`);
    process.exit(1);
  }
  process.exit(0);
}

console.error(`Unknown command: ${command}. Run with --help for usage.`);
process.exit(1);
