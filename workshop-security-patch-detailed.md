# client AI-DLC Workshop 2 — Security Patch profile

## 1. Overview · 10 minutes

Patch an existing Express status app. Set `X-Content-Type-Options: nosniff` and disable the `X-Powered-By` framework header. Keep `GET /health` and `GET /about` compatible. Prove the change with a defensive regression and rehearse release and rollback on loopback. This is a synthetic header-hardening ticket. The baseline is a checked-in fixture with an established API and test suite. The headers address different concerns: `nosniff` instructs clients to respect the declared media type, and disabling `X-Powered-By` reduces framework disclosure.

Allow **2 hours 45 minutes**. You need Git 2.28+, Node.js 24 or later and npm, a POSIX-compatible shell, AI-DLC, signed-in Kiro CLI v3 with model access, and internet for the assistant and initial dependency install. The app and verification run locally with synthetic responses. No AWS console access is required. The captures started on AI-DLC 2.11.4 and Kiro CLI 3.5.0. A later version check reported Kiro CLI 3.8.2. The OWASP organization catalog was inspected during scenario selection. The small Express fixture provides a stable baseline and a reviewable diff. [OWASP GenAI Security Project](https://github.com/genai-security-project) · [Baseline files](workshop-runs/fixtures/security-patch/)

| Phase | Time | Included stages |
|---|---:|---|
| 0 Initialization | 25 min | 0.1 Workspace Scaffold, 0.2 Workspace Detection, 0.3 State Initialization |
| 1 Ideation | 5 min | Skipped by the profile. |
| 2 Inception | 35 min | 2.1 Reverse Engineering, 2.3 Requirements Analysis |
| 3 Construction | 45 min | 3.2 NFR Requirements, 3.5 Code Generation, 3.6 Build and Test |
| 4 Operation | 20 min | 4.1 Deployment Pipeline and 4.3 Deployment Execution, both conditional. |
| Worksheets, self-check and next steps | 15 min | Save the record and explain the release decision. |

The board counts 10 stages including setup. The guide counts seven after setup. Check applicability and skip reasons in your own run. [Workflow Profiles](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/workflow-profiles.md) · [Bangkok stage board](../v2-workflow-presentation%202/index.html#8)

## Prerequisites Check · 5 minutes

**STOP — Complete this check before starting Phase 0.**

Run these commands in your terminal:

```bash
# Required versions
node --version        # Need: v24.0.0 or later
npm --version         # Any recent version  
git --version         # Need: 2.28 or later
curl --version        # Any recent version
kiro-cli --version    # Need: 3.5.0 or later
aidlc --version       # Need: 2.11.4 or later

# Required access
kiro-cli whoami       # Confirm signed in
# Should show your user, not "signed out"
```

**Stop/Go Decision:**

✅ **GO** if:
- All six tools are present
- Versions meet minimums
- `kiro-cli whoami` shows your user (signed in)

❌ **STOP** if:
- Any tool is missing or version too old → Install from [AI-DLC install guide](https://github.com/awslabs/aidlc-workflows#quick-start) and [Kiro installation](https://kiro.dev/docs/cli/installation/)
- Not signed in to Kiro → Run `kiro-cli login` and use your organization's sign-in method

**Interactive Session Required:**

⚠️ This workshop requires **2-3 hours of interactive Kiro CLI session** with human decision-making at 7 approval gates. It cannot be fully automated. Plan uninterrupted time.

**Workshop Context:**

This lab patches a fixture Express app locally. No AWS console access or credentials needed. The app binds to loopback (127.0.0.1) only.

---

## 2. Roles and perspectives · 5 minutes

| Decision | Software engineer | QA engineer |
|---|---|---|
| Existing behavior | Name the baseline revision, inspect the entry point and identify boundaries. | Run existing tests and confirm both routes, their status, media type and bodies. |
| Remediation contract | Propose the smallest app-wide change and an isolated regression. | Require exact header assertions and compatibility checks. Ask how failures tell you what regressed. |
| Implementation | Review the code plan, scope the diff and connect implementation to requirements. | Inspect before/after evidence and independently run the complete suite. |
| Release | Identify release scope, target, health checks and rollback inputs. | Review exact candidate revision, results, rollback trigger, release authority and operational evidence. |

If solo, make both reviews at each gate. For a real client patch, use the team's approved issue, current release process and permission model. The lab approval records a review of this exercise and its evidence.

## 3. Phase-by-phase walkthrough

### Phase 0 — Initialization · 25 minutes

Open a terminal in the directory containing this manual. Copy the baseline to a fresh Git repository. This establishes the existing interface and gives you a known rollback source.

```bash
fixture="$PWD/workshop-runs/fixtures/security-patch"
lab=$(mktemp -d "${TMPDIR:-/tmp}/merchante-security-patch.XXXXXX")
cp "$fixture"/package*.json "$fixture"/server*.cjs "$lab/"
cd "$lab"
pwd
git init -b main
printf 'node_modules/\n' > .gitignore
git add .
git -c user.name='Workshop' -c user.email='workshop@example.invalid' commit -m 'Baseline status app'
git rev-parse HEAD
npm ci --no-audit --no-fund
npm test
kiro-cli --version
aidlc --version
aidlc config --harness kiro --yes
aidlc doctor
kiro-cli chat --v3 --model claude-opus-5.5
```

The baseline consists of `server.cjs`, `server.test.cjs`, `package.json` and the lockfile. It exports the Express app for its tests and binds `127.0.0.1:3100` when started directly. `GET /health` delivers HTTP 200 and `{"status":"ok"}`. `GET /about` delivers HTTP 200 and the existing HTML. Tests use an ephemeral port and cover the two existing contracts. The baseline setup produced this output.

```text
added 68 packages in 740ms
✔ health preserves status and JSON (37.313292ms)
✔ about preserves status and HTML (4.371792ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

If Kiro reports that you are signed out, run `kiro-cli login` and use your organization’s sign-in method. Open Kiro again and trust the known lab folder when asked. Run both lines below in Kiro chat.

```text
/aidlc --doctor
```

```text
/aidlc security-patch Harden the existing client status app locally. Set X-Content-Type-Options to nosniff app-wide and remove the X-Powered-By header. Preserve /health and /about contracts and add defensive header regression assertions. No dependency changes. Local rehearsed deployment and rollback only. Use this lab directory and loopback. Wait at each real human decision.
```

`/aidlc --status` should show the Security Patch profile, a brownfield workspace and Reverse Engineering first. From a second terminal, `cd` to the path printed by `pwd` and run `find aidlc/spaces -name aidlc-state.md -print`. The state, audit and stage outputs live in the intent record directory. Initialization has no stage approval. If the workspace appears greenfield, confirm you copied the fixture into the current project before invoking `/aidlc`.

### Phase 1 — Ideation · 5 minutes

Ideation is outside this profile. If the run asks for intent discovery, check the active profile and intent with `/aidlc --status`. The work starts with the existing behavior and a known remediation. This keeps the first formal review tied to what actually runs.

### Phase 2 — Inception · 35 minutes

Review the current source and turn the remediation into a checkable contract. Request changes if an artifact relies on an unverified baseline, leaves a required route out, or expands the patch without a reason.

| Stage | Sample question and response | QA approval evidence |
|---|---|---|
| 2.1 Reverse Engineering | “Which repo and runtime?” This one committed repository, Node.js 24 or later, Express, two routes, coverage in `server.test.cjs`. “What release infrastructure exists?” No configured deploy environment or CD for this fixture. | Compare the inventory to the checked-in files. Verify tests, API response contracts and the lack of deployment config. Inspect the artifact location shown by Kiro. |
| 2.3 Requirements Analysis | “What counts as patched?” `/health` and `/about` return `X-Content-Type-Options: nosniff`, omit `X-Powered-By`, and retain existing 200, media type and body behavior. Keep the lockfile and path behavior stable. | Demand individually testable criteria, traceable evidence and boundaries. Look for tests on both the JSON and HTML paths. |

In the live 2.1 run, Kiro said, “Setting up the security-patch workflow for this: 7 stages, 7 approval gates.” It produced nine knowledge-base files in `aidlc/spaces/default/codekb/security-patch/`, including `api-documentation.md` and `code-quality-assessment.md`. The developer scan identified a header coverage gap. The engineer chose **Request Changes** and requested measured baseline status, media type and header evidence on `/health` and `/about`, linked to the baseline revision. This makes the baseline review reproducible. Kiro’s headless tool permission prompt did not resolve, so the engineer ran the two GET checks in a second terminal, stopped the app and supplied the measured output. The engineer answered **No** to keeping that correction as a standing rule, then **Approve** at the revised gate once the two measurements and baseline revision were visible. [Baseline measurement](workshop-runs/captures/security-patch-live-baseline.txt) · [Revised API record](workshop-runs/captures/security-patch-live-artifacts/api-documentation.md) · [Live Kiro transcript](workshop-runs/captures/security-patch-kiro.md)

At the requirements gate, choose **Request Changes** when the draft omits an acceptance condition. Suggested wording if coverage is missing: “Revise acceptance criteria to assert both header conditions on `/health` and `/about` separately and preserve each existing response body and media type.” Check the revised file, then approve with a reason. Save the initial gate, feedback, revision and new approval. A scope change at the gate affects the tests and release checks people will rely on later.

### Phase 3 — Construction · 45 minutes

| Stage | Decision and output | QA gate evidence |
|---|---|---|
| 3.2 NFR Requirements | Capture exact mandatory header values, app-wide application and preserved endpoint contract. | Requirements → NFR → route assertions. Confirm it is scoped to this application. |
| 3.5 Code Generation | Approve a scoped plan. Configure Express to disable its framework header, set `nosniff` before route handlers, and update automated checks. | Plan approval, diff limited to agreed code/tests, reproducible baseline/candidate outcomes. |
| 3.6 Build and Test | Run the suite and record which checks prove hardening and compatibility. | Require successful post-patch results and reviewed test scope. Check any failure was resolved and rerun against the latest candidate. |

The profile omits Unit decomposition and Delivery Planning. It runs the focused no-Unit construction path with skeleton off. There is no Unit to claim in this solo lab. Keep the Code Generation plan decision and final test approval distinct.

Run a verification pass from the project terminal.

```bash
git diff -- server.cjs server.test.cjs package.json package-lock.json
npm test
npm start
```

Check both routes from a second terminal.

```bash
curl -fsS -i http://127.0.0.1:3100/health
curl -fsS -i http://127.0.0.1:3100/about
```

Check for HTTP 200, the existing content types and bodies, `X-Content-Type-Options: nosniff` and no `X-Powered-By` response header. HTTP header names are case-insensitive. Preserve the complete output. Then stop the server with `Ctrl+C`. If 3100 is already in use, start `PORT=3101 npm start` and update both URLs. Review why these checks confirm the patch and record the candidate revision or diff.

The independent reference run reported `tests 4`, `pass 4`, `fail 0`. Replaying those same tests on the original `server.cjs` produced two passing compatibility tests and two failing header checks. From the manual directory use `cd workshop-runs/reference/security-patch`, then `npm ci --no-audit --no-fund`, `npm test` and `npm start` to compare the candidate. [Reference patch](workshop-runs/reference/security-patch/server.cjs) · [Baseline regression replay](workshop-runs/captures/security-patch-regression-red.txt) · [Candidate run](workshop-runs/captures/security-patch-reference-test.txt)

### Phase 4 — Operation · 20 minutes

| Stage | Local decision | QA checkpoint |
|---|---|---|
| 4.1 Deployment Pipeline | State that the fixture has no CD configuration or deployable environment. Ask the agent to report the conditional skip if the stage has no applicable deployment pipeline. | Look for a specific reason grounded in the repo. For real work, review approved target, smoke checks, rollback steps and release ownership. |
| 4.3 Deployment Execution | State that no approved external target exists. If the runtime skips, perform the local rehearsal below separately and label it as rehearsal evidence. | Keep the actual runtime skip or decision tied to this intent. Capture the tested local candidate and baseline. |

On a runtime that supports in-flight stage changes, use `/aidlc --skip deployment-pipeline,deployment-execution` if both deployment stages are still ahead and the local-only lab has no applicable target. If 4.1 already resolved, name only `deployment-execution`. Record the route change and review final status. [Command reference](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/12-cli-commands.md#creating-a-workflow-with-its-own-stage-changes---skip--add)

Rehearse release by starting the candidate and running both smoke checks above. Rehearse rollback with a separate Git worktree to preserve the candidate checkout.

```bash
baseline=$(git rev-list --max-parents=0 HEAD)
rollback_parent=$(mktemp -d "${TMPDIR:-/tmp}/merchante-rollback.XXXXXX")
git worktree add --detach "$rollback_parent/baseline" "$baseline"
(cd "$rollback_parent/baseline" && npm ci --no-audit --no-fund && npm test)
(cd "$rollback_parent/baseline" && PORT=3101 npm start)
```

Check both routes at port 3101 from the second terminal and stop the rollback server. From the main lab, remove the temporary checkout using `git worktree remove "$rollback_parent/baseline"` after the exercise. Record that reverting to this baseline restores service behavior while also reverting the header fix. In a real security incident, an unsecured rollback may need separate approval and mitigation. The rehearsal proves you know which revision to restore and how to check it. The smoke output shows `X-Content-Type-Options: nosniff` on both candidate responses and `X-Powered-By: Express` on both baseline responses. Both versions returned their expected 200 status, media types and bodies. [Captured candidate and rollback responses](workshop-runs/captures/security-patch-rollback.txt)

**Save rehearsal evidence:**

```bash
# From the main lab directory, save your verification results
cat > operation-rehearsal.txt <<'EOF'
Candidate deployment (port 3100):
  GET /health: HTTP 200, nosniff present, X-Powered-By absent ✅
  GET /about: HTTP 200, nosniff present, X-Powered-By absent ✅
  
Baseline rollback (port 3101):
  GET /health: HTTP 200, nosniff absent, X-Powered-By: Express ⚠️
  GET /about: HTTP 200, nosniff absent, X-Powered-By: Express ⚠️
  
Rollback restores service but reverts security fix (expected).
EOF
```

---

### Phase 4 Completion ✅

**Expected behavior for local-only lab:**
- Stage 4.1 Deployment Pipeline: Conditionally skips (no CI/CD configuration found)
- Stage 4.3 Deployment Execution: Conditionally skips (no deployment target exists)

**Completion checklist:**

- [ ] Both deployment stages show skip decision in `/aidlc --status`
- [ ] Candidate verification completed (curl shows hardened headers)
- [ ] Baseline rollback rehearsal completed (curl shows original headers)
- [ ] Rehearsal evidence saved to `operation-rehearsal.txt`

**To confirm Phase 4 completion:**

```bash
/aidlc --status
# Should show one of:
# - Phase: OPERATION, Status: Completed
# - "workflow complete" (if Operation is terminal stage for this profile)
```

✅ **Phase 4 Complete:** Both deployment stages conditionally skipped (expected for local lab). Deployment rehearsal documented in operation-rehearsal.txt. Ready for decision worksheets.

**What you accomplished:**
- Verified patched app works with security headers
- Practiced rollback to baseline
- Confirmed rollback preserves service availability (at cost of security)
- Documented evidence for QA review

**What's next:** Complete decision worksheets and self-check to reflect on the workflow.

---

## 4. Decision worksheets · 8 minutes

```text
Ticket, intent, stage and baseline revision:
Affected source and existing contract:
Remediation criteria and evidence IDs:
Compatibility criteria and evidence IDs:
Before → after commands and outcomes:
Change request, revised artifact and owner:
Gate decision, reviewer, rationale and residual risk:
Release target or skip reason, smoke check and rollback trigger:
```

| Lab decision | Evidence and rationale |
|---|---|
| Establish the baseline before AI-DLC setup | Git revision and existing two-test pass confirm the known-good route behavior. Preserving this reference makes a small security diff reviewable. |
| Apply the control centrally | Header checks on both routes validate the result across different media types. This avoids route-specific drift. |
| Use loopback rehearsal | Stage evidence records applicability. Candidate and baseline smoke checks establish the release procedure within the lab boundary. |

**Filled worksheet from the live run**

| Field | Recorded decision |
|---|---|
| Intent, stage and baseline | `261206-header-hardening`, 2.1 Reverse Engineering, `c84b849` |
| Existing contract | JSON health response and HTML about response, with an existing two-test passing baseline. |
| Change request | Measure the two routes with ordinary loopback GET requests. Record status, media types and actual header presence in the API and quality artifacts. |
| Gate decision | Approve after independently verifying the recorded measurements and source revision. |
| Rationale | QA needs observed evidence to distinguish the pre-patch state from framework defaults inferred during the scan. |
| Release check | Candidate and baseline are tested on separate loopback ports. Rolling back restores baseline headers as well as the baseline code. |

For QA in client work, review the applicable controls from the team’s security issue and release procedure. Check the current steering for approved team rules. This profile skips Practices Discovery and uses Minimal testing by default. Explicitly request coverage for any supported route, runtime or deployment boundary the patch affects, and bring the observed outcomes to the gate.

**QA checklist**

- [ ] Baseline revision, application paths and route contract were captured.
- [ ] Requirements and NFR state both header conditions and preserved behavior.
- [ ] Reviewed regression assertions cover both endpoints and tests ran on the current candidate.
- [ ] Approval or Request Changes cites the actual artifact and open findings.
- [ ] Release ownership, conditional stage decisions, smoke results and rollback impact are documented.

## 5. Common issues and solutions · 5 minutes as needed

| Symptom | Action |
|---|---|
| Missing Kiro or login | Follow the official install and your organization's sign-in process. If Kiro is unavailable, AI-DLC CLI can configure a supported alternate harness and inspect deterministic state. Use the chosen assistant for interactive stages. [Harness setup](https://github.com/awslabs/aidlc-workflows#quick-start) |
| `npm ci` fails | Check the registry connection and use the provided lockfile with Node.js 24 or later. Compare the manifest and lockfile to the baseline. |
| Wrong workspace type or profile | Run `/aidlc --status`. Confirm the checked-in baseline, repo root and explicit `security-patch` intent. |
| Tests pass but headers are wrong | Inspect assertions and verify the running server is from your candidate. Run both `curl` checks and correlate with the diff. |
| Headless shell permission request fails | Use the interactive Kiro chat for reviewed tool approvals, or run the specific local command yourself in a second terminal and paste the actual result. This occurred while measuring the baseline. |
| Model is waiting | Answer the visible question or gate. Run `/aidlc` from the same directory to resume durable state if you close Kiro. |
| Needs revision | Choose **Request Changes**, state one observable correction, and review the regenerated artifact before approving. Use **Guide me** for new decisions, **I'll edit the file** for precise requirements, or **Chat** for tradeoffs. |
| Deployment asks for a service or credentials | Restate the local-only target and inspect the stage's conditional decision. Do the manual worktree rehearsal locally. |

## 6. Self-check · 5 minutes

1. **Why establish a passing baseline?** It proves the existing route behavior before your change and gives you a rollback reference.
2. **Which stage turns the header policy into a measurable constraint?** 3.2 NFR Requirements. It connects the hardening intent to concrete header and compatibility assertions.
3. **Why validate `/about` as well as `/health`?** They exercise different media types. Both need the same policy and retain their independent response contracts.
4. **What proves the candidate reached an environment?** Deployment records identify the exact revision, authorized target and smoke results. A local rehearsal proves the procedure on loopback.

## 7. Next steps · 2 minutes

Bring an approved security ticket or dependency advisory to a sprint. Record the affected version, exposure, remediation, dependent behavior, test proof, and roll-forward or rollback decision. Link the intent, findings, regression run and release decision in the issue and pull request. Use team CI and release approval for any shared environment. Reach out to the client engineering lead and the QA owner of the affected service with the intent path and test evidence. [Phase and stage guide](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/04-phases-and-stages.md) · [Quick reference](workshop-quick-reference.md)

## Execution evidence

The live transcript records the early Kiro decisions. The verified full route uses scripted actors with the real upstream engine and hooks. Its generated artifacts are engine fixtures. Run the reference app separately to inspect the workshop implementation and its test results. [Live Kiro transcript](workshop-runs/captures/security-patch-kiro.md) · [Engine milestones](workshop-runs/captures/security-patch-engine-milestones.txt) · [Engine final state](workshop-runs/captures/security-patch-engine-artifacts/aidlc-state.md) · [Evidence index](workshop-runs/captures/README.md)
