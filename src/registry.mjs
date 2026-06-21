// Registry — the single source of truth that maps a vault key
// reference (<service>/<scope>) to the things each surface needs:
//   - infisicalPath: where the secret lives in the vault
//   - envVar:        the environment variable name it hydrates to
//
// Everything downstream (env hydration P2, MCP headers P3, CF push P4,
// rotation P5) calls resolveSecret() so there is ONE place that decides
// naming. Get this right and the rest is plumbing.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REGISTRY_PATH = join(__dirname, '..', 'registry', 'keys.json');

let _cache = null;

/** Load and cache registry/keys.json. */
export function loadRegistry() {
  if (_cache) return _cache;
  _cache = JSON.parse(readFileSync(REGISTRY_PATH, 'utf8'));
  return _cache;
}

/** Every "<service>/<scope>" reference declared in the registry. */
export function listKeyRefs() {
  const reg = loadRegistry();
  const refs = [];
  for (const [service, def] of Object.entries(reg.services)) {
    for (const scope of Object.keys(def.scopes)) {
      refs.push(`${service}/${scope}`);
    }
  }
  return refs;
}

/** Look up the raw scope config for a "<service>/<scope>" ref. */
export function scopeConfig(service, scope) {
  const reg = loadRegistry();
  const cfg = reg.services?.[service]?.scopes?.[scope];
  if (!cfg) throw new Error(`Unknown key ref: ${service}/${scope} (not in registry/keys.json)`);
  return cfg;
}

// ════════════════════════════════════════════════════════════════════
//  ⬇⬇⬇  YOUR CALL — implement resolveSecret()  ⬇⬇⬇
// ════════════════════════════════════════════════════════════════════
//
//  This is THE naming decision for the whole system. Given a service +
//  scope, return:
//      { infisicalPath: "/<service>/<scope>", envVar: "SOME_API_KEY" }
//
//  The design fork — how do you derive `envVar`?
//
//   A) PURE CONVENTION:  twelvelabs/default -> TWELVELABS_API_KEY
//      Derive it: `${SERVICE}_API_KEY` for default scope, else
//      `${SERVICE}_${SCOPE}_KEY`. Zero config, but BREAKS for the
//      services that don't fit — look at registry/keys.json:
//        stape/sgtm      wants STAPE_SGTM_KEY     (not STAPE_SGTM_API_KEY)
//        cloudflare/deploy wants CLOUDFLARE_API_TOKEN (not ..._API_KEY)
//        stripe/default  wants STRIPE_SECRET_KEY  (not STRIPE_API_KEY)
//
//   B) EXPLICIT-ONLY:  require every scope to declare `env` in keys.json.
//      Fully predictable, but verbose — you hand-write every env name.
//
//   C) CONVENTION + OVERRIDE (recommended):  use the scope's `env` field
//      when present (scopeConfig returns it), otherwise fall back to the
//      convention in (A). Best of both — terse for the regular case,
//      escape hatch for the oddballs already flagged in keys.json.
//
//  `org-keys status` calls this for every key ref and prints the result,
//  so you can SEE immediately whether your resolver handles the overrides.
//
//  scopeConfig(service, scope) gives you the registry entry (incl. `env`).
//  Aim for ~6-10 lines.
//
export function resolveSecret(service, scope) {
  // TODO(you): implement per the chosen strategy above.
  // Return shape: { infisicalPath: string, envVar: string }
  throw new Error('resolveSecret() not implemented yet — see src/registry.mjs');
}
