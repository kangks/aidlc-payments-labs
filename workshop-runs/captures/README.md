# Workshop execution evidence

The exercises have three evidence sources. The Kiro transcripts show attended model turns and the engine commands they invoked. The upstream integration tests drive the official engine and hooks end to end with scripted stand-ins. The reference apps were built and checked separately against the workshop criteria. The two app checks and the model-free engine tests have their own provenance and timestamps.

| Evidence | MVP | Security Patch |
|---|---|---|
| Live Kiro turns, prompts, replies and command output | [Kiro transcript](mvp-kiro.md) · [Revised intent](mvp-live-artifacts/intent-statement.md) · [Status](mvp-live-status.txt) | [Kiro transcript](security-patch-kiro.md) · [Revised API record](security-patch-live-artifacts/api-documentation.md) · [Status](security-patch-live-status.txt) |
| Scripted route and revision, actual engine | [Milestones](mvp-engine-milestones.txt) · [Trace](mvp-engine-trace.txt) · [Passing run](mvp-engine-capture.txt) | [Milestones](security-patch-engine-milestones.txt) · [Trace](security-patch-engine-trace.txt) · [Passing run](security-patch-engine-capture.txt) |
| Local implementation and test output | [Source](../reference/mvp/) · [Node run](mvp-reference-test.txt) · [Server coverage](mvp-reference-coverage.txt) | [Source](../reference/security-patch/) · [Passing candidate](security-patch-reference-test.txt) · [Failing baseline replay](security-patch-regression-red.txt) · [Patch diff](security-patch-reference.diff) |
| Local smoke checks | [Browser capture](mvp-browser.txt) · [Screenshot](mvp-browser-history.png) | [Observed Kiro lab baseline](security-patch-live-baseline.txt) · [Candidate and baseline worktree](security-patch-rollback.txt) |

- [Setup and chat check](setup-verification.txt)
- [MVP project setup](mvp-setup.txt) · [Manual setup command check](mvp-copy-paste-setup.txt)
- [Security Patch project setup and baseline tests](security-patch-setup.txt)
- [Official engine profile tests](upstream-engine-modern-bun.txt). The Security Patch run finished with 234 tool calls and 21 scripted person turns. MVP finished with 677 calls and 70 scripted person turns.

The upstream checkout is `00b1e0643dc0941570426d33b13ff68abfce81fb`. The first attempt to run its integration suite needed the generated Claude projection. The installed Bun 1.3.11 failed to package that projection. The successful packaging retry used Bun 1.4.5 installed into an isolated temporary directory. This source-checkout build issue is separate from setting up the installed `aidlc` CLI for the workshops. [Initial test](upstream-engine-test.txt) · [Packaging attempt](upstream-engine-retry.txt)

## Live stopping points

Both live Kiro runs completed a Request Changes and approval cycle. MVP approved Intent Capture, then opened Feasibility & Constraints. Security Patch approved Reverse Engineering after a manually measured baseline, then opened Requirements Analysis. The later stages were verified through the official engine tests and the separate application checks. You can continue either live intent by opening Kiro in `workshop-runs/mvp` or `workshop-runs/security-patch` and entering `/aidlc`.

## Full engine route and revision exercise

The workshop-context driver sends each scenario brief and makes one scripted Request Changes turn at Requirements Analysis. It edits the requirement fixture, reruns review where required, reopens the gate, approves, and asserts both final state and audit provenance. MVP reached `done` in 693 engine and hook calls. Security Patch reached `done` in 249 calls. The upstream stand-ins build TypeScript fixtures to exercise the workflow. The generated plan, test strategy and deployment records in these directories belong to those fixtures. The smoke checks above contain the real local application results.

- MVP [revised requirements](mvp-engine-artifacts/inception/requirements-analysis/requirements.md) · [Bolt plan](mvp-engine-artifacts/inception/delivery-planning/bolt-plan.md) · [Code plan](mvp-engine-artifacts/construction/task-timer/code-generation/code-generation-plan.md) · [Test plan](mvp-engine-artifacts/construction/task-timer/code-generation/unit-test-instructions.md) · [Final state](mvp-engine-artifacts/aidlc-state.md)
- Security Patch [revised requirements](security-patch-engine-artifacts/inception/requirements-analysis/requirements.md) · [Verification fixture](security-patch-engine-artifacts/construction/build-and-test/test-results.md) · [Final state](security-patch-engine-artifacts/aidlc-state.md)

For reproduction, enter the cloned checkout, use Bun 1.4.5, then run the commands below. The driver uses the upstream model-free test harness and writes to the adjacent `workshop-runs/captures` directory. [Capture test source](engine-capture.test.ts.txt)

```bash
bun install --frozen-lockfile
bun scripts/package.ts
bun test tests/integration/t-scope-run-mvp.test.ts tests/integration/t-scope-run-security-patch.test.ts
cp ../workshop-runs/captures/engine-capture.test.ts.txt tests/integration/merchante-workshop-capture.test.ts
MERCHANTE_CAPTURE_PROFILE=mvp bun test tests/integration/merchante-workshop-capture.test.ts
MERCHANTE_CAPTURE_PROFILE=security-patch bun test tests/integration/merchante-workshop-capture.test.ts
```

## Research notes

Bangkok slide 8 reads the stage sets from `assets/deck.js`. It counts Initialization (0.1–0.3) in both totals. Its MVP set is `1.1 1.3 1.4 1.6 2.1–2.9 3.1–3.7` after setup. Security Patch is `2.1 2.3 3.2 3.5 3.6 4.1 4.3`. Current guide and runtime distinguish static membership from conditional skips. Bangkok’s gate loop, vertical walking skeleton and team claim/worktree mechanics appear on slides 13, 29, 34 and 35 respectively. [Bangkok README](../../../v2-workflow-presentation%202/README.md) · [Bangkok DESIGN](../../../v2-workflow-presentation%202/DESIGN.md) · [Stage board source](../../../v2-workflow-presentation%202/assets/deck.js)

The organization catalog included OWASP documentation, security research, agent-framework examples and training projects. A tiny Express status fixture was selected to keep the defensive work focused on stable HTTP contracts and two response-header controls. [GitHub catalog API](https://api.github.com/orgs/genai-security-project/repos?per_page=50)
