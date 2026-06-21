---
name: verify-build
description: Validate the org-keys CLI runs correctly from a clean state
triggers:
  - "verify build"
  - "check cli works"
---

# Build / CLI Validation Agent

This project is a Node ESM CLI (no compile step). "Build works" means the
CLI dispatches and the registry loads.

## Steps

### 1. CLI responds
```bash
node bin/org-keys help        # prints command table
node bin/org-keys status      # probes tooling + registry + resolver
```
Both must exit 0.

### 2. Registry parses
`org-keys status` reports a non-zero service/key/project count → keys.json is valid JSON.

### 3. Resolver state
`status` shows each `<service>/<scope> → envVar` once `resolveSecret()` is
implemented, or `⧗ resolver not implemented` until then (expected in early Phase 0).

### 4. No crash on stubs
```bash
node bin/org-keys push-cf mart && node bin/org-keys mcp twelvelabs
```
Stubs print their planned commands and exit 0.

## Report
Build is green when help + status + stubs all run without throwing.
