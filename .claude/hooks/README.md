# Hooks

## pre-commit-secret-scan.sh
Blocks commits that contain plaintext key patterns or a real `.env`. For a
secrets tool this is the most important guardrail in the repo.

Install as a git hook:
```bash
ln -sf ../../.claude/hooks/pre-commit-secret-scan.sh .git/hooks/pre-commit
chmod +x .claude/hooks/pre-commit-secret-scan.sh
```

Run manually anytime:
```bash
.claude/hooks/pre-commit-secret-scan.sh
```
