// Surface: Cloudflare Worker secrets  (Phase 4)
// `org-keys push-cf <project>` will sync a project's secrets to Worker
// secrets via `wrangler secret put` (CLI required — MCP can't set secrets).
import { loadRegistry, resolveSecret } from '../registry.mjs';

const CF_ACCOUNT = '691fe25d'; // from plan; full id read from vault at push time

export async function pushCf([project]) {
  if (!project) throw new Error('usage: org-keys push-cf <project>');
  const reg = loadRegistry();
  const p = reg.projects?.[project];
  if (!p) throw new Error(`Unknown project "${project}". Known: ${Object.keys(reg.projects).join(', ')}`);
  if (!p.cf) throw new Error(`Project "${project}" has no Cloudflare surface (cf:false in registry)`);

  console.log(`\n  [Phase 4 — not yet implemented]  push-cf ${project}  (account ${CF_ACCOUNT}…)`);
  console.log(`  Will push these to Worker secrets via wrangler:`);
  for (const ref of p.needs) {
    const [service, scope] = ref.split('/');
    let name = ref;
    try { name = resolveSecret(service, scope).envVar; } catch { /* resolver pending */ }
    console.log(`    wrangler secret put ${name}   (value from vault: ${ref})`);
  }
  console.log('');
}
