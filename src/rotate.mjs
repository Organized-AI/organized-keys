// Rotation & audit  (Phase 5)
// Wraps api-key-rotator: rotate a key → update the vault → re-push to all
// surfaces (P2 env, P3 mcp, P4 cf). Emits a rotation log + last-rotated report.
//   programmatic: openai / anthropic / perplexity
//   manual:       scrapecreators / stripe / twelvelabs
import { scopeConfig } from './registry.mjs';

export async function rotate([ref]) {
  if (!ref) throw new Error('usage: org-keys rotate <service>/<scope>');
  const [service, scope] = ref.split('/');
  const cfg = scopeConfig(service, scope); // validates the ref exists

  console.log(`\n  [Phase 5 — not yet implemented]  rotate ${ref}  (${cfg.rotation})`);
  console.log(`  Will: rotate key → write vault → re-push surfaces [${cfg.surfaces.join(', ')}] → append rotation log\n`);
}
