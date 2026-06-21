// Surface: Claude Code local .env  (Phase 2)
// `org-keys pull <project>` will hydrate a gitignored .env via
// `infisical run` / `infisical export` so plaintext never lands on disk.
import { loadRegistry } from '../registry.mjs';

export async function pull([project]) {
  if (!project) throw new Error('usage: org-keys pull <project>');
  const reg = loadRegistry();
  const p = reg.projects?.[project];
  if (!p) throw new Error(`Unknown project "${project}". Known: ${Object.keys(reg.projects).join(', ')}`);

  console.log(`\n  [Phase 2 — not yet implemented]  pull ${project}`);
  console.log(`  Will hydrate .env from the vault for keys: ${p.needs.join(', ')}`);
  console.log(`  Planned: infisical export --format=dotenv > .env   (folded into dev-env-start)\n`);
}
