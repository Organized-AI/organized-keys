# organized-keys — Claude Code project guide

**One source of truth for every API key, hydrated into every surface.**
Kills the "I pasted it in chat and it's gone" problem. Unifies `api-key-rotator`
+ `dev-env-start` under a single Infisical-backed store.

## Prime directive
The repo holds **ZERO plaintext secrets**. Only the CLI, the registry, and
templates. Values live in the **Infisical** vault (canonical) and stream to a
gitignored `.env` at use time. Never paste a key into chat, a file, or a commit.

## Layout
```
bin/org-keys            CLI entrypoint
src/cli.mjs             command dispatcher
src/registry.mjs        loads registry/keys.json; resolveSecret() = naming brain
src/status.mjs          live status probe (Phase 0)
src/surfaces/           env.mjs (P2) · mcp.mjs (P3) · cf.mjs (P4)
src/rotate.mjs          rotation (P5)
registry/keys.json      canonical inventory: services, scopes, projects, surfaces
.claude/                skills, commands, agents, hooks (secret-scan)
```

## Vault schema
`<service>/<scope>` — e.g. `twelvelabs/default`, `stape/sgtm`, `cloudflare/deploy`.
All `<service>/<scope> → envVar` naming flows through `resolveSecret()` in
`src/registry.mjs`. One place decides naming; everything else is plumbing.

## Working here
- Run `node bin/org-keys status` to see what's wired.
- Add a key → edit `registry/keys.json`, then store the value in Infisical (not the repo).
- Before any commit: `.claude/hooks/pre-commit-secret-scan.sh` (or `/verify`).

## Phase status
- [x] **P0** Bootstrap — repo, `.claude/*`, CLI skeleton, registry
- [ ] **P1** Source of truth — stand up vault, import keys, full inventory
- [ ] **P2** Local hydration — `pull` → `.env` via infisical export
- [ ] **P3** MCP header injection — `mcp` (fixes TwelveLabs-class bug)
- [ ] **P4** CF deploy — `push-cf` via `wrangler secret put`
- [ ] **P5** Rotation & audit — wrap `api-key-rotator`
See `PLANNING/phases.md`.
