# Security Patch: live run to completion

One continuous intent, driven in the interactive Kiro UI, from kickoff to `Status: Completed`. AI-DLC 2.11.4, Kiro CLI 3.14.0, Claude Opus 5.5, Node 26.13.1, macOS. An AI test operator typed the learner's replies and answered at once, so the 41-minute kickoff-to-finish time leaves out human reading time. It includes a pause caused by a full disk on the test machine. Kiro reported about 199 credits. Local paths and session IDs are left out.

## Gate record

Times are UTC, from the engine's audit file. Long replies are shortened.

| Time | Event | Stage | Reply |
|---|---|---|---|
| 04:34:38 | Started | 2.1 Reverse Engineering | |
| 04:40:07 | Request Changes | 2.1 Reverse Engineering | Record measured headers, not inferred ones |
| 04:44:18 | Approved | 2.1 Reverse Engineering | Approve |
| 04:51:34 | Request Changes | 2.3 Requirements Analysis | Fix R-01 to R-04 |
| 04:55:35 | Approved | 2.3 Requirements Analysis | Approve |
| 05:02:01 | Approved | 3.2 NFR Requirements | Approve, three minor notes kept as recorded risks |
| 05:04:06 | Code plan approved | 3.5 Code Generation | Approve Plan |
| 05:10:08 | Approved | 3.5 Code Generation | Approve, citing the separate header check |
| 05:12:11 | Plan changed | 4.1 and 4.3 skipped | `/aidlc --skip deployment-pipeline,deployment-execution` |
| 05:14:53 | Approved | 3.6 Build and Test | Approve |
| 05:14:53 | Workflow completed | | |

## Finish A: skip at the open Build and Test gate

Status before the skip:

```text
Phase:          CONSTRUCTION
Current Stage:  Build and Test (3.6)
Status:         Awaiting your approval on Build and Test (waiting since 2026-12-29 05:11 UTC, about 0 minutes)
Active Agent:   Quality Agent
Reviewers: adversarial (default)
Completion:     4/7 stages (57%)

Phase Progress:
  INITIALIZATION   ███ 3/3
  INCEPTION        ██ 2/2
  CONSTRUCTION     ██▒ 2/3
  OPERATION        ░░ 0/2

Last Completed: Code Generation
Next Stage:     Deployment Pipeline
```

Kiro's reply to the skip:

```text
Skipped Deployment Pipeline and Deployment Execution. Either one can still be run on its own with /aidlc --stage deployment-pipeline --single or /aidlc --stage deployment-execution --single.
Build and Test is still waiting for your approval:
Approval - Build and Test complete. How would you like to proceed?
1. Approve - Complete workflow
2. Request Changes - Provide revision feedback
3. Other - describe what you want instead
```

Status after the skip:

```text
Phase:          CONSTRUCTION
Current Stage:  Build and Test (3.6)
Status:         Awaiting your approval on Build and Test (waiting since 2026-12-29 05:11 UTC, about 1 minute)
Active Agent:   Quality Agent
Reviewers: adversarial (default)
Completion:     4/5 stages (80%)

Phase Progress:
  INITIALIZATION   ███ 3/3
  INCEPTION        ██ 2/2
  CONSTRUCTION     ██▒ 2/3

Last Completed: Code Generation
```

Kiro was then closed with `/quit`, reopened in the same folder and given `/aidlc`. It returned to the same gate, still offering "Approve - Complete workflow". Status after `Approve`:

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

Finishes B and C ran on copies of the folder taken at this gate. Both copies had first been given the mistyped skip shown at the end of this page, and in finish C the operator then chose "Run them" when Kiro asked whether to skip.

## Finish B: approved first, then the typed skip

Run on a copy of the folder, with 4.1 already on the plan as the current stage. Kiro replied: "That was the last of the plan, so the security patch work is finished and written up. The patch went through build and test, but nothing was deployed."

```text
Phase:          OPERATION
Current Stage:  Deployment Pipeline (4.1)
Status:         Completed (Deployment Pipeline skipped)
Active Agent:   Pipeline & Deploy Agent
Reviewers: adversarial (default)
Completion:     5/5 stages (100%), skipped: Deployment Pipeline

Phase Progress:
  INITIALIZATION   ███ 3/3
  INCEPTION        ██ 2/2
  CONSTRUCTION     ███ 3/3
  OPERATION        S skipped

Last Completed: Build and Test
```

## Finish C: no skip command, 4.1 decides

Run on a second copy, letting 4.1 start. Kiro read the brief, found no target and skipped both stages itself: "Neither applies here."

```text
Phase:          OPERATION
Current Stage:  Deployment Execution (4.3)
Status:         Completed (Deployment Execution skipped)
Active Agent:   Pipeline & Deploy Agent
Reviewers: adversarial (default)
Completion:     5/5 stages (100%), skipped: Deployment Pipeline, Deployment Execution

Phase Progress:
  INITIALIZATION   ███ 3/3
  INCEPTION        ██ 2/2
  CONSTRUCTION     ███ 3/3
  OPERATION        SS skipped

Last Completed: Build and Test
```

The audit file records both as `STAGE_SKIPPED` with `Skip Kind: conditional-runtime`.

## A refused skip

`/aidlc --skip deploy-pipeline,deployment-execution` (a mistyped name) changed nothing:

```text
--skip requires stage slugs; "deploy-pipeline" is not a stage.
I didn't change the plan, so both stages are still in it. The stage's name is probably deployment-pipeline, so the command would be /aidlc --skip deployment-pipeline,deployment-execution.
```

After completion, `/aidlc --skip deployment-pipeline` answered "Deployment Pipeline is already skipped. The plan is unchanged."

## Not covered

An AI-DLC version that has no `--skip`, a first-time sign-in, a rate limit and a lost network connection were not reproduced.
