# Evidence from the live lab runs

To compare your own results, start with the [sample runs](../../sample-runs/README.md). They are newer.

These files show what happened when each lab was run in Kiro from kickoff to `Status: Completed`. Use them to compare with your own run. Your wording, file names and test counts will differ, because a model writes them.

In every run an automated operator or AI agent typed the learner's replies. No human learner has been timed. Local paths, user names and session IDs were removed.

| Lab | What happened | Checks and output | The code change |
|---|---|---|---|
| [Security Patch](../../workshop-security-patch-detailed.md) | [Gate record and final status](security-patch-live-finish.md) | [Before, after and rollback](security-patch-live-checks.txt) | [Patch](security-patch-live-patch.diff) |
| [MVP](../../workshop-mvp-detailed.md) | [Full transcript](mvp-self-service-kiro.md) (long) | [Final state, tests and browser checks](mvp-self-service-final.txt) | Not captured. See the [small working version](../fixtures/mvp-task-timer/) |
| [Payments Security](../../workshop-payments-security-detailed.md) | [Gate record and final status](vuln-bank-live-run.md) | [Before, after and rollback](vuln-bank-live-checks.txt) · [How the app is contained](vuln-bank-hardening.txt) | [Patch](vuln-bank-live-patch.diff) |

Each file comes from one complete run of that lab. The labs were edited afterwards, so some replies in the captures differ from the current pages. Each lab lists what was tested at the end of its page.

Older captures from early December 2026 are in [docs/history](../../docs/history/README.md). You do not need them to do a lab.
