# Sample run: MVP

[Lab page](../../workshop-mvp-detailed.md) · [All sample runs](../README.md)

An AI agent did this lab as the learner on 30 December 2026. These are its results, not an answer key: your wording, file names, test counts and credits will differ, because a model writes them. Local paths are shown as `<lab>` and `<evidence>`. No human learner produced them.

**Cost:** 748.5 credits, about $29.90 at $0.04 per extra credit. 2 h 16 min from preflight to finish.

**This run hit a fault in the lab page.** Kiro had already committed the app (commit `8ddefdd`) while building it, so the commit block in section 6.5 failed. The block and the reply after it have since been changed. Checkpoint, plan and 2.7 guidance changed too.

| File | What it shows |
|---|---|
| [screenshots/running.png](screenshots/running.png) · [server-unreachable.png](screenshots/server-unreachable.png) · [width-360px.png](screenshots/width-360px.png) | The finished page |
| [app/](app/) | The source and tests Kiro wrote |
| [verify-output.txt](verify-output.txt) | `npm run verify`: 30 of 30, 95.41% of lines |
| [ci-local-output.txt](ci-local-output.txt) | `npm run ci:local` on the committed revision |
| [final-status.txt](final-status.txt) | `/aidlc --status` at the end |
| [ai-dlc/requirements.md](ai-dlc/requirements.md) | Approved requirements |
| [ai-dlc/code-plan.md](ai-dlc/code-plan.md) | The code plan |
| [ai-dlc/code-summary.md](ai-dlc/code-summary.md) · [ai-dlc/test-results.md](ai-dlc/test-results.md) | What Kiro reported |
| [worksheet.txt](worksheet.txt) | The learner's filled worksheet |

**Notes on the records:** the browser and macOS versions the learner wrote down could not be confirmed, so they read `[version not verified]`. `AGENTS.md` and the AI-DLC configuration are left out of `app/`. `npm run verify` works inside `app/`; `ci:local` expects `app/` to be its own Git repository. The files under `ai-dlc/` are copies for reading; some links inside them point to documents that are not included.
