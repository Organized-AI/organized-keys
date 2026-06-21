# System Design

## Principle
A single canonical store (Infisical) is projected into every surface that needs
secrets. The repo is the *projection logic*, never the secrets themselves.

## Components

### Vault (canonical) — Infisical
- Naming schema: `<service>/<scope>` (e.g. `twelvelabs/default`, `stape/sgtm`).
- Provider chosen for: CF-first design, open-source/self-host option, native
  Worker secret sync, built-in rotation UI — fits the CF-heavy surface set.
- macOS Keychain remains a *local cache*; the vault is the source of truth.

### Registry (`registry/keys.json`)
The map between vault refs and surfaces. Declares, per `<service>/<scope>`:
`surfaces` (which targets consume it), optional `env` override, `mcpHeader`,
`rotation` (programmatic|manual). `projects` lists which keys each deployable needs.

### Resolver (`src/registry.mjs → resolveSecret`)
The naming brain. `<service>/<scope> → { infisicalPath, envVar }`. Every surface
calls it so naming is decided in exactly one place.

### Surfaces (`src/surfaces/*`)
| Module | Phase | Mechanism |
|---|---|---|
| `env.mjs` | P2 | `infisical export` → gitignored `.env`; folded into `dev-env-start` |
| `mcp.mjs` | P3 | emit `claude mcp add --transport http <name> <url> --headers "x-api-key:<v>"` |
| `cf.mjs`  | P4 | `wrangler secret put <NAME>` per project (account `691fe25d…`) |

### Rotation (`src/rotate.mjs`, P5)
Wraps `api-key-rotator`: rotate → write vault → re-push surfaces (P2–P4) →
append rotation log + last-rotated report. Programmatic: openai/anthropic/
perplexity. Manual: scrapecreators/stripe/twelvelabs.

## Why MCP needs the CLI for CF
Cloudflare's MCP can't set Worker secrets — only `wrangler secret put` can.
So the CF surface is intentionally CLI-driven.

## Trust boundary
```
  Infisical vault  ──(authenticated CLI)──►  ephemeral process env / .env (gitignored)
                                              never: chat, commits, tracked files
```
