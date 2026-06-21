---
description: Verify the build runs and no secrets have leaked
---

Run both verification agents and report a combined PASS/FAIL:

1. **No-secrets scan** — follow `.claude/agents/verify-no-secrets.md`. This is
   the gate that matters most for a secrets tool.
2. **CLI build** — follow `.claude/agents/verify-build.md`.

Report FAIL loudly if any secret pattern is found, naming file:line.
