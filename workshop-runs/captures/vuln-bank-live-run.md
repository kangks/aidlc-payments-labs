# Payments security lab: live run to completion

One continuous intent, driven in the interactive Kiro UI, from kickoff to `Status: Completed`. AI-DLC 2.11.4, Kiro CLI 3.14.0, Claude Opus 5.5, Python 3.12.11, Docker 28.3.3, macOS on Apple silicon. An AI test operator typed the learner's replies and answered within about a minute, so the 52 minutes from kickoff to finish leave out human reading time.

Kiro reported 199.06 credits before it was restarted and 75.67 after, about 275 in total. That includes the doctor and status commands.

App: the `lab-v1` commit of the training fork, `a2e42f9782d5ee1d71f209ebcaf6c9e649d581a0`, cloned to a temporary folder with no remote. Local paths and session IDs are left out.

## Gate record

Times are UTC, from the engine's audit file. Long replies are shortened.

| Time | Event | Stage | Reply |
|---|---|---|---|
| 09:13:09 | Started | 2.1 Reverse Engineering | |
| 09:21:13 | Request Changes | 2.1 Reverse Engineering | Record the leak as measured, with the full baseline hash |
| 09:26:12 | Approved | 2.1 Reverse Engineering | Approve |
| 09:33:11 | Request Changes | 2.3 Requirements Analysis | Fix R-01 to R-04: add a 401 test, and prove no payment query runs on a refusal |
| 09:37:39 | Approved | 2.3 Requirements Analysis | Approve, two minor test details kept as recorded risks |
| 09:44:17 | Request Changes | 3.2 NFR Requirements | Fix R-01 (Major) to R-03, add three missing open risks, do not claim full isolation |
| 09:48:42 | Approved | 3.2 NFR Requirements | Approve |
| 09:52:02 | Code plan approved | 3.5 Code Generation | Approve Plan |
| 09:59:30 | Approved | 3.5 Code Generation | Approve, citing the separate two-merchant check, one minor finding kept as a recorded risk |
| 10:02:34 | Plan changed | 4.1 and 4.3 skipped | `/aidlc --skip deployment-pipeline,deployment-execution` |
| 10:04:20 | Approved | 3.6 Build and Test | Approve |
| 10:04:20 | Workflow completed | | |

Kiro offered twice to keep a correction for next time. The reply was `No` both times.

## Restart at the code plan

Kiro was closed with `/quit` while the code plan waited for approval. It was started again with the lab's Python environment active, and given `/aidlc`. It returned to the same question. The reason: the plan's first step stops if the project's payment tests are skipped, and they are skipped when `python3` cannot import Flask. The lab page now starts Kiro with that environment active.

## Final status

```text
Phase:          CONSTRUCTION
Current Stage:  Build and Test (3.6)
Status:         Completed
Active Agent:   Quality Agent
Reviewers: adversarial (default)
Completion:     5/5 stages (100%)

Phase Progress:
  INITIALIZATION   ███ 3/3
  INCEPTION        ██ 2/2
  CONSTRUCTION     ███ 3/3

Last Completed: Build and Test
```

Before the skip, option 1 of the Build and Test gate was "Approve - Continue to Deployment Pipeline". After it, the status showed `4/5 stages (80%)`.

## Kiro's closing summary

It began: "The security patch is complete: GET /api/v1/payments/merchant_id/<id> now gives each merchant only their own payments." The same summary listed the forged tokens, header SQL injection and guessable keys that still allow it. The lab asks learners to record the narrower claim.

## Not covered

- No first-time learner has followed the page or been timed.
- The run used one machine and one model. Linux and Windows were not tested.
- The Python-only route was run as separate checks. No full Kiro run was done with Docker stopped.
