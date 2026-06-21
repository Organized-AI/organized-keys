---
name: org-keys
description: Drive the organized-keys secrets backbone. Use when the user wants to hydrate a project .env, register an MCP server with an x-api-key header, push secrets to Cloudflare Workers, rotate a key, or check which keys exist and where they're used. Triggers on "pull secrets", "hydrate env", "add mcp key", "push cf secrets", "rotate key", "org-keys", "what keys do I have".
---

# org-keys — Secrets Backbone

One source of truth (Infisical vault) hydrated into every surface. The repo
holds ZERO plaintext secrets — only the CLI, the registry, and templates.

## Golden rules
1. **Never** paste a secret value into chat, a file, or a commit. Values live only in Infisical and are streamed to a gitignored `.env` at use time.
2. The registry (`registry/keys.json`) is canonical for *which* keys exist and *where* they're used. Edit it, never hardcode key names elsewhere.
3. All naming flows through `resolveSecret()` in `src/registry.mjs`. One place decides `<service>/<scope> → envVar`.

## Commands
| Command | Phase | Does |
|---|---|---|
| `org-keys status` | live | Reports vault CLI, registry, resolver, and surface readiness |
| `org-keys pull <project>` | P2 | Hydrate `.env` from vault via `infisical export` |
| `org-keys mcp <server>` | P3 | Emit `claude mcp add … --headers "x-api-key:<vault>"` |
| `org-keys push-cf <project>` | P4 | `wrangler secret put` each project secret |
| `org-keys rotate <service>/<scope>` | P5 | Rotate → vault → re-push all surfaces |

## When asked to do secrets work
1. Run `org-keys status` first to see what's wired and what's missing.
2. If `infisical` is missing, point the user to install it (`brew install infisical/get-cli/infisical`) and `infisical login`.
3. For a new key, add it to `registry/keys.json` under the right `<service>/<scope>`, set `surfaces`, then store the value in Infisical (never in the repo).
4. Prefer the CLI command over manual steps — that's the whole point.

See `README.md` and `ARCHITECTURE/system-design.md` for the surface map.
