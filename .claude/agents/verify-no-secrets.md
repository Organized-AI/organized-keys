---
name: verify-no-secrets
description: Verify no plaintext secrets have leaked into the repo or git history
triggers:
  - "verify no secrets"
  - "check for leaked keys"
  - "secret scan"
---

# No-Secrets Verification Agent

The prime directive of organized-keys: the repo holds ZERO plaintext secrets.
Run this before every commit and before any push.

## Checks

### 1. Working tree — high-signal key patterns
```bash
git grep -nE 'sk-[A-Za-z0-9]{20,}|sk-ant-|sk-or-v1-|AKIA[0-9A-Z]{16}|xox[baprs]-|ghp_[A-Za-z0-9]{36}|-----BEGIN [A-Z]+ PRIVATE KEY-----' -- . ':!*.example' ':!**/SKILL.md' ':!.claude/**'
```
Any hit (outside docs/examples) = FAIL.

### 2. No real `.env` is tracked
```bash
git ls-files | grep -E '(^|/)\.env($|\.)' | grep -v '\.env\.example' && echo "FAIL: tracked .env" || echo "OK: only .env.example tracked"
```

### 3. .env.example is template-only
Confirm every value after `=` in `.env.example` is empty. No real values.

### 4. .gitignore covers env + vault caches
Confirm `.gitignore` ignores `.env`, `*.env` (allowing `!.env.example`), and vault session/cache files.

## Report
- PASS only if all four checks clear.
- On any FAIL: name the file:line, and recommend rotating the exposed key
  AND scrubbing git history — a committed secret is a compromised secret.
