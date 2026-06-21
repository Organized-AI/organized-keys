// Surface: MCP header injection  (Phase 3) — fixes the TwelveLabs class of bug.
// `org-keys mcp <server>` will emit the exact `claude mcp add` command with
// the x-api-key/bearer header value pulled from the vault. No chat pasting.
import { scopeConfig } from '../registry.mjs';

// Known MCP servers → their registry key ref + endpoint. Phase 3 expands this.
const SERVERS = {
  twelvelabs: { ref: 'twelvelabs/default', url: 'https://mcp.twelvelabs.io', transport: 'http' },
  stape:      { ref: 'stape/sgtm',         url: 'https://<your-sgtm>.stape.io/mcp', transport: 'http' },
};

export async function mcp([server]) {
  if (!server) throw new Error(`usage: org-keys mcp <server>  (known: ${Object.keys(SERVERS).join(', ')})`);
  const s = SERVERS[server];
  if (!s) throw new Error(`Unknown MCP server "${server}". Known: ${Object.keys(SERVERS).join(', ')}`);
  const [service, scope] = s.ref.split('/');
  const header = scopeConfig(service, scope).mcpHeader ?? 'x-api-key';

  console.log(`\n  [Phase 3 — not yet implemented]  mcp ${server}`);
  console.log(`  Will pull ${s.ref} from the vault and emit:`);
  console.log(`    claude mcp add --transport ${s.transport} ${server} ${s.url} \\`);
  console.log(`      --headers "${header}:<value-from-vault>"\n`);
}
