# client AI-DLC Workshop 1 — MVP profile

## 1. Overview · 10 minutes

Build **Task Timer**, a local, single-user browser app. Start one timer, stop it, and see completed sessions in newest-first order after refreshing or restarting the server. Use HTML and vanilla JavaScript, Node.js 24, and the built-in `node:sqlite` module. Use one Unit of Work spanning UI, HTTP and storage. The target is one release-sized increment you can demonstrate and test locally.

Allow **3 hours 50 minutes** including setup and review. Reserve more time if you choose to discuss every question individually or need a second review. You need Git 2.28+, a POSIX-compatible terminal, Node.js 24 or later, AI-DLC, a signed-in Kiro CLI v3 with model access, internet for the coding assistant, and basic HTTP, Git and automated-test literacy. The app binds to loopback and needs no AWS console or credentials. Start with a clean folder, outside any production checkout. The captures started on AI-DLC 2.11.4 and Kiro CLI 3.5.0. A later version check reported Kiro CLI 3.8.2. The routing reference is pinned below.

| Phase | Time | Included stages |
|---|---:|---|
| 0 Initialization | 20 min | 0.1 Workspace Scaffold, 0.2 Workspace Detection, 0.3 State Initialization |
| 1 Ideation | 35 min | 1.1 Intent Capture & Framing, 1.3 Feasibility & Constraints, 1.4 Scope Definition, 1.6 Rough Mockups |
| 2 Inception | 55 min | 2.1–2.9 on the route. 2.1 self-skips in greenfield. Other applicable conditions are checked in the plan. |
| 3 Construction | 75 min | 3.1–3.7 on the route. Design and CI stages can be conditional. |
| 4 Operation | 5 min | Profile ends after Construction. |
| Worksheets, self-check and next steps | 20 min | Save your evidence and map a real sprint task. |

The board counts 23 stages including the three setup stages. The guide reports 20 after setup. The runtime can count fewer when a condition removes a stage. [Workflow Profiles](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/workflow-profiles.md) · [Bangkok stage board](../v2-workflow-presentation%202/index.html#8)

## Prerequisites Check · 5 minutes

**STOP — Complete this check before starting Phase 0.**

Run these commands in your terminal:

```bash
# Required versions
node --version        # Need: v24.0.0 or later
npm --version         # Any recent version
git --version         # Need: 2.28 or later
kiro-cli --version    # Need: 3.5.0 or later
aidlc --version       # Need: 2.11.4 or later

# Required access
kiro-cli whoami       # Confirm signed in
# Should show your user, not "signed out"
```

**Stop/Go Decision:**

✅ **GO** if:
- All five tools are present
- Versions meet minimums
- `kiro-cli whoami` shows your user (signed in)

❌ **STOP** if:
- Any tool is missing or version too old → Install from [AI-DLC install guide](https://github.com/awslabs/aidlc-workflows#quick-start) and [Kiro installation](https://kiro.dev/docs/cli/installation/)
- Not signed in to Kiro → Run `kiro-cli login` and use your organization's sign-in method

**Interactive Session Required:**

⚠️ This workshop requires **3-5 hours of interactive Kiro CLI session** with human decision-making at 19 approval gates. It cannot be fully automated. Plan uninterrupted time.

**Testing Coverage Note:**

This lab uses AI-DLC's Standard testing posture, which requires:
- Unit tests for key logic
- Integration tests for HTTP + SQLite
- 80% line coverage for server code
- Coverage command: `node --test --experimental-test-coverage --test-coverage-lines=80`

Browser JavaScript is verified through manual smoke testing (not included in 80% coverage).

---

## 2. Roles and perspectives · 5 minutes

| Decision | Software engineer | QA engineer |
|---|---|---|
| Scope | Bring the sprint objective, users and boundaries. | Convert persistence, ordering and invalid actions into observable acceptance checks. |
| Design | Decide where timer state lives and how requests map to it. | Check refresh and restart semantics, failure behavior and traceability. |
| Code plan and skeleton | Inspect the plan and demonstrate UI → server → SQLite. | Review the actual verification command, tests, outcomes and unresolved findings before approving. |
| Final handoff | Provide the run command and test output. | Independently execute checks and record the decision and residual risks. |

If solo, read each gate twice, once for feasibility and once for evidence. If paired, agree who enters the decision in Kiro. QA can steer in plain language, for example, “Add an automated server restart check using the same isolated database file and link it to the history acceptance criterion.” That ties the evidence to an observable behavior.

## 3. Phase-by-phase walkthrough

### Phase 0 — Initialization · 20 minutes

Install missing tools via the official links below. For this run, use Kiro v3. If Kiro is unavailable, use AI-DLC CLI to configure and diagnose a supported harness, then open that assistant for conversational stages. The `aidlc` binary alone can inspect the workflow state and run deterministic machinery. The guide specifies an assistant for elicitation, artifact creation and human gates. [Kiro install](https://kiro.dev/docs/cli/installation/) · [AI-DLC install and harnesses](https://github.com/awslabs/aidlc-workflows#quick-start)

Run the setup commands in a terminal.

```bash
node --version
kiro-cli --version
aidlc --version
lab=$(mktemp -d "${TMPDIR:-/tmp}/merchante-mvp.XXXXXX")
cd "$lab"
pwd
git init -b main
git -c user.name='Workshop' -c user.email='workshop@example.invalid' commit --allow-empty -m 'Initialize Task Timer lab'
aidlc config --harness kiro --yes
aidlc doctor
kiro-cli chat --v3 --model claude-opus-5.5
```

If Kiro reports that you are signed out, run `kiro-cli login` in your terminal and choose the sign-in method your employer supports. Then restart the project chat. Confirm workspace trust after inspecting the fresh directory. `aidlc config` installs the project harness. The empty Git commit gives the lab a stable starting revision with no application code. In Kiro chat, run the health check and then name the profile on the same line as the intent.

```text
/aidlc --doctor
```

```text
/aidlc mvp Build Task Timer, a single-user local web app using plain HTML/JS, Node.js 24 and built-in SQLite. Start, stop and view persisted session history. Keep to one thin end-to-end Unit for this lab. Start the workflow and wait at each real human decision. Use only this lab directory and loopback. No cloud, external services, or secrets.
```

In a second terminal, `cd` to the path printed by `pwd` and locate the intent record.

```bash
find aidlc/spaces -name aidlc-state.md -print
```

In chat, `/aidlc --status` reads the active workflow. Expect a greenfield scan and Intent Capture as the first working stage. `aidlc/spaces/<space>/intents/<date>-<label>/` holds state, artifacts and audit shards. Review the discovered project and profile before supplying requirements. There are zero approvals inside the three automatic bootstrap stages. A surprising brownfield classification can mean you started under the wrong folder or added source too early.

The live Kiro run returned this setup message.

```text
Setting up the mvp workflow for this: 19 stages, 19 approval gates, 5 stages repeat per unit of work in Construction. The folder has no code yet, so I'm starting this as a new project without Reverse Engineering. If the work is on existing code, tell me.
```

The opening count is the engine's gate estimate. Review the actual checkpoint policy in Construction. See the setup check and the transcript for the seven original prompts and the engineer's recorded answers. [Setup check](workshop-runs/captures/setup-verification.txt) · [Live Kiro transcript](workshop-runs/captures/mvp-kiro.md)

### Phase 1 — Ideation · 35 minutes

Use **Chat** for a short scope discussion or **I'll edit the file** to fill the numbered questions in one pass. The first stage with questions records the mode. Answer the active question or confirmation before continuing.

| Stage | Typical question and workshop answer | Review at the gate |
|---|---|---|
| 1.1 Intent Capture & Framing | “Who needs this, and for what?” One engineer wants a visible timer and a durable record of work sessions. Local single-user lab. | Confirm the user, outcome, source-tagged claims and assumptions. Remove any invented team requirements. |
| 1.3 Feasibility & Constraints | “Which environment and risks?” Node.js 24 or later, built-in SQLite, writable local data directory, loopback. No external services. | Check the runtime and SQLite API are available. Agree how to avoid contaminating the user's database during tests. |
| 1.4 Scope Definition | “What belongs in the first increment?” Start, stop, view history, recover state after a reload. Keep auth, exports, shared hosting and analytics outside this increment. | Require a clear acceptance check for the three stories and stable ordering. Ask for changes if persistence is vague. |
| 1.6 Rough Mockups | “What should the first screen show?” Timer state, Start/Stop buttons, empty/history states and actionable errors. | Walk Start → Stop → History using the mockup. Look for disabled states and readable labels. |

**Why this matters.** Define what survives reload and restart before API design. Otherwise a working browser demo could still lose the data it claims to retain. Review boundary verification if shown, including references between framing, scope and mockup.

**Captured 1.1 decision.** The engineer chose **Chat**, gave seven answers and selected **Looks correct** at summary confirmation. At the separate artifact gate, the advisory review found that the problem statement promised task-level attribution while the agreed scope excluded task names. The engineer chose **Request Changes** and asked to frame the increment as timing sessions, keep named task attribution for later, require a restart in the demo and make QA review explicit. The second review resolved all five original findings. The engineer approved and asked Requirements Analysis to name the exact QA evidence. Use the same gate to reconcile what the stakeholder wants with what the increment can actually prove. [Engineer reply and review](workshop-runs/captures/mvp-kiro.md) · [Revised intent](workshop-runs/captures/mvp-live-artifacts/intent-statement.md)

### Phase 2 — Inception · 55 minutes

Continue in Kiro. Use `/aidlc --status` between gates to orient yourself, and read each artifact from the path Kiro shows. Keep project tests local and give approval on the stage where the decision belongs. Request changes if the artifact cannot be checked, contradicts an earlier decision, or introduces new scope without your agreement. When Kiro asks you to choose a testing posture, keep the supplied Standard posture for the lab and read the required test types and thresholds it actually previews.

Use a second terminal for a read-only listing of the Inception artifacts.

```bash
find aidlc/spaces -path '*/inception/*' -name '*.md' -print
```

| Stage | Sample steering or answer | QA gate evidence |
|---|---|---|
| 2.1 Reverse Engineering | Greenfield classification should let the engine skip this stage. | Check the recorded reason. |
| 2.2 Practices Discovery | Solo, one local repo, one walking skeleton, Standard tests, plain Node.js and SQLite, temporary per-test database. Confirm only practices that you actually adopt. | Inspect discovery evidence and affirmed rules. Verify no production or invented organizational requirement entered project memory. |
| 2.3 Requirements Analysis | The server owns timestamps and active state. Accept one active timer. Make repeat Start and Stop-when-idle deterministic and preserve the current state. Return history newest first with a stable tie-breaker. | Each requirement has a testable outcome. Persist active state across restart as part of the lab contract. |
| 2.4 User Stories | “As an engineer, I can start timing, stop timing, and see completed work sessions.” | Map one or more acceptance criteria per story. Include empty history and rejected transitions. |
| 2.5 Refined Mockups | One page with timer status, buttons, visible errors and newest-first list. | State-to-action table, keyboard access, useful loading and error states. |
| 2.6 Domain Design | `Session` with ID, start time and optional stop time. Keep a single active session constraint on server/storage. | No cross-user model or unnecessary infrastructure. Check concurrency, restart behavior and time units. |
| 2.7 Units Generation | One Unit, `task-timer`, covers the integrated usable slice. | Unit-to-story map covers every story and the dependency graph is trivial. |
| 2.8 Contract Design | One internal browser/API boundary. Propose `GET /api/state`, `POST /api/start`, `POST /api/stop` and `GET /api/history`. Confirm exact names with the artifact. | Inputs, response shapes, successful and rejected transitions, ordering. Accept a conditional skip if this stage decides no separate inter-Unit contract is needed and the HTTP contract remains documented. |
| 2.9 Delivery Planning | One solo Bolt over one Unit. Unit-major and serial, skeleton on, use **Review each checkpoint** if asked. | Verify the Bolt, integrated completion check and order. Hold approval if the proposed “skeleton” only renders static HTML. |

At a live requirements or scope gate, practice **Request Changes** if an observable criterion is missing. Use one focused change, such as “Make the persisted-history requirement explicit. Stop a session, restart the server against the same SQLite file, and verify the same row and ordering.” Review the revised requirement and its traceability before approval. If the draft already has that evidence, choose a real gap or sharpen the agreed expected result.

### Phase 3 — Construction · 75 minutes

| Stage | Decision and output | QA evidence |
|---|---|---|
| 3.1 Functional Design | Write the state transitions and storage model. | Match Start/Stop rules, timestamp and ordering criteria to the source requirements. |
| 3.2 NFR Requirements | Local-only bind, consistent state under repeated requests, persistent data and usable interaction. | Check the constraints have a measurable result. |
| 3.3 NFR Design | Record how the runtime and storage enforce those constraints. | Confirm isolation of test DB and stable uniqueness under overlapping requests. |
| 3.4 Infrastructure Design | A local Node process and SQLite file. | Check plan for local paths and no cloud resources. Record reason if stage self-skips. |
| 3.5 Code Generation | **TWO decision points:** (1) Approve code plan, (2) Verify working skeleton. See detailed steps below. | A real integrated check, source diff, and audit receipt for the code plan and skeleton checkpoint. |
| 3.6 Build and Test | Run the suite against the final code. | A report mapping outcomes to stories and documenting failures/retests. |
| 3.7 CI Pipeline | If applicable, ask for a Node 24 pipeline running the same local suite and review any CI file in the diff. | Verify commands and failure gating. If the stage self-skips for this local lab, capture the reason. |

**Stage 3.5 Code Generation — Two Decision Points**

This stage has TWO separate approval gates. Do not approve the plan and skeleton together—review each independently.

**Decision Point 1: Approve Code Plan**

Kiro presents the code plan before writing any code. Review:

- [ ] Plan scope matches approved requirements from Phase 2
- [ ] Verification command is `npm test` using real HTTP requests and SQLite
- [ ] Tests use temporary database (not production or persistent data)
- [ ] Plan includes `npm test` and `npm start` scripts
- [ ] Walking skeleton proves UI → HTTP → SQLite integration

Enter your decision in Kiro: **Approve Plan** (to authorize implementation) or **Request Changes** (with specific feedback).

**Decision Point 2: Verify Working Skeleton**

After Kiro generates the code, it prompts for checkpoint verification. This is a SEPARATE approval from the plan.

Run from the project terminal:

```bash
npm test
```

**Expected output:** Tests pass proving Start → Stop → History → Restart works end-to-end.

**If tests fail:**
- Review errors in test output
- Request revision with specific feedback
- Wait for fix, then re-run `npm test`

**If tests pass:**
- Enter in Kiro: **Checkpoint Verified** (or similar confirmation Kiro requests)
- Only then proceed to 3.6 Build and Test

**Why two gates?** Code plan approval authorizes WHAT to build. Skeleton verification proves it WORKS as integrated software. Approve only after BOTH: plan reviewed AND skeleton verified with passing tests.

**Terminology:** A Unit is a piece of scope. A Bolt is a build pass over one or more Units. Claiming reserves a Unit in team-owned delivery and a Git worktree gives that Unit an isolated working folder. This lab uses one solo checkout. [Bangkok construction walkthrough](../v2-workflow-presentation%202/index.html#27)

Run the automated tests and launch the app from the project terminal.

```bash
npm test
npm start
```

Open the loopback address printed by the server. Start a session, reload while active, stop it, verify history, complete a second session and verify ordering. Stop the server with `Ctrl+C`, restart with `npm start`, and check both sessions are still present. Capture output from the automated suite and the browser observations separately. A returned HTTP success alone leaves the persistence criterion unverified.

The separate reference build produced these `npm test` results.

```text
✔ serves the timer page and client code (31.46925ms)
✔ persists active and completed sessions across restart, with stable newest-first history (17.868292ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

The reference browser run kept an active timer after reload and displayed the completed session after another reload. The server test covered restart and newest-first ordering. If your active testing posture specifies an 80% line floor, the reference can be checked with `node --test --experimental-test-coverage --test-coverage-lines=80`. The measured 88.24% is server line coverage. Browser behavior has its own smoke check. From the manual directory use `cd workshop-runs/reference/mvp`, then `npm test` and `npm start` to compare your run. [Reference code](workshop-runs/reference/mvp/server.js) · [Test output](workshop-runs/captures/mvp-reference-test.txt) · [Coverage](workshop-runs/captures/mvp-reference-coverage.txt) · [Browser screenshot](workshop-runs/captures/mvp-browser-history.png)

### Phase 4 — Operation · 5 minutes

MVP omits Operation. In Kiro, use `/aidlc --status` to check the actual terminal state. Review the test report and record the stopping point. If this work becomes a hosted client product, bring deployment, monitoring, incident response and change approvals into a separate planned delivery step.

## 4. Decision worksheets · 10 minutes

Copy the worksheet into your sprint notes and fill it in at the current gate.

```text
Intent and stage:
Decision owner and QA reviewer:
Requirement or story ID and acceptance criterion:
Options considered and selected option:
Why it matters:
Evidence path, command, result and source revision:
Open concern or assumption:
Gate choice and rationale:
Requested change, owner and retest:
```

| Lab decision | Rationale and evidence to collect |
|---|---|
| Keep one end-to-end Unit | The timebox buys evidence for the one workflow. Capture the Unit/story map and prove UI, HTTP and SQLite together. |
| Make SQLite the source of truth | Refresh and restart are part of acceptance. Capture a restart test using the same temporary SQLite file. |
| Approve the local checkpoint after review | `npm test` must run real checks. Link the test result and the checkpoint audit entry. |

**Filled worksheet from the live run**

| Field | Recorded decision |
|---|---|
| Intent and stage | `261206-task-timer`, 1.1 Intent Capture & Framing |
| Decision owner and reviewer | Sample engineer, with QA stipulated to review the demo evidence. |
| Evidence | Advisory finding R-01 on `intent-statement.md`. Framing and Q7 exclusions disagreed. |
| Gate and rationale | Request Changes, then Approve after the revised review. Defer named task attribution to keep the one-Unit scope coherent. The ticket retains a follow-up to specify QA evidence in Requirements Analysis. |
| Verification requested | Use the same SQLite database after restart and verify the completed session is still visible. Carry active-state recovery and repeated Start into Requirements Analysis. |

Lab compliance means observable acceptance outcomes, current evidence and a recorded human decision. For client work, bring the applicable team rules into Practices Discovery and review the affirmed `aidlc/spaces/<space>/memory/team.md`, agree which controls block release and reference the tracked evidence at review. Both stock lab profiles default to Guard Policy `off` while Plan Approval is `on`. Verify the active policy, required gates and their evidence before claiming compliance.

**QA checklist**

- [ ] Scope, constraints and acceptance criteria have IDs or clear references.
- [ ] The phase and gate in state match the artifact under review.
- [ ] The code plan includes storage isolation, error behavior and integrated verification.
- [ ] A reviewed change request records the original gap, revised artifact and evidence.
- [ ] Test commands, outcomes, issues and decision rationale are reproducible from the current revision.

## 5. Common issues and solutions · 5 minutes as needed

| Symptom | Action |
|---|---|
| Kiro starts without the `aidlc` agent | Close it, re-run `aidlc config --harness kiro --yes` in the project, relaunch Kiro v3 from that terminal and trust the known lab folder. |
| Doctor warns that the hooks have yet to run | Send a message in the project and recheck with `/aidlc --doctor`. A PATH warning in a terminal launch can be advisory. |
| A new `/aidlc` invocation offers a new intent | Check your cwd, the active space and `/aidlc --status`. Resume with bare `/aidlc` in the project. |
| Gate appears stalled | Check if Kiro is waiting for a question, summary confirmation, code plan, tool permission or stage approval. Name the prompt in your answer. If needed, reopen Kiro and run `/aidlc`. |
| The review missed a scenario | Select **Request Changes**, give one measurable correction, then inspect the revised artifact before approving. |
| Revision opens another summary confirmation | Review the updated questions file, confirm the new answers only after checking the summary, then review the revised artifact at the separate approval gate. |
| Too many chat turns | Switch to **I'll edit the file** for well-understood answers. Use **Guide me** for unfamiliar decisions and **Chat** to reason through alternatives. Verify the decisions landed in the questions file. |
| Intent date differs from your local date | Use the actual folder reported by `find` or Kiro. The reference intent was created near a UTC date boundary. |
| Port or database conflict | Stop the lab server before restarting. Use its documented `PORT` override if available. Keep the test database separate from demo data. |

## 6. Self-check · 7 minutes

1. **Why does this greenfield run skip 2.1?** Reverse Engineering inventories existing source. The static MVP route includes it, and workspace detection determines applicability.
2. **Can a static HTML prototype satisfy the walking skeleton?** No. Show Start → Stop → History through the browser, HTTP and SQLite, with integrated verification before later work.
3. **What does “Approve Plan” authorize?** The scoped code plan. The later completion decision needs executed verification and reviewed results.
4. **What makes the persistence evidence stronger?** Reopen the server using the same database file, assert the exact saved records and ordering, and link the result to the requirement.

## 7. Next steps · 3 minutes

Apply this to a new sprint increment with one persona and one measurable interaction, such as a local internal reconciliation view on synthetic data. Start from an issue in your tracker. Bring the Unit plan and QA checkpoint to sprint planning. Link the intent, approved plan and test evidence in the pull request for the existing review and CI process. Add a second Unit only after you can explain its dependency and the first integrated slice. For team delivery, review the Bangkok deck’s claiming and worktree slides with your engineering lead. For routing or setup help, use the guide and the workshop quick reference. [Phase and stage guide](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/04-phases-and-stages.md) · [Interaction modes and gates](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/07-interaction-modes.md) · [Quick reference](workshop-quick-reference.md)

## Execution evidence

The live transcript records the early Kiro decisions. The verified full route uses scripted actors with the real upstream engine and hooks. Its generated artifacts are engine fixtures. Run the reference app separately to inspect the workshop implementation and its test results. [Live Kiro transcript](workshop-runs/captures/mvp-kiro.md) · [Engine milestones](workshop-runs/captures/mvp-engine-milestones.txt) · [Engine final state](workshop-runs/captures/mvp-engine-artifacts/aidlc-state.md) · [Evidence index](workshop-runs/captures/README.md)
