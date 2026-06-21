#!/usr/bin/env bash
# Pre-commit secret scan for organized-keys.
# Blocks a commit if a plaintext key pattern appears in staged content,
# or if a real .env is staged. The repo must hold ZERO secrets.
#
# Install:  ln -sf ../../.claude/hooks/pre-commit-secret-scan.sh .git/hooks/pre-commit
set -euo pipefail

PATTERN='sk-[A-Za-z0-9]{20,}|sk-ant-|sk-or-v1-|AKIA[0-9A-Z]{16}|xox[baprs]-|ghp_[A-Za-z0-9]{36}|-----BEGIN [A-Z]+ PRIVATE KEY-----'

# 1. Block any staged real .env (only .env.example is allowed)
if git diff --cached --name-only | grep -E '(^|/)\.env($|\.)' | grep -qv '\.env\.example'; then
  echo "✗ BLOCKED: a real .env file is staged. Only .env.example may be committed." >&2
  exit 1
fi

# 2. Scan staged diff for key patterns (skip examples/docs)
staged=$(git diff --cached --name-only --diff-filter=ACM | grep -vE '\.example$|/SKILL\.md$|^\.claude/' || true)
for f in $staged; do
  if git show ":$f" 2>/dev/null | grep -nEq "$PATTERN"; then
    echo "✗ BLOCKED: possible secret in $f" >&2
    git show ":$f" | grep -nE "$PATTERN" >&2 || true
    echo "  Rotate the key and remove it. Secrets belong in Infisical, not git." >&2
    exit 1
  fi
done

echo "✓ secret scan clean"
