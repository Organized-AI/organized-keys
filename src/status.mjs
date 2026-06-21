// status — the live Phase 0 command. Probes each surface's readiness
// and reports the registry + resolver state. Honest about what's wired
// vs. what's still stubbed for a later phase.

import { execSync } from 'node:child_process';
import { loadRegistry, listKeyRefs, resolveSecret } from './registry.mjs';

function have(cmd) {
  try {
    execSync(`command -v ${cmd}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

export async function status() {
  const mark = (ok) => (ok ? '✓' : '✗');

  console.log('\n  organized-keys — status\n');

  // --- Surface tooling ---
  const infisical = have('infisical');
  const wrangler = have('wrangler');
  const claude = have('claude');
  console.log('  Tooling');
  console.log(`    ${mark(infisical)} infisical   ${infisical ? '(vault CLI)' : 'MISSING — brew install infisical/get-cli/infisical'}`);
  console.log(`    ${mark(wrangler)} wrangler    ${wrangler ? '(CF deploy surface, P4)' : 'MISSING — npm i -g wrangler'}`);
  console.log(`    ${mark(claude)} claude      ${claude ? '(MCP surface, P3)' : 'MISSING — MCP add commands are emit-only without it'}`);

  // --- Registry ---
  const reg = loadRegistry();
  const refs = listKeyRefs();
  const projects = Object.keys(reg.projects ?? {});
  console.log('\n  Registry  (registry/keys.json)');
  console.log(`    ${Object.keys(reg.services).length} services · ${refs.length} keys · ${projects.length} projects`);

  // --- Resolver (the contribution point) ---
  console.log('\n  Key resolution  (<service>/<scope> → envVar)');
  let resolverOk = true;
  for (const ref of refs) {
    const [service, scope] = ref.split('/');
    try {
      const { envVar } = resolveSecret(service, scope);
      console.log(`    ✓ ${ref.padEnd(22)} → ${envVar}`);
    } catch {
      resolverOk = false;
      console.log(`    ⧗ ${ref.padEnd(22)} → resolver not implemented`);
    }
  }
  if (!resolverOk) {
    console.log('\n    → implement resolveSecret() in src/registry.mjs to light these up');
  }

  console.log('');
}
