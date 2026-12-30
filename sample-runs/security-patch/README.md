# Sample run: Security Patch

[Lab page](../../workshop-security-patch-detailed.md) · [All sample runs](../README.md)

An AI agent did this lab as the learner on 30 December 2026. These are its results, not an answer key: your wording, file names, test counts and credits will differ, because a model writes them. Local paths are shown as `<lab>` and `<evidence>`. No human learner produced them.

**Cost:** 244.38 credits, about $9.80 at $0.04 per extra credit. About 47 minutes from kickoff to finish.

**Changed on the lab page since this run:** the credit range and guidance wording. No command or reply changed.

| File | What it shows |
|---|---|
| [header-policy-before.txt](header-policy-before.txt) | Header checks on the old code: 6 of 10 fail |
| [header-policy-after.txt](header-policy-after.txt) | The same checks after the patch: 10 of 10 pass |
| [smoke-candidate.txt](smoke-candidate.txt) | The patched app answering on port 3100 |
| [smoke-baseline.txt](smoke-baseline.txt) · [smoke-rollback.txt](smoke-rollback.txt) | The old version before the change and after rollback |
| [patch.diff](patch.diff) | The change Kiro wrote |
| [ai-dlc/requirements.md](ai-dlc/requirements.md) | Requirements approved at gate 2.3 |
| [ai-dlc/code-plan.md](ai-dlc/code-plan.md) | The code plan |
| [ai-dlc/code-summary.md](ai-dlc/code-summary.md) · [ai-dlc/test-results.md](ai-dlc/test-results.md) | What Kiro reported |
| [worksheet.txt](worksheet.txt) | The learner's filled worksheet |

The files under `ai-dlc/` are copies for reading. Some links or file names inside them point to documents that are not included.
