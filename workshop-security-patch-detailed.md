# AI-DLC lab: Security Patch profile

[All labs and setup](README.md)

## 1. Overview · 5 minutes

You will patch a small Express status app: send `X-Content-Type-Options: nosniff` on every response and stop sending `X-Powered-By`. `nosniff` tells browsers to respect the declared media type. Removing `X-Powered-By` stops the app advertising its framework. `GET /health` and `GET /about` must keep working exactly as before. You then rehearse a release and a rollback on your own machine.

You can finish this lab alone using only this page. Everything runs on `127.0.0.1` with synthetic data. There is no deployment, and you need no cloud account.

**Allow 3 hours.** The Kiro part took 41 minutes from kickoff to finish in our test run, but the tester answered every prompt at once. The rest is your reading, review and rework time. No first-time participant has been timed yet, so treat these figures as estimates.

| Part | Time |
|---|---:|
| Overview and roles | 10 min |
| Preflight | 10 min |
| Phase 0 Initialization (0.1 to 0.3) | 15 min |
| Phase 1 Ideation, skipped by this profile | 0 min |
| Phase 2 Inception (2.1 Reverse Engineering, 2.3 Requirements Analysis) | 45 min |
| Phase 3 Construction (3.2 NFR Requirements, 3.5 Code Generation, 3.6 Build and Test) | 45 min |
| Phase 4 Operation (4.1 Deployment Pipeline, 4.3 Deployment Execution, both skipped) and rehearsal | 20 min |
| Worksheet, self-check and next steps | 15 min |
| Reserve for recovery | 20 min |
| **Total** | **180 min** |

Installing tools or getting account access is not included. Our runs used about 185 to 245 Kiro credits each. Each extra round of changes adds to that, so check your allowance first and keep some in reserve. Estimated cost: about $7 to $10 at $0.04 per extra credit ([Kiro pricing](https://kiro.dev/pricing/), checked 30 December 2026); credits included in your plan cost nothing extra. Compare your results with the [sample run](sample-runs/security-patch/README.md).

**Terms.** *NFR*: non-functional requirement, such as a security or compatibility rule. *CD*: continuous deployment, the automation that ships a build. *Gate*: a point where Kiro stops for your approval. *Baseline*: the app before your change. *Candidate*: the app after it.

### Header policy for this lab

This is the policy you will hold Kiro to. It settles what "app-wide" means.

| Response | `nosniff` | `X-Powered-By` | How it is checked |
|---|---|---|---|
| `GET /health`, `GET /about` (200) | Required | Must be absent | Tests and `curl` |
| Unknown path (404) | Required | Must be absent | Tests and `curl` |
| Error in a handler (500) | Required | Must be absent | Tests, using a failing route that exists only in the test |
| `HEAD`, `OPTIONS`, other methods | Covered by the same setup | Covered by the same setup | Not tested individually |
| Malformed requests rejected by Node before Express runs (400) | Out of scope | Out of scope | Not tested |

Express already sends `nosniff` on its own 404 and 500 pages, so on those two only `X-Powered-By` is missing its fix. The default 500 page also shows a stack trace unless `NODE_ENV=production`. That is a known risk outside this ticket, which covers headers only.

## 2. Roles · 5 minutes

| Decision | Software engineer (SE) | QA engineer |
|---|---|---|
| Existing behavior | Records the baseline commit and measures the headers. | Confirms both routes' status, media type and body. |
| Requirements | Proposes the smallest app-wide change. | Requires exact, separately testable header checks. |
| Implementation | Reviews the code plan and the diff. | Runs the suite and the header check independently. |
| Release | Runs the skip, the rehearsal and the rollback. | Accepts or rejects the evidence. |

**Solo:** do the SE action, then the QA check, then type the reply yourself. **Paired:** the SE types in Kiro, and only after QA says the check passed.

## Preflight · 10 minutes

Open a terminal in the folder that holds this manual and run:

```bash
sh workshop-runs/fixtures/security-patch/preflight.sh
```

**Go** only if the last line is `GO: preflight passed`. A `WARN` line means your version differs from the tested one. You can continue, but wording may differ. If you see `STOP`, fix each `STOP` line and run it again:

| STOP line | What to do |
|---|---|
| A tool is not on PATH | Install it: [AI-DLC](https://github.com/awslabs/aidlc-workflows#quick-start), [Kiro CLI](https://kiro.dev/docs/cli/installation/), [Node.js 24+](https://nodejs.org/). Open a new terminal afterwards. |
| Kiro is not signed in | Run `kiro-cli login` and use the method your organization approved. For Identity Center use `kiro-cli login --license pro`; for a personal Builder ID use `--license free`. If the browser cannot open, add `--use-device-flow`. |
| `claude-opus-5.5` is not in your list | Your account lacks access to the tested model. Ask your Kiro administrator. No other model has been tested with this lab. |
| Port 3100 or 3101 is in use | Run `lsof -nP -iTCP:3100 -sTCP:LISTEN` to see which program holds it, and close it. |
| Less than 1 GB free | Free some disk space. A full disk stopped our test run partway. |

The full run used AI-DLC 2.11.4, Kiro CLI 3.14.0, Claude Opus 5.5, Node.js 26.13.1 and macOS. Kiro CLI can update itself: ours moved from 3.8.2 to 3.14.0 around its first interactive launch. If you must match AI-DLC exactly, `aidlc use 2.11.4` switches your whole machine, so check with your team first.

> **Workshop support:** if you are still stopped after one retry, open a [GitHub issue](https://github.com/kangks/aidlc-payments-labs/issues). Issues are public: never paste credentials, account details or confidential code. See [section 5](#5-when-something-goes-wrong) for what to send.

## 3. Walkthrough

### Phase 0 — Initialization · 15 minutes

Each checkpoint block ends with an `OK` or `FAILED` line. **If you see `FAILED`, stop there.** Fix the first error above it before you go on.

**Checkpoint 1: copy the app and record the baseline.** Run this from the manual folder.

```bash
MANUAL=$PWD
FIXTURE=$MANUAL/workshop-runs/fixtures/security-patch
LAB=$(mktemp -d /tmp/workshop-security-patch.XXXXXX) &&
EVID=$LAB-evidence && mkdir "$EVID" &&
cp "$FIXTURE/package.json" "$FIXTURE/server.cjs" "$FIXTURE/server.test.cjs" "$LAB/" &&
cp "$FIXTURE/npm-lock.fixture.json" "$LAB/package-lock.json" &&
cp "$FIXTURE/smoke.sh" "$FIXTURE/run-smoke.sh" "$FIXTURE/header-policy.check.cjs" "$EVID/" &&
cd "$LAB" &&
printf 'node_modules/\n' > .gitignore &&
git init -q -b main && git add . &&
git -c user.name='Workshop' -c user.email='workshop@example.invalid' commit -q -m 'Baseline status app' &&
BASELINE=$(git rev-parse HEAD) &&
printf 'LAB="%s"\nEVID="%s"\nBASELINE="%s"\n' "$LAB" "$EVID" "$BASELINE" > "$EVID/lab.env" &&
echo "CHECKPOINT 1 OK: baseline $BASELINE" &&
echo "In every new terminal run:  . $EVID/lab.env && cd \$LAB" ||
echo "CHECKPOINT 1 FAILED: fix the first error above"
```

Copy the `In every new terminal run:` line somewhere safe. It restores `LAB`, `EVID` and `BASELINE`, which every later block needs. `LAB` is the app. `EVID` is a separate folder for your evidence, so it never mixes with the patch.

**Checkpoint 2: install and test the baseline.**

```bash
cd "$LAB" && npm ci --no-audit --no-fund && npm test &&
echo "CHECKPOINT 2 OK: baseline tests pass" ||
echo "CHECKPOINT 2 FAILED: do not continue"
```

Expect `added 68 packages`, `pass 2` and `fail 0`.

**Checkpoint 3: measure the baseline.** The helper refuses a busy port, starts the app, checks three responses and stops the app.

```bash
if sh "$EVID/run-smoke.sh" "$LAB" 3100 baseline > "$EVID/baseline-smoke.txt" 2>&1
then cat "$EVID/baseline-smoke.txt"; echo "CHECKPOINT 3 OK: baseline measured"
else cat "$EVID/baseline-smoke.txt"; echo "CHECKPOINT 3 FAILED: do not continue"
fi
```

The last two lines must be `PASS: baseline contract on port 3100` and `CHECKPOINT 3 OK`. You should have measured this:

| Request | Status | Content-Type | `X-Powered-By` | `nosniff` |
|---|---|---|---|---|
| `GET /health` | 200 | `application/json; charset=utf-8` | `Express` | absent |
| `GET /about` | 200 | `text/html; charset=utf-8` | `Express` | absent |
| `GET /missing` | 404 | `text/html; charset=utf-8` | `Express` | present |

**Checkpoint 4: prove the check fails before the patch.** This runs ten assertions without changing the app.

```bash
LAB_APP_DIR=$LAB node --test "$EVID/header-policy.check.cjs" > "$EVID/header-policy-before.txt" 2>&1
grep -E '^ℹ (tests|pass|fail)' "$EVID/header-policy-before.txt"
if grep -q '^ℹ pass 4$' "$EVID/header-policy-before.txt" && grep -q '^ℹ fail 6$' "$EVID/header-policy-before.txt"
then echo "CHECKPOINT 4 OK: 6 checks fail before the patch, as expected"
else echo "CHECKPOINT 4 FAILED: expected 4 passes and 6 failures"
fi
```

Expect `tests 10`, `pass 4`, `fail 6` and `CHECKPOINT 4 OK`. **Failing is correct here.** The six failures are the missing protections: `X-Powered-By` on all four responses, and `nosniff` on `/health` and `/about`. The four passes are the two compatibility checks and `nosniff` on the 404 and 500 pages.

**Checkpoint 5: configure AI-DLC.**

```bash
cd "$LAB" && aidlc config --harness kiro --yes && aidlc doctor &&
echo "CHECKPOINT 5 OK: AI-DLC is configured" ||
echo "CHECKPOINT 5 FAILED: do not start Kiro"
```

Expect `0 problems`. Warnings are fine. In this lab ignore any advice to commit or push. This step also edits `.gitignore` and adds `.kiro/`, `aidlc/` and `AGENTS.md`, so those will show in `git status`.

**Start Kiro** in the same terminal:

```bash
kiro-cli chat --v3 --model claude-opus-5.5
```

Kiro asks `Trust this workspace?`. Check that the path is your lab folder, then choose **Trust, continue**. Now type this in the Kiro chat:

```text
/aidlc --doctor
```

Expect `0 problems`. Then paste the kickoff as one message:

```text
/aidlc security-patch Harden the existing status app locally. App-wide means every response Express sends, including 404 and error responses: each has X-Content-Type-Options: nosniff and no X-Powered-By. Preserve the status, media type and body of GET /health and GET /about. Add regression assertions for /health, /about, an unknown path and a 500 from a test-only failing route. Change only server.cjs and server.test.cjs, with no dependency changes. Local rehearsal only: there is no deployment target and no CD. Do not commit, push or use cloud credentials. Wait at each human decision.
```

Kiro works for several minutes at a time. `1 agent running` means it is busy, so wait. It needs you when it shows numbered choices or asks permission to use a tool.

**Tool permissions.** You may see requests such as running `node --test` or `git diff`, or editing `server.cjs` and `server.test.cjs`. Read each request first. Allow it once if it matches the current stage and stays inside the lab folder. We have not tested these prompts on a clean Kiro profile, so you may see more of them, or different wording, than we did. In our last run Kiro asked for none after we trusted the workspace, so do not rely on these prompts as a safety check.

**Three kinds of approval.** Do not mix them up:

| Prompt | What you are agreeing to |
|---|---|
| Trust this workspace, or a tool permission | Kiro may run things on your machine. Allow it once, for the lab folder only. |
| "Does this all look correct before I generate the artifact?" | Your answers were understood. Nothing is written yet. If the summary is right, reply `Looks correct`. |
| "Approval - … complete. How would you like to proceed?" | The stage's work is good. This is the gate. |

Kiro may also ask whether to keep one of your corrections for next time. Answer **No** in this lab.

### Phase 1 — Ideation · skipped

This profile skips Ideation because the ticket already says what to fix. If Kiro asks about market research or product ideas, type `/aidlc --status` and check that `Scope` is `security-patch`.

### Phase 2 — Inception · 45 minutes

#### Gate 2.1 Reverse Engineering

| | |
|---|---|
| **SE action** | Open `api-documentation.md` and `code-quality-assessment.md` in the folder on Kiro's `Review:` line. Compare them with `$EVID/baseline-smoke.txt`. |
| **QA check** | Two routes, one test file and no deployment setup are listed. Header values are **measured**, not worked out from code. The full baseline commit is recorded. |
| **Block if** | Either file does not say the headers were measured, or lacks the full baseline hash. Also block if a route is missing. |

**Request changes unless both files say the headers were measured and both contain the full baseline hash.** Kiro's wording varies, so judge the files, not its summary. Replace `<BASELINE>` with your hash (`echo $BASELINE`):

```text
Request Changes: record the headers as measured, not inferred from source. I ran the committed baseline <BASELINE> on loopback: GET /health 200 application/json; charset=utf-8, X-Powered-By: Express, no nosniff. GET /about 200 text/html; charset=utf-8, X-Powered-By: Express, no nosniff. GET /missing 404 text/html; charset=utf-8, X-Powered-By: Express, nosniff already present. Update api-documentation.md and code-quality-assessment.md with these measurements and the full baseline commit hash.
```

Recheck both files. When both pass that test, reply `Approve`.

#### Gate 2.3 Requirements Analysis

Choose **Guide me** when Kiro asks how you want to answer. Questions vary from run to run. Answer from the [header policy](#header-policy-for-this-lab). These came up in our runs:

| Question | Our answer | Reason |
|---|---|---|
| How should the error response be checked? | A failing route registered only in the test file. | It proves the 500 case without adding behavior to the app. |
| What should the 404 test pin besides the headers? | Also the media type. | The default page text belongs to Express. |
| How exact should the Content-Type check be? | The full measured value, including the charset. | The media type must stay exactly the same. |
| Should the 500 page body change? | No, only the headers. | The body is outside this ticket. |

| | |
|---|---|
| **SE action** | Read `requirements.md` and every review finding Kiro lists. |
| **QA check** | Each header is a separate, exact check on `/health`, `/about`, the 404 and the 500. Status, full media type and body are preserved. Only `server.cjs` and `server.test.cjs` change. |
| **Block if** | A response from the policy is missing, or a requirement about the header policy cannot be tested as written. |

**Worked example of a blocked gate.** Our reviewer raised one Major finding, R-01: the draft said *every* new check must fail before the patch. That is impossible, because the 404 page already sends `nosniff`.

| Step | What happened |
|---|---|
| Evidence | `baseline-smoke.txt` shows `nosniff` on the 404. The check at Checkpoint 4 passed 4 of 10. |
| Steering sent | `Request Changes: the checks that must fail before the patch are only no X-Powered-By on /health, /about, the unknown path and the 500 response, plus nosniff on /health and /about. All other checks are guards that pass before and after. Run the new tests before editing server.cjs.` |
| Recheck | The revised requirement FR3.5 lists exactly those six checks. The reviewer reported no open findings. |
| Decision | Approve |

**How to handle review findings.** Use this rule here and at gates 3.2 and 3.5:

| Finding | Reply |
|---|---|
| Major, or any severity if it affects the header policy | `Request Changes: fix <ID>. <what must change>` |
| Minor, with no effect on the policy | `Approve. Accept <ID> as a recorded risk because <reason>.` |

A finding *affects the policy* if a required header, response or preserved behavior would be wrong or unchecked. If any finding needs changes, send only `Request Changes`, and accept the Minors when the gate comes back.

Do not reply "Approve, but fix …". Kiro moves to the next stage at once and does not show the gate again. If you already did, open the file and check that the fix was made.

**If a finding says a requirement cannot be tested as written,** first ask whether the requirement is about the header policy: a required header, a listed response, or the preserved status, media type and body. If it is, request changes, even when the finding is Minor. The one exception is when you have run the check exactly as written, or can run it now: record the command and result in your worksheet, then accept the finding. If the requirement is about something else, such as performance or record-keeping, treat it as an ordinary Minor and accept it with your reason.

### Phase 3 — Construction · 45 minutes

This profile has one small change, so it skips design, splitting the work into units and delivery planning.

#### Gate 3.2 NFR Requirements

Kiro may ask how to set and remove the headers. Choose the options that match the policy: one app-level middleware placed before the routes for `nosniff`, and `app.disable('x-powered-by')`. In our run both were the first option, so the reply was:

```text
Q1: 1, Q2: 1
```

Questions and their order vary, so read the options before you copy this. When Kiro asks `Does this all look correct`, check the summary and reply `Looks correct`.

If Kiro asks what to put in the performance, scalability or other non-security documents, choose the option that means no change from the baseline.

If Kiro asks about stack traces on the error page, keep them as they are and record the risk. Changing the error body is outside this ticket.

Kiro may ask about test details instead. Keep the error output that the deliberate 500 prints during the tests, and check that the header equals exactly `nosniff`.

| | |
|---|---|
| **SE action** | Read `security-requirements.md` and `tech-stack-decisions.md`. |
| **QA check** | The header rules match the policy. No new dependency such as `helmet`. Accepted risks are written down. |
| **Block if** | The scope grew, a dependency was added, or a [review finding](#gate-23-requirements-analysis) needs changes. |

#### Gate 3.5 Code Generation: two approvals

You approve the **plan** before code is written, because changing a plan is cheap. You approve the **result** afterwards, because a good plan can still be built badly.

**First, the plan.** Kiro asks `Approve the code plan?`

| | |
|---|---|
| **SE action** | Open `code-generation-plan.md`. |
| **QA check** | It touches only `server.cjs` and `server.test.cjs`. It writes the tests first and runs them on the unpatched app. The header setup comes before all routes. |
| **Block if** | Any QA check fails. Kiro often plans the patch first. Reply `Request Changes: write the tests first and run them on the unpatched app before editing server.cjs.` Reopen the plan and check it again. |
| **Reply** | `Approve Plan`, once every check passes |

**Then, the result.** Before you answer, open a second terminal, run your saved `lab.env` line, and check the work yourself.

See exactly what changed since the baseline. This works whether the change is unstaged, staged or committed:

```bash
cd "$LAB"
git diff "$BASELINE" -- server.cjs server.test.cjs package.json package-lock.json > "$EVID/patch.diff"
cat "$EVID/patch.diff"
git diff --quiet "$BASELINE" -- package.json package-lock.json && echo "OK: dependencies unchanged" || echo "BLOCK: dependencies changed"
echo "candidate patch ID: $(git hash-object "$EVID/patch.diff")"
git status --short
```

The last command should list only `.gitignore`, `server.cjs`, `server.test.cjs`, `.kiro/`, `AGENTS.md` and `aidlc/`. Setup changed `.gitignore` and added the last three. Block the gate if any other file appears.

The candidate is not committed, so the patch ID identifies it. Write it in your worksheet. The change to `server.cjs` should be about this size:

```js
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});
```

Run the project's tests and then the same ten checks as before. The second command runs only if the first passes:

```bash
cd "$LAB" && npm test &&
LAB_APP_DIR=$LAB node --test "$EVID/header-policy.check.cjs" > "$EVID/header-policy-after.txt" 2>&1 &&
echo "CANDIDATE TESTS OK" || echo "CANDIDATE TESTS FAILED: request changes, do not start the server"
grep -E '^ℹ (tests|pass|fail)' "$EVID/header-policy-after.txt"
```

Expect `CANDIDATE TESTS OK`, then `tests 10`, `pass 10`, `fail 0`. An `Error:` stack trace from the deliberate 500 is normal as long as you see `fail 0`. Its wording varies.

Smoke-test the running candidate:

```bash
sh "$EVID/run-smoke.sh" "$LAB" 3100 hardened > "$EVID/candidate-smoke.txt"
cat "$EVID/candidate-smoke.txt"
```

The last line must be `PASS: hardened contract on port 3100`. To look at it yourself, run `npm test && npm start`, then `curl -sS -i http://127.0.0.1:3100/health` from another terminal, and stop the app with `Ctrl+C`. Check that the port is free first. If it is busy, this app still prints `Status lab at …` and exits, and your `curl` reaches some other program.

| | |
|---|---|
| **QA check** | Failed 6 of 10 before, passed 10 of 10 after. Smoke test passes. Dependencies unchanged. |
| **Block if** | Any check fails, a file outside the two agreed ones was changed by the patch, or a [review finding](#gate-23-requirements-analysis) needs changes. |
| **Reply** | `Approve`, or the [accept-as-risk reply](#gate-23-requirements-analysis) if Minors are open |

#### Gate 3.6 Build and Test

| | |
|---|---|
| **SE action** | Read `test-results.md` and `build-and-test-summary.md`. |
| **QA check** | The results are for the current code. If the code changed after your last check, rerun the three blocks above. |
| **Next** | **Do not approve yet.** Go to Phase 4 first. |

### Phase 4 — Operation · 20 minutes

Two deployment stages are still on the plan, but this lab has nowhere to deploy. You record that decision, then rehearse locally. The rehearsal is practice. It is not a deployment, and you must not record it as one.

#### Step 1: skip the deployment stages

With the Build and Test gate still open, the SE types in Kiro:

```text
/aidlc --skip deployment-pipeline,deployment-execution
```

Expect a reply like this:

```text
Skipped Deployment Pipeline and Deployment Execution. Either one can still be run on its own with ...
Build and Test is still waiting for your approval:
1. Approve - Complete workflow
```

The wording of option 1 varies, and it may no longer mention Deployment Pipeline. Do not rely on it. Type `/aidlc --status` to confirm the skip:

| Field | Before the skip | After the skip |
|---|---|---|
| `Completion` | `4/7 stages (57%)` | `4/5 stages (80%)` |
| `OPERATION` line | `░░ 0/2` | no longer shown |
| `Next Stage` | `Deployment Pipeline` | no longer shown |
| `Status` | Awaiting your approval on Build and Test | the same |

#### Step 2: rehearse the release and rollback

In the second terminal, confirm the candidate once more, then check out the baseline beside it and run it on its own port, 3101:

```bash
sh "$EVID/run-smoke.sh" "$LAB" 3100 hardened | tail -1
git -C "$LAB" worktree add --detach "$EVID/rollback-baseline" "$BASELINE" &&
(cd "$EVID/rollback-baseline" && npm ci --no-audit --no-fund && npm test) &&
sh "$EVID/run-smoke.sh" "$EVID/rollback-baseline" 3101 baseline > "$EVID/rollback-smoke.txt" &&
echo "ROLLBACK REHEARSAL OK" || echo "ROLLBACK REHEARSAL FAILED"
```

Expect `PASS: hardened contract on port 3100` and `ROLLBACK REHEARSAL OK`. Read `$EVID/rollback-smoke.txt`: both routes work, and `X-Powered-By: Express` is back. **A rollback restores service but removes the fix.** In a real incident, that needs its own approval.

Remove the rollback copy. Your candidate is untouched:

```bash
git -C "$LAB" worktree remove "$EVID/rollback-baseline" && git -C "$LAB" worktree list
```

Expect one line, for your lab folder.

| | |
|---|---|
| **QA check** | Candidate passes on 3100, baseline passes on 3101, and both are in `$EVID`. The skip reason is written in the worksheet. |
| **Reply in Kiro** | `Approve` |

#### Step 3: confirm the finish

Type `/aidlc --status`. The lab is complete when you see:

```text
Phase:          CONSTRUCTION
Current Stage:  Build and Test (3.6)
Status:         Completed
Completion:     5/5 stages (100%)
```

`Phase: CONSTRUCTION` is correct, because Build and Test became the last stage.

Type `/quit` to close Kiro. Your files stay in place.

#### If the skip does not go as planned

All of these except the last row were run on AI-DLC 2.11.4.

| What you see | What to do | Final status you may record |
|---|---|---|
| `… is not a stage` | A name is mistyped, and **nothing** was skipped. Copy the command above again. | As in step 3 |
| You approved before skipping, and Deployment Pipeline has started | Type the same skip command now. It skips the open stage and finishes. | `Status: Completed (Deployment Pipeline skipped)`, `5/5 stages (100%)` |
| You let Deployment Pipeline run, or Kiro asks about a target | Reply: `There is no deployment target and no CD in this repository. Report this stage as skipped for that reason.` In our run Kiro skipped both stages from the kickoff text without asking. | `Status: Completed (Deployment Execution skipped)`, `5/5 stages (100%)` |
| `… is already skipped. The plan is unchanged.` | Nothing. It worked earlier. | As in step 3 |
| `--skip` is refused or not recognized for any other reason. **Not tested**: we had no version that refuses it. | Try the row above. If the stage still will not skip, stop. Do not approve a deployment that did not happen, and never edit `aidlc-state.md`. Finish the rehearsal and contact support. | `Operation not completed: skip unsupported on <version>. Local rehearsal passed.` |

If a stage asks for a service, account or credentials, do not supply them.

## 4. Decision worksheet · 8 minutes

Copy this and fill it in:

```text
Ticket, intent and baseline commit:
Candidate patch ID and files changed:
Existing contract:
Requirement -> test -> before -> after:
Change requested, why, and result:
Gate decisions, reviewer and accepted risks:
Release target or skip reason:
Smoke results, rollback trigger and rollback impact:
Final AI-DLC status:
```

**Filled example, from our run**

| Field | Recorded |
|---|---|
| Intent and baseline | `261229-status-header-hardening`, baseline `4730f42` |
| Files changed | `server.cjs` (+5 lines), `server.test.cjs`. Dependencies unchanged. |
| Existing contract | `/health` 200 JSON, `/about` 200 HTML, bodies unchanged |
| Change requested | At 2.3: "every check must fail first" was impossible (R-01). Revised to six named checks, then approved. |
| Accepted risks | Default 500 page shows a stack trace. An Express sub-app mounted later must disable `X-Powered-By` itself. |

**Filled example: requirement to test**

| Requirement | Test | Before | After |
|---|---|---|---|
| No `X-Powered-By` on `/health`, `/about`, 404 and 500 | `no X-Powered-By: …`, four checks | 0 of 4 pass | 4 of 4 pass |
| `nosniff` on `/health` and `/about` | `nosniff: 200 …`, two checks | 0 of 2 pass | 2 of 2 pass |
| `nosniff` on 404 and 500 | `nosniff: 404 …` and `nosniff: 500 …` | 2 of 2 pass | 2 of 2 pass |
| Routes keep status, media type and body | `compatibility: …`, two checks | 2 of 2 pass | 2 of 2 pass |

**Filled example: release and rollback**

| Field | Recorded |
|---|---|
| Release decision | 4.1 and 4.3 skipped with `/aidlc --skip`. Reason: no deployment target and no CD in this repository. |
| Candidate smoke | Port 3100, `PASS: hardened contract` |
| Rollback trigger | `/health` or `/about` changes status, media type or body |
| Rollback rehearsal | Baseline `4730f42` on port 3101, `PASS: baseline contract` |
| Rollback impact | Service restored, header fix lost. Needs separate approval in a real incident. |
| Final status | `Completed`, `5/5 stages (100%)`. Nothing was deployed. |

**QA sign-off**

- [ ] Baseline commit and measured headers are recorded.
- [ ] Requirements cover 200, 404 and 500 responses and preserved behavior.
- [ ] The code plan and the result were approved separately.
- [ ] `header-policy-before.txt` shows 6 failures, and `header-policy-after.txt` shows none.
- [ ] `patch.diff` was made against the baseline commit.
- [ ] Skip reason, both smoke results and rollback impact are recorded.
- [ ] Final status is one of those listed in Phase 4.

Your evidence is in `$EVID`. Kiro's records are in `$LAB/aidlc/spaces/default/intents/`. Both are under `/tmp`, which your computer may clear, so copy what you want to keep.

## 5. When something goes wrong

**Before you retry anything:** type `/aidlc --status` to see where you are, and run `git diff "$BASELINE" -- server.cjs server.test.cjs` to see what was written. Retry **once**. If it fails the same way, escalate.

| Symptom | Check | Retry or resume | Escalate if |
|---|---|---|---|
| `Not logged in` | `kiro-cli whoami` | `kiro-cli login`, then start Kiro again | Your organization's sign-in is refused |
| Model unavailable | `kiro-cli chat --v3 --list-models --format plain` | Restart Kiro with the tested model | It is not in your list |
| API error, rate limit or quota message † | The message's wait time, and your remaining credits | Wait that long, then type `/aidlc` once | It returns after one retry, or your credits are used up |
| You chose **Don't trust**: `Kiro exited without loading this folder` | The path is your lab folder | Start Kiro again and choose **Trust, continue** | Company policy blocks trust |
| `Kiro is not running AI-DLC's hooks in this folder` † | You started Kiro inside `$LAB` | Quit, run `cd "$LAB"`, start Kiro again and trust the folder | It repeats |
| A tool permission was denied † | What the command does | If it is safe and inside the lab, type `/aidlc` and allow it once. Otherwise, run it yourself and paste the real output. | Policy blocks it |
| Kiro closed or the terminal was lost | `cd "$LAB"`, then `aidlc doctor` | Start Kiro and type `/aidlc`. It returned to the same open gate in our run. | The stage is wrong or missing |
| Interrupted while writing files † | `git diff` as above | Type `/aidlc` and let Kiro finish. Rerun all checks before you approve. | The diff has changes you cannot explain |
| `No space left on device` | `df -h /tmp` | Free space, then check status and rerun your last check. Our session survived this. | Files are damaged |
| `npm ci` fails with `EUSAGE` | `ls "$LAB/package-lock.json"` | Repeat Checkpoint 1 in a new folder | |
| `npm ci` cannot reach the registry † | `npm ping` | Connect to the network or VPN your team requires | Your company uses a private registry |
| `FAIL: port … is already in use` | `lsof -nP -iTCP:3100 -sTCP:LISTEN` | Close that program, or use another free port in the command | |
| Tests pass but the headers look wrong | Rerun `run-smoke.sh`, which checks the port | Request changes with the failing output | |
| `LAB`, `EVID` or `BASELINE` is empty | `echo "$LAB"` | Run your saved `lab.env` line | |
| Wrong profile, or "new project" | `/aidlc --status` shows `security-patch` and `existing code` | Start again from Checkpoint 1 | |

† Standard advice. We did not reproduce this one.

**When you escalate,** send the stage, the exact error text, the `aidlc --version` and `kiro-cli --version` output, and what you already tried. Remove usernames, home folder paths, email addresses, device codes and tokens. Open a [GitHub issue](https://github.com/kangks/aidlc-payments-labs/issues). Issues are public: never paste credentials, account details or confidential code.

## 6. Self-check · 5 minutes

1. **Why record a passing baseline?** It proves the routes worked before your change, and it is the version you roll back to.
2. **Why should some checks fail before the patch?** A check that never fails cannot show that the patch did anything.
3. **Why did only 6 of 10 fail?** Express already sends `nosniff` on its own 404 and 500 pages, and the routes already worked.
4. **Why compare with the baseline commit?** Plain `git diff` shows nothing once a change is staged or committed.
5. **Was anything deployed?** No. The rehearsal proves the steps on your machine. A real deployment records the revision, an approved target and its smoke results.

## 7. Next steps · 2 minutes

**Handoff exercise.** Take one real, scoped security ticket. Write down the profile you would use, the QA gate that matters most, who owns the evidence, and the links you would put in the pull request: intent, requirement, before and after results, diff and rollback decision. Real changes use your team's CI and release approval, not the skip in this lab.

[Quick reference](workshop-quick-reference.md) · [Workflow profiles](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/workflow-profiles.md) · [Phases and stages](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/04-phases-and-stages.md) · [AI-DLC commands](https://awslabs.github.io/aidlc-workflows/guide/12-cli-commands/)

## Execution evidence

The expected outputs on this page come from a live Kiro run that reached `Status: Completed`. An AI test operator typed the learner's replies. The kickoff on this page now also names the 500 test; in that run it was added at gate 2.3 instead.

Later, another AI agent followed this page as a learner and reached `Status: Completed` with about 185 credits. A second agent rechecked the result. Two wording fixes were made after that run. No command or reply changed.

A later run by another AI agent followed the published page to `Status: Completed`, 5 of 5 stages, with about 244 credits and 47 minutes from kickoff to finish. A second agent rechecked it. Text fixes were made after that run. No command or reply changed.

- [Gate record, final status and all three finishes](workshop-runs/captures/security-patch-live-finish.md)
- [Before and after checks, candidate and rollback responses](workshop-runs/captures/security-patch-live-checks.txt)
- [The patch Kiro wrote](workshop-runs/captures/security-patch-live-patch.diff)
- [Reference patch](workshop-runs/reference/security-patch/server.cjs), if you want to compare
- [Earlier captures](docs/history/README.md), from older versions of this lab
