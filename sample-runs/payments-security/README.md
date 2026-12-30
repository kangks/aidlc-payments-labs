# Sample run: Payments Security

[Lab page](../../workshop-payments-security-detailed.md) · [All sample runs](../README.md)

> **This shows the answer.** Try the lab first. The app is vulnerable on purpose: never deploy it.

An AI agent did this lab as the learner on 30 December 2026. These are its results, not an answer key: your wording, file names, test counts and credits will differ, because a model writes them. Local paths are shown as `<lab>` and `<evidence>`. No human learner produced them.

**Cost:** 248.29 credits, about $9.90 at $0.04 per extra credit. 68 minutes from kickoff to finish.

**Changed on the lab page since this run:** one row about non-number IDs, a note about the code plan, and the time and credit ranges. No command or reply changed.

| File | What it shows |
|---|---|
| [ownership-before.txt](ownership-before.txt) | Ownership checks on the old code: 4 of 10 fail |
| [ownership-after.txt](ownership-after.txt) | The same checks after the fix: 10 of 10 pass |
| [new-tests-on-old-code.txt](new-tests-on-old-code.txt) | Kiro's new tests failing against the old code |
| [live-before.txt](live-before.txt) · [live-after.txt](live-after.txt) | The running app leaks, then refuses |
| [rollback-checks.txt](rollback-checks.txt) · [rollback-live.txt](rollback-live.txt) | The leak returns after rollback |
| [patch.diff](patch.diff) | The change Kiro wrote |
| [ai-dlc/requirements.md](ai-dlc/requirements.md) | Requirements approved at gate 2.3 |
| [ai-dlc/code-plan.md](ai-dlc/code-plan.md) | The code plan |
| [ai-dlc/code-summary.md](ai-dlc/code-summary.md) · [ai-dlc/test-results.md](ai-dlc/test-results.md) | What Kiro reported |
| [worksheet.md](worksheet.md) | The learner's filled worksheet |

Card numbers, keys and merchants are the lab's synthetic data. Quoted application code comes from [vuln-bank](https://github.com/kangks/vuln-bank) and keeps its MIT licence. The files under `ai-dlc/` are copies for reading; some links inside them point to documents that are not included.
