# Phased Implementation (order, not schedule)

## Phase 0 — Bootstrap ✅
- Repo `Organized-AI/organized-keys`; `.claude/{skills,commands,agents,hooks}` wired.
- CLI skeleton (`org-keys`), registry (`keys.json`), secret-scan hook.
- Provider chosen: **Infisical**.

## Phase 1 — Source of truth
- Stand up Infisical; define `<service>/<scope>` schema.
- Import every key scattered across Keychain + chats. Keychain → local cache; vault → canonical.
- Output: single inventory of every key + where it's used (fills `registry/keys.json`).

## Phase 2 — Local hydration (Claude Code)
- `org-keys pull <project>` → `.env` via `infisical export` (plaintext never persists outside the gitignored file).
- Fold into `dev-env-start` so a session auto-hydrates.

## Phase 3 — MCP header injection  ← fixes the TwelveLabs class of bug
- `org-keys mcp <server>` emits `claude mcp add --transport http <name> <url> --headers "x-api-key:<key>"`, key from vault.
- Covers TwelveLabs, Stape, any future `x-api-key` MCP. No more chat pasting.

## Phase 4 — Deploy surface (Cloudflare)
- `org-keys push-cf <project>` → `wrangler secret put` per project (mart, hub, visual). Account `691fe25d…`.
- CLI required — MCP can't set Worker secrets.

## Phase 5 — Rotation & audit
- Wrap `api-key-rotator`: rotation updates vault, then re-pushes to all surfaces (P2–P4).
- Programmatic: OpenAI / Anthropic / Perplexity. Manual: ScrapeCreators / Stripe / TwelveLabs.
- Emit rotation log + last-rotated report.

## Phase 6 — (Optional, separate track) auth.md publishing
- Make Organized AI apps agent-ready via `auth-md-setup`. Distinct from secrets storage. Parked.
