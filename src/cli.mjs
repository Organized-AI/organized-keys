// org-keys — command dispatcher.
//
// Phase 0 ships a working skeleton: `status` is live; the surface
// commands (pull/mcp/push-cf/rotate) are wired into the dispatcher
// but defer their real logic to later phases. Each prints exactly
// which phase implements it, so the CLI is honest about its state.

import { pull } from './surfaces/env.mjs';
import { mcp } from './surfaces/mcp.mjs';
import { pushCf } from './surfaces/cf.mjs';
import { rotate } from './rotate.mjs';
import { status } from './status.mjs';

const COMMANDS = {
  status:    { fn: status,  phase: 0, help: 'Report vault CLI, registry, and surface readiness' },
  pull:      { fn: pull,    phase: 2, help: 'Hydrate a project .env from the vault (infisical run/export)' },
  mcp:       { fn: mcp,     phase: 3, help: 'Emit the `claude mcp add` command with x-api-key from vault' },
  'push-cf': { fn: pushCf,  phase: 4, help: 'Sync a project\'s secrets to Cloudflare Worker secrets' },
  rotate:    { fn: rotate,  phase: 5, help: 'Rotate a key, update vault, re-push to all surfaces' },
};

function usage() {
  console.log(`
  org-keys — one source of truth for every API key

  Usage:  org-keys <command> [args]

  Commands:`);
  for (const [name, { phase, help }] of Object.entries(COMMANDS)) {
    const tag = phase === 0 ? '   ' : `[P${phase}]`;
    console.log(`    ${tag} ${name.padEnd(9)} ${help}`);
  }
  console.log(`
  Vault: Infisical (canonical).  Schema: <service>/<scope>
  Docs:  README.md  ·  ARCHITECTURE/system-design.md
`);
}

export async function main(argv) {
  const [cmd, ...args] = argv;

  if (!cmd || cmd === '-h' || cmd === '--help' || cmd === 'help') {
    usage();
    return;
  }

  const entry = COMMANDS[cmd];
  if (!entry) {
    console.error(`\n  ✗ Unknown command: ${cmd}`);
    usage();
    process.exit(1);
  }

  await entry.fn(args);
}
