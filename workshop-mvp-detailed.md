# AI-DLC lab: MVP profile

[All labs and setup](README.md)

You build **Task Timer**, a small browser app that starts one timer, stops it and keeps the history in SQLite. You do it by steering AI-DLC through its MVP profile in Kiro, from an empty folder to a tested, committed app. Everything runs on your machine. There is no cloud account, no remote repository and no deployment.

You can finish this alone. Every reply you need to type is written out below. The workflow was run live from start to `Status: Completed` four times, always with an automated operator or AI agent in the learner's seat: [section 11](#11-what-was-tested) has the details. First run: [transcript](workshop-runs/captures/mvp-self-service-kiro.md) · [final state and test output](workshop-runs/captures/mvp-self-service-final.txt)

**You are done when** all four of these are true:

1. `/aidlc --status` shows `Status: Completed` for CI Pipeline (3.7).
2. `npm run verify` passes with at least 80% line coverage over `src/`.
3. `npm run ci:local` passes on your committed revision.
4. You have checked the page in a real browser and recorded what you saw.

## 1. Time and cost

Plan **about 5 hours**, and allow 4 to 6. Split it over two sittings if you like: the end of Phase 2 is a good place to stop, and [resuming](#7-when-something-goes-wrong) is one command.

| Part | Plan | First run, with instant replies |
|---|---:|---:|
| Read sections 1 to 3, run the preflight, set up | 25 min | not timed |
| Phase 0 and Phase 1, Ideation | 45 min | 20 min |
| Phase 2, Inception | 90 min | 45 min |
| Phase 3, Construction | 105 min | 65 min |
| Worksheets, self-check, next steps | 20 min | not timed |
| Reserve for a retry or a second review | 15 min | not timed |
| **Total** | **5 h** | |

The last column comes from an automated run that answered each prompt within seconds. Three later runs, by AI agents that followed this manual as learners, took between 2 h 16 min and 2 h 37 min from preflight to finish. The plan column adds human reading and thinking time. It is an estimate and has not been timed with first-time participants. Installing tools or getting accounts approved is extra.

**Budget 750 to 1,050 Kiro credits, plus a reserve for retries.** The four runs used 842, 1,049, 840 and 748.5 credits and about 60 replies each on `claude-opus-5.5`, which has a 2.00x credit rate. Check your allowance first. Another model may cost less, but this lab was only tested end to end on that one.

**Estimated cost: about $30 to $42** at $0.04 per extra credit ([Kiro pricing](https://kiro.dev/pricing/), checked 30 December 2026). Credits included in your plan cost nothing extra: Pro is $20 a month for 1,000, and Team and Enterprise plans pool 500 per seat. Tax and extra retries are not included. Compare your results with the [sample run](sample-runs/mvp/README.md).

## 2. Preflight: stop or go

You need Node.js 24 or later, npm, Git 2.28 or later, Kiro CLI 3.5.0 or later, AI-DLC 2.11.4 or later, a signed-in Kiro account with access to the model, and a browser. You should be comfortable with a terminal, basic Git and HTTP. The commands are for macOS or Linux; on Windows use WSL (not tested).

From the root of your copy of these workshop materials, run:

```bash
sh workshop-runs/fixtures/mvp-preflight.sh
```

It installs nothing and changes nothing. This is a passing run:

```text
ok    node 26.13.1 (need 24.0.0 or later)
ok    npm 12.1.0 (need 10.0.0 or later)
ok    git 2.50.1 (need 2.28.0 or later)
ok    kiro-cli 3.14.0 (need 3.5.0 or later)
ok    aidlc 2.11.4 (need 2.11.4 or later)
ok    node:sqlite opens a database
ok    Kiro is signed in
ok    model claude-opus-5.5 is available to this account
ok    port 3000 is free on 127.0.0.1
GO
```

- **`GO`**: continue.
- **`STOP`**: each failed line prints its fix. Apply it, open a new terminal so PATH changes take effect, and run the check again. **Do not start the lab on a `STOP`.**

| Failed line | What to do | Who can unblock you |
|---|---|---|
| A tool is missing or too old | [Node.js](https://nodejs.org/en/download) · [Git](https://git-scm.com/downloads) · [Kiro CLI](https://kiro.dev/docs/cli/installation/) · [AI-DLC](https://github.com/awslabs/aidlc-workflows#quick-start) | Whoever manages software on your laptop |
| Not signed in | Run `kiro-cli login`. Builder ID is `--license free`. IAM Identity Center is `--license pro` and needs your organization's `--identity-provider` URL and `--region`. Add `--use-device-flow` if the browser cannot return to the terminal. | Your Kiro or Identity Center administrator |
| Model not listed | Run `kiro-cli chat --v3 --list-models --format plain`, choose a listed Opus or Sonnet model, and rerun the preflight with `LAB_MODEL=<name>` in front. Use the same name in section 4. | Your Kiro administrator |
| Port in use | Stop that program, or use `PORT=<number> npm start` later. | You |

Kiro CLI can update itself. All four live runs used 3.14.0. Write down the versions the preflight prints so you can report them if you get stuck.

## 3. How to drive Kiro

### The prompts you will see

Kiro stops and waits for you. Read the last few lines to see which prompt it is, then reply to that one only.

| Kiro shows | It is asking for | Your reply |
|---|---|---|
| A list of questions, ending "say done" | Facts and choices | The reply for that stage in sections 4 to 6, ending in `Done.` |
| `Confirm - Does this all look correct before I generate the artifact?` | Is the summary of your answers right? | `Looks correct`, or `Request changes` and what is wrong |
| A list of assumptions to accept (1.1) | Are these guesses right? | Read them, then `Accept assumptions`, or say which one is wrong |
| `How would you like to answer the questions?` | Which answer style do you want? | The 1.1 reply, which starts with `Chat` |
| `Approval - <stage> complete` | Is the finished document good enough to build on? | One of the gate replies below |
| `Do you approve this decomposition plan?` or `Shall I generate the Unit documents from this plan?` (2.7) | May Kiro write down how the work is split? This approves no code. | `Approve Plan` |
| `Contract Design - This stage doesn't apply ...` (2.8) | Skip a stage that one Unit does not need? | `Skip Contract Design` |
| `Use this command to verify each completed Unit?` (2.9) | May AI-DLC run this exact command at the checkpoint? | `Approve`, if it is `npm run verify` |
| `Approve the code plan for task-timer?` (3.5) | May Kiro build this? | See [section 6.3](#63-decision-1-approve-the-code-plan-35) |
| `Approve this completed task-timer?` (3.5) | Does the built app work? | See [section 6.4](#64-decision-2-verify-the-skeleton-35) |
| `How should I continue building the remaining work?` (after the checkpoint) | Should Kiro stop at each checkpoint? | `Review each checkpoint` |
| `tool approval pending` or `requires approval` | May this command run on your machine? | Inspect it, then allow it once. See below. |

### Tool approvals

These are about your computer, not the workflow. **Expect about 4 to 30.** The first run had 4, all for review agents reading lab files. The later runs had 17 to about 30, mostly file writes during the 3.5 build, so stay near the terminal then. When a background agent is waiting, Kiro shows this menu:

| Key | What it does | Use it? |
|---|---|---|
| `a` | Approves everything pending, unseen | Never |
| `f` | Approves everything pending and every later request from background agents | Never |
| `c` | Opens the requests one at a time | **Always** |
| `x` | Cancels the background agents | Only to stop the work |

1. Press `c`. Read the path and the content or command. Kiro shortens long files (`110 more lines`), so you may see only the start and end.
2. Press `y` to allow it once if a write stays inside the lab folder and fits the approved plan, or a command stays inside the lab folder or the system temporary directory. It must not install or upload anything, or delete anything elsewhere. Otherwise press `n`. For a shortened file, you are approving its path and purpose, not every line. Kiro may run its tests straight away. Open the file in your editor and read it before you approve the checkpoint in 6.4.
3. Repeat for the next request, then press `q` to go back.

The menu may offer `t` and `d`. Do not use them: they create rules for future requests. If Kiro asks to load a skill you did not plan to use, press `n`. The build continues without it.

### Habits and fallback

Three habits save trouble:

- **Wait while you see `1 agent running` or `Kiro is working`.** Reviews run in the background and Kiro comes back by itself.
- **Read before you reply.** A reply meant for a different prompt is not recorded. Kiro asks again.
- **The question wording and count change between runs.** The replies below state facts instead of option letters, so they still fit. If Kiro asks something they do not cover, answer: `Take the simplest option that adds no scope, and list it as an assumption. Done.`

### The gate rule

Most gates come with review findings numbered R-01, R-02 and so on. Findings with a **Required action** are major. The rest are suggestions.

| Situation | Reply |
|---|---|
| No findings | `Approve` |
| Only findings with a Suggested change | `Approve` |
| Findings you want fixed | `Approve, and fix every finding that has a Required action. Accept the rest.` |
| One specific fix | `Approve, and fix R-01.` |
| The document is wrong, or you cannot test what it says | `Request Changes:` and one measurable correction. Kiro revises it and opens the gate again. |

If a finding asks you to choose between two fixes, name your choice, or let the standard reply stand and Kiro picks one and records it.

### Who does what

| | Software engineer | QA engineer |
|---|---|---|
| At each gate | Checks that it can be built and stays in scope. Types the decision in Kiro. | Checks that each claim can be tested. Says approve or request changes, and why. |
| Code plan | Checks files, scripts and scope | Checks tests, temporary databases and the coverage command |
| Checkpoint | Starts and stops the app | Runs `npm run verify` and the hand checks, without relying on Kiro's summary |
| Finish | Commits and runs `npm run ci:local` | Records the results and what is still unverified |

**Working alone?** Read each gate twice: first as the engineer, then as QA. **Working as a pair?** Agree now who types. QA can steer in plain words, for example: "Add a test that restarts the server on the same database file and link it to the history requirement."

Two terms appear often. A **Unit** is a piece of scope, and this lab has one. A **walking skeleton** is the first version that works end to end: here, page to HTTP to SQLite.

## 4. Set up, then Phase 1: Ideation

### 4.1 Create the lab folder

Paste this whole block. It stops at the first failure and leaves you in the new folder.

```bash
lab=$(mktemp -d "${TMPDIR:-/tmp}/workshop-mvp.XXXXXX") &&
cd "$lab" &&
git init -b main &&
git config user.name 'Workshop' &&
git config user.email 'workshop@example.invalid' &&
git commit --allow-empty -m 'Initialize Task Timer lab' &&
aidlc config --harness kiro --yes &&
aidlc doctor &&
echo "SETUP OK: $(pwd -P)" ||
echo "SETUP STOPPED: fix the last error above, then run this block again"
```

**Go** only if the last line starts with `SETUP OK`. Save that path: you need it to come back. The Git name and email apply to this folder only.

`aidlc doctor` should end with `0 problems`. Warnings are normal here. Expect "hooks have not run in this project yet" and "uncommitted change(s) under aidlc/". You may also see warnings about PATH, the plugin folder or the update check. `0 problems` is what matters. Ignore its advice to push, because this lab has no remote.

The operating system may clear temporary folders after a restart. If you plan to stop overnight, replace `${TMPDIR:-/tmp}` with a folder you own, outside any other Git repository.

### 4.2 Start Kiro

```bash
kiro-cli chat --v3 --model claude-opus-5.5
```

Kiro asks `Trust this workspace?`. Check that the path is your new lab folder and choose **Trust, continue**. The latest run used this menu. Earlier runs used `--trust-workspace` instead, which trusts the folder for that launch only.

Type this first. If the menu swallows the first Enter, press Enter again.

```text
/aidlc --doctor
```

**Go** if it reports `0 problems`. Then send the kickoff as one message:

```text
/aidlc mvp Build Task Timer, a single-user local web app using plain HTML/JS, Node.js 24 and built-in SQLite, with no npm dependencies. Start, stop and view persisted session history. Keep to one thin end-to-end Unit named task-timer. Server code goes in src/, browser files in public/, tests in test/. `npm start` serves the app on 127.0.0.1. `npm run verify` runs every unit and integration test with an 80% line-coverage floor over src/, and one test loads every src module so no file escapes the measurement. Browser code in public/ is checked by hand. There is no remote: `npm run ci:local` runs `npm run verify` in a clean clone of the committed revision, and a GitHub Actions file runs the same command if the project is ever pushed. Use only this folder and loopback. No cloud, external services or secrets. Wait for me at every decision.
```

**Why so specific?** The MVP profile requires unit and integration tests, 80% line coverage and CI before merge. This message decides now what is measured, which command proves it, and what CI means without a remote. Leave it vague and you meet those questions at the last gate.

Expect: `Setting up the mvp workflow for this: 19 stages, 19 approval gates ...`. You will see fewer stops than that, because the Construction design stages share one checkpoint and one stage is skipped. If Kiro says the folder already contains code, you are in the wrong folder.

### 4.3 Ideation, stage by stage

For each stage: send the reply, check the summary, send `Looks correct`, then decide at the gate.

**1.1 Intent Capture.** This reply also sets Chat as your answer style for later stages.

```text
Chat. Use these facts for every question they cover. User: one engineer on their own machine, who builds the app and makes every decision; a QA reviewer checks the evidence. Purpose: a hands-on training exercise. A session has only a start time, a stop time and a duration, with no task name. Success: start, stop and see history in the browser, history survives a server restart, a running session survives a restart, `npm run verify` passes with at least 80% line coverage over src/, and `npm run ci:local` passes. Out of scope: names or tags, editing, deleting, totals, export, a second concurrent timer, login, hosting. Rules: the server owns the clock; Start while running and Stop while idle are rejected and change nothing; history is newest first, with the higher id first on a tie; an active session survives a restart. For anything not covered, choose the simplest option that fits and list it as an assumption for me to check.
```

If Kiro lists assumptions, read them and reply `Accept assumptions`.

**1.3 Feasibility.** Change the first line if it is not true for you.

```text
One working session, no fixed deadline and no blockers. Node.js 24 or later and Git are installed and on the PATH, and this folder is already a repository with one commit. The experimental SQLite and coverage features are fine; leave any warning visible. Commands must work on macOS and Linux. Take the simplest option for anything else and list it as an assumption. Done.
```

**1.4 Scope Definition.**

```text
Show a live elapsed time counted from the server's start time. History lists completed sessions only; the running one is shown separately. Build in dependency order: storage, server, page. Must-haves only. Take the simplest option for anything else. Done.
```

**1.6 Rough Mockups.**

```text
One page: current session and controls on top, history below. Two buttons, Start and Stop, with the one that does not apply disabled. Local date and time, durations as H:MM:SS. Usable at phone width. WCAG 2.1 AA basics. Plain minimal styling. The plain messages you suggested, and show the server's reason when a request is rejected. Both buttons are disabled while a request is in flight or the server is unreachable. The unreachable message has a Retry button that reloads the state. Done.
```

| Gate | Engineer checks | QA checks before approving |
|---|---|---|
| 1.1 | One user, no invented team requirements | Success includes "a running session survives a restart". If it is missing, ask for it. |
| 1.3 | Node version, local disk, no services | Nothing extra here. You check test databases in the code plan at 3.5. |
| 1.4 | Start, stop, history, restart, and nothing else | The rejected actions and the ordering rule are listed |
| 1.6 | You can walk Start, Stop, History on the page | Buttons are defined for "request in flight" and "server unreachable" |

**Why it matters:** decide what survives a restart before anyone designs an API. A demo can look finished and still lose the data.

## 5. Phase 2: Inception

Use `/aidlc --status` between gates if you lose your place. Kiro prints the path of each document. Open them in an editor or a second terminal.

Same rhythm: reply, `Looks correct`, gate.

**2.1 Reverse Engineering** is skipped because the folder had no code.

**2.2 Practices Discovery.**

```text
Commit directly to main, no branches or squash; otherwise use the suggested answers: walking skeleton yes with task-timer as the slice, tests after each src layer, a release is a commit on main where npm run verify and npm run ci:local both pass, no extra style checks. Solo work, no remote, no push. Done.
```

**Practice Request Changes here.** At this gate, read the rules Kiro will save. In the live runs "use only this folder" had become `NEVER read or write outside this project folder`. That rule forbids the clean clone that `ci:local` makes and the temporary databases the tests use. If you see the same conflict, send:

```text
Request Changes: the rule about never reading or writing outside this folder conflicts with the clean clone in npm run ci:local and with temporary test databases. Allow the system temporary directory for those two uses, with cleanup afterwards. Change nothing else.
```

Check that the revised rule names both uses, then `Approve`. If your draft already allows the temporary directory, approve it and use Request Changes on the first real gap you find in 2.3.

**2.3 Requirements Analysis.**

```text
Port 3000 with a PORT override. Database data/task-timer.db, ignored by git, with a TASK_TIMER_DB override. Each reply includes the server's current time. Store milliseconds, show whole seconds. Load all history, no paging. On a startup failure exit non-zero with a one-line message naming the port or file and the reason. Take the simplest option that adds no scope, and list it as an assumption. Done.
```

If the 2.3 summary says there is no Origin check, leave it. Your 3.2 reply adds one.

**2.4 User Stories.**

```text
The engineer is the main persona, plus the QA reviewer for the evidence stories. Group by workflow. Fewer, larger stories, about 4 to 6, with rules as acceptance criteria. Done.
```

At the gate, check that one criterion covers two Start requests at the same moment. If it is missing, or appears only as a suggestion in the review, send this before you approve:

```text
Request Changes: add an acceptance criterion that two simultaneous Start requests give exactly one running session and one refusal.
```

Then use the gate rule on the revised document.

**2.5 Refined Mockups.**

```text
Take the first option in each question unless it adds scope. Keep the design plain, with no dark mode. List anything you had to choose as an assumption. Done.
```

**2.6 Domain Design.**

```text
Take the first option in each question unless it adds scope. Two src modules: a timer store that owns SQLite and the timer rules, and an HTTP server that uses it. Use integer ids and store times as integer milliseconds. List anything you had to choose as an assumption. Done.
```

**2.7 Units Generation.** The order of prompts varies. If Kiro asks questions, send the reply below. When it asks you to approve the decomposition plan (`Do you approve this decomposition plan?` or `Shall I generate the Unit documents from this plan?`), reply `Approve Plan`. When it shows a summary, reply `Looks correct`. You may not need the reply below at all. This is the plan for splitting the work, not the code plan.

```text
One Unit named task-timer that holds everything: storage, server, page, tests, scripts and the CI file. Nothing depends on another Unit. Take the first option in each remaining question unless it adds scope. Done.
```

**2.8 Contract Design.** Kiro recommends skipping it, because one Unit has no boundary with another. Reply `Skip Contract Design`. Kiro may skip this by itself and tell you; then there is nothing to reply. The HTTP endpoints are written down in 3.1 instead.

**2.9 Delivery Planning.**

```text
Prove the timer rules first. The Bolt is done when npm run verify passes with at least 80% line coverage over src/. I do the hand checks in the browser at the checkpoint, and npm run ci:local runs after I commit, in CI Pipeline. Use npm run verify as the verification command. Keep one Unit at a time and review each checkpoint. Done.
```

After `Looks correct`, two separate prompts follow:

1. **Verification authorization:** `Use this command to verify each completed Unit? npm run verify`. This lets AI-DLC run that exact command at the checkpoint. It approves no code. Check that it is `npm run verify`, not `npm test`, because only `verify` enforces coverage. Reply `Approve`.
2. **The normal stage gate.** Reply `Approve`.

| Gate | Engineer checks | QA checks before approving |
|---|---|---|
| 2.2 | The saved rules match how you will work | No rule blocks the tests or `ci:local` |
| 2.3 | Defaults, overrides, failure messages | Every functional requirement (FR) has an observable result. Restart covers saved history **and** a running session. A quality requirement (NFR) may still have no check here: note it, and confirm in the 3.2 summary that it has a check or was dropped. |
| 2.4 | Stories fit the agreed scope | Rejected Start and Stop, empty history and simultaneous requests each have a criterion |
| 2.5 | Every state has a screen | Keyboard use, focus and messages can be checked by hand |
| 2.6 | Importing the server module does not start the server | The clock can be controlled in tests |
| 2.7 | One Unit, all stories mapped | The document does not claim that `npm run verify` proves the page works |
| 2.9 | The order is storage, server, page | "Done" names a command and a number |

**You can stop here for the day.** Type `/quit`. Section 7 shows how to resume.

## 6. Phase 3: Construction

### 6.1 The test and CI contract

| Question | Answer in this lab |
|---|---|
| What does the 80% floor measure? | Lines in `src/**`, through `npm run verify` |
| What is outside it? | `public/` (checked by hand), `test/` and scripts outside `src/` |
| Can a file escape the measurement? | Yes. Node leaves out files that no test loads. In our check, a fixture with all its server tests removed still passed at 100%. One test therefore imports every `src/` module. With it, the same mistake failed at 54.55%. |
| Which test types? | Unit tests for the timer rules, and integration tests over real HTTP and a real SQLite file |
| What is CI without a remote? | `npm run ci:local`: a clean clone of your committed revision, running the same `npm run verify` |
| What stays unproven? | The GitHub Actions file. It is written and reviewed but never runs in this lab. Record that as a limit. |

The generated `verify` script in the first run was:

```text
node --test --experimental-test-coverage --test-coverage-include="src/**" --test-coverage-lines=80 "test/**/*.test.js"
```

### 6.2 Design stages 3.1 to 3.4

These four stages ask questions and show a summary, but **have no approval gate of their own**. A reviewer checks each one and Kiro moves on. You approve the result later, at the checkpoint.

**3.1 Functional Design.**

```text
Take the first option in each question. List anything you had to choose as an assumption. Done.
```

**3.2 NFR Requirements** (non-functional requirements: security, reliability and similar).

```text
No speed target: this is one user on one machine. Reject Start and Stop with 403 when the Origin header is present and is not the server's own address. On a database failure return 500, write nothing, log one line and keep running. One startup line and one line per server error, nothing per request. Take the simplest option that adds no scope, and list it as an assumption. Done.
```

**3.3 NFR Design.** These questions depend on what the review of 3.2 found, so they differ in every run. Use:

```text
Keep what was already approved. Otherwise take the simplest option that adds no scope. Done.
```

Then read the summary before you confirm it. If you have a view on a question, state it first. The first run, for example, added: `Add the Host check: it is a small rule and easy to test.`

**3.4 Infrastructure Design.**

```text
Run the workflow on pushes and pull requests to main, on ubuntu-latest with Node.js 24. npm run ci:local refuses to run while project files outside aidlc/ and .kiro/ are uncommitted, and names them. AI-DLC's own records may stay uncommitted. Take the simplest option that adds no scope, and list it as an assumption. Done.
```

If Kiro points out that an earlier requirement also named macOS, reply `Ubuntu only`, then check the summary. Your own `ci:local` run covers macOS if that is what you use.

### 6.3 Decision 1: approve the code plan (3.5)

Nothing is built yet. Kiro asks `Approve the code plan for task-timer?` and gives the plan's path. Open it and tick these off:

- [ ] `package.json` has `start`, `verify` and `ci:local`, and no dependencies
- [ ] `verify` measures coverage over `src/` only and fails below 80% of lines. The plan may say this in words; you check the exact flags in 6.4.
- [ ] One test loads every module in `src/`
- [ ] Tests create databases in the system temporary directory and delete them
- [ ] Tests cover rejected Start and Stop, two simultaneous Starts, ordering, and a restart on the same file
- [ ] The server listens on 127.0.0.1 only
- [ ] Any table or column that no requirement asked for is listed as an assumption

The plan may include a step that commits to `main` and runs `npm run ci:local`. That is fine: nothing is pushed, and a commit is not your approval. You still decide at the checkpoint.

All ticked: reply `Approve Plan`. Something missing: reply `Request Changes:` and name it, for example `Request Changes: add a test that imports every module in src/ so untested files count against the 80% floor.`

**Why this is separate from the checkpoint:** a plan is cheap to change. This approval says what may be built. The checkpoint says whether it works.

The build and its review took about 15 minutes in the first run and 30 minutes in the latest run, which had 24 tool approvals in this step. Stay near the terminal.

### 6.4 Decision 2: verify the skeleton (3.5)

Kiro runs the authorized command and then asks: `Verified with npm run verify (exit 0). Approve this completed task-timer?` **Do not answer yet.** Check it yourself first.

In a second terminal:

```bash
cd "<the path printed after SETUP OK>" && npm pkg get scripts && npm run verify
```

If `cd` fails or `verify` is not in the list, you are in the wrong folder or the plan was not followed. In the printed scripts, `verify` must contain `--test-coverage-include` pointing at `src/` and `--test-coverage-lines=80`. The first run ended like this. Your file names, test count and percentages will differ.

```text
ℹ tests 37
ℹ pass 37
ℹ fail 0
ℹ  http-server.js |  94.69 |    86.90 |   82.76 | 60-63 107-108 146-149 207-208
ℹ  timer-store.js |  91.79 |    89.66 |   92.31 | 49-51 61-63 100-102 129-130
ℹ all files       |  93.61 |    87.61 |   85.71 |
```

**Pass** means `fail 0`, `all files` at 80 or more in the first column, and **every file in `src/` listed**.

Now start the app. This starts the server only if the tests pass:

```bash
npm run verify && npm start
```

Open `http://127.0.0.1:3000` and work through this list. Use `127.0.0.1`, not `localhost`: your app may refuse Start and Stop from a `localhost` page.

| # | Do this | You should see |
|---|---|---|
| 1 | Open the page | A message that no session is running (wording varies), empty history, Start enabled, Stop disabled |
| 2 | Press Tab, then Enter | The timer starts and focus moves to Stop |
| 3 | Reload the page | Still running, with the same start time |
| 4 | Press `Ctrl+C` in the terminal, then click Stop on the page | A "can't reach the server" message, both buttons disabled, and Retry (or an instruction to reload, if your approved design has no Retry) |
| 5 | Run `npm start`, then click Retry, or reload if your approved design has no Retry | The same session, still running, with the same start time |
| 6 | Stop it, then start and stop a second one | Two rows, newest first |
| 7 | Restart the server and reload | The same two rows in the same order |
| 8 | Narrow the window to 360 px, or to the width in your acceptance criteria if that is smaller | No sideways scrolling |

These checks matter because no automated test runs the page. `npm run verify` can pass while a button does nothing.

This checkpoint has two answers: approve or request changes. A finding that only asks for the hand checks is settled by doing them. For any other finding with a **Required action**, decide: if it breaks something in the table above or one of the four results at the top of this page, send `Request Changes:` and name it. Otherwise you may accept it as a known limit, and it stays in the record. In one run, an accepted finding was a real defect: stopping `ci:local` during its clone left a temporary folder behind.

**All good?** Approve with your evidence, and settle every open finding by number. Findings you do not mention can come back and block CI Pipeline.

```text
Approve. I ran npm run verify myself: <N> of <N> pass, <X>% line coverage. I checked Start, reload, Stop, the unreachable state, a restart and the history order in <browser>, and they all work. I accept R-01 and R-02 as known limits.
```

Use your own numbers and finding IDs. In the first run the last sentence was missing, and Kiro stopped at 3.7 to ask for it. In one run Kiro said that approval accepts the open findings. Naming them is safe either way.

**Something failed?** Do not approve. Reply with one observable fact:

```text
Request Changes: after a restart the history is empty. Expected the same rows in the same order. Fix it, add a test that restarts on the same database file, and run npm run verify again.
```

Kiro fixes it, verifies again and asks again. Repeat your own check, because an earlier pass does not count for changed code. If the same check fails three times, use the [escalation step](#7-when-something-goes-wrong). All four runs passed first time, so this failure path is based on AI-DLC's documented behavior and has not been exercised here.

Two more prompts may appear, at the checkpoint or after it. If Kiro suggests a new chat because it summarized the old one, you can carry on or resume in a new chat; both are safe. When it asks how to continue, reply `Review each checkpoint`.

### 6.5 Build and Test (3.6), then commit

Kiro reruns the tests and fills in a target table. It marks browser checks **Unverified**, because only you can run them. That is correct.

Make sure everything is committed. CI checks committed code. Kiro may already have committed the app in 3.5, so this block commits only what is left. In the second terminal, press `Ctrl+C` if the server is running, then:

```bash
git add -A -- ':!aidlc' ':!.kiro' &&
{ git diff --cached --quiet || git commit -m 'Add Task Timer'; } &&
git ls-files &&
npm run ci:local
echo $?
```

Read the list of committed files: it should hold your app, tests, scripts, `.github/`, `.gitignore` and `AGENTS.md`, and nothing under `data/`. **Success is `0` on the last line**, which `echo $?` prints. Any other number means a step failed: read the lines above it. The closing message from `ci:local` is generated, so its wording varies between runs and may be missing.

If project files are uncommitted, `ci:local` should list them, refuse to run and exit with a non-zero number. That refusal is intended, and its wording varies too.

Then answer the gate. List **only** what you really checked:

```text
Approve, and record my hand checks in test-results.md. I checked the page in <browser and version> on <operating system> and these passed: <your list from the table>. I did not test with a screen reader or with a wrong browser clock, so leave those unverified. The project files are committed.
```

### 6.6 CI Pipeline with no remote (3.7)

Do not add a remote or push. Kiro runs `ci:local` on your commit and asks how to use it:

```text
Keep the hand checks separate from the release gate. I run npm run ci:local by hand after each commit; no Git hook. There is no remote, so the hosted workflow stays unrun: record that as a limit. Done.
```

Then `Looks correct`. If Kiro lists open findings, reply `Accept both as known limits` or ask for a fix, and confirm the new summary.

| QA checks before the last approval | Where |
|---|---|
| `ci:local` ran on the commit you have now (`git rev-parse HEAD`) | `construction/ci-pipeline/ci-config.md` |
| The gate is `npm run verify` plus `npm run ci:local` | `construction/ci-pipeline/quality-gates.md` |
| The unrun hosted workflow and the accepted findings are listed as limits | `verification/phase-check-construction.md` |

Kiro says `This is the last stage, so approving it completes the workflow.` It may instead show `Approve - Complete workflow`. Reply `Approve`.

### 6.7 Phase 4 and the finish

The MVP profile has no Operation phase, so nothing is deployed. Confirm the end state:

```text
/aidlc --status
```

```text
Current Stage:  CI Pipeline (3.7)
Status:         Completed
Completion:     18/18 stages (100%), skipped: Contract Design
```

If the status is still `Running`, a gate is open. Type `/aidlc` to see it. When you are done, stop the server and `/quit`. Keep the folder until you have copied your worksheet, then delete it.

## 7. When something goes wrong

**Resume from anywhere.** Your work is saved in the lab folder, not in the chat. This was tested in the first run:

```bash
cd "<your lab path>" && kiro-cli chat --v3 --model claude-opus-5.5
```

```text
/aidlc
```

Kiro says "Picking up where we left off" and repeats the open question.

**Before retrying anything that writes files**, look first: `/aidlc --status` for the open gate, and `git status --short` in the second terminal for what changed. Retry once. If it fails again, escalate.

| Symptom | Check | Retry or resume | Escalate when |
|---|---|---|---|
| `Not logged in` | `kiro-cli whoami` | `kiro-cli login`, then resume | Login fails twice: your Kiro administrator |
| Model unavailable * | `kiro-cli chat --v3 --list-models --format plain` | Relaunch with a listed model, then `/aidlc` | No Opus or Sonnet model is listed |
| Rate limit, quota or API error * | The message, and your credit balance | Wait as long as it says, then send `/aidlc` once | It repeats, or the credits are used up |
| You chose "Don't trust" * | You are in the lab folder | Relaunch and choose **Trust, continue** | Policy blocks trusting folders |
| You denied a tool by mistake * | Kiro's last message | "Try that command again", then allow it once | The command reaches outside the lab |
| The chat closed or the laptop slept | `/aidlc --status` | Resume as above | The status names no active work and you are in the right folder |
| Nothing happens | `1 agent running`? A tool approval waiting? | Wait, or answer it | No change after 15 minutes |
| "That doesn't tell me which..." | You answered a different prompt | Answer the question shown | |
| Kiro starts without `aidlc` in the bottom line * | `aidlc doctor` in the lab folder | Rerun `aidlc config --harness kiro --yes`, relaunch | `doctor` reports a problem |
| `/aidlc` offers to start new work * | `pwd` | Go to the lab folder and resume | |
| `ci:local` refuses to run (wording varies) | The files it lists | Commit them, run it again | |
| Coverage below 80% | The uncovered lines in the table | Ask for tests on those lines. Never lower the floor. | Three attempts fail |
| Port already in use | The startup message names the port | `PORT=3001 npm start` | |
| `ENOSPC` or disk full * | `df -h .` | Free some space, then resume | |
| The date in the folder name looks wrong | It uses UTC | Use the path Kiro prints | |

Rows marked * follow the tools' documentation and were not reproduced in the live runs.

**Escalate** by opening a [GitHub issue](https://github.com/kangks/aidlc-payments-labs/issues). Send the versions from the preflight, the stage from `/aidlc --status`, the last error and what you tried. Issues are public: never paste credentials, account details or confidential code. Remove names, email addresses, account IDs, login codes and home-folder paths first.

**Completely stuck in 3.5?** A small working version of the app is in `workshop-runs/fixtures/mvp-task-timer`. It has 13 passing tests and 90.91% line coverage. Use it to compare structure and tests, or to practise the checks. Its file names, endpoints and `ci:local` wording differ from yours. Copying it into your lab does not complete the workflow.

## 8. Worksheet

Fill one in at 2.2 or 2.3, at the checkpoint, and at the finish.

```text
Stage and gate:
Who decided, and who reviewed:
Requirement and acceptance check:
Decision and reason:
Evidence (command, result, revision, file):
Still open or unverified:
```

**Example 1: Request Changes at 2.2**

| Field | Entry |
|---|---|
| Stage and gate | 2.2 Practices Discovery, stage approval |
| Who | Engineer decided. QA role read by the same person. |
| Requirement | Tests and `ci:local` must be allowed to run |
| Decision and reason | Request Changes. The rule "never write outside this folder" would forbid the clean clone and the temporary databases. |
| Evidence | `discovered-rules.md` now allows the system temporary directory "for exactly two uses", each removed afterwards |
| Still open | None. Approved on the second review. |

**Example 2: skeleton checkpoint at 3.5**

| Field | Entry |
|---|---|
| Stage and gate | 3.5 Code Generation, checkpoint |
| Requirement | FR5.1 and FR5.2: saved history and a running session both survive a restart |
| Decision and reason | Approve. The restart worked in the tests and in the browser. |
| Evidence | `npm run verify`: 37 of 37 pass, 93.61% lines over `src/`. Chrome 159: the same start time after a restart, and two rows in the same order. |
| Still open | R-01, interrupting `ci:local` can leave a temporary clone. R-02, no test for a symlink in `public/`. Both accepted. |

**Example 3: finish at 3.7**

| Field | Entry |
|---|---|
| Stage and gate | 3.7 CI Pipeline, last approval |
| Requirement | Tests run in CI before a release |
| Decision and reason | Approve. A clean clone of the commit passes, and there is no remote to merge to. |
| Evidence | `npm run ci:local` on `770a7fe`, exit 0. `/aidlc --status`: Completed, 18/18. |
| Still open | Hosted workflow never run. Not run on Node.js 24. Screen reader and wrong-clock checks not done. |

**Example 4: a blocked gate**

| Field | Entry |
|---|---|
| Situation | `npm run verify` passes, but after a restart the page shows no history |
| QA decision | Block the checkpoint |
| Steering | The Request Changes message in section 6.4 |
| Needed to unblock | A new restart test, `npm run verify` passing again, and hand checks 5 to 7 repeated |

This last example is illustrative. It did not happen in any live run.

## 9. Self-check

1. **Which prompt lets AI-DLC run `npm run verify`, and does it approve any code?** The verification prompt in 2.9. No. It authorizes that command only.
2. **What does `Approve Plan` at 3.5 allow?** Building what the plan describes. Whether it works is decided at the checkpoint.
3. **`verify` passes at 85%. What else do you check in the table?** That every file in `src/` is listed.
4. **Why commit before 3.7?** `ci:local` tests a clean clone of the commit, so a file you forgot to commit makes it fail.
5. **What may you not claim at the end?** That the hosted workflow works, or anything about the page you did not check yourself.

## 10. Next steps

Take one item from your own backlog and write down:

1. The profile it fits, using the [profile guide](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/workflow-profiles.md).
2. The gate QA should own, and the evidence they need there.
3. The exact command that proves it, and what that command does not cover.
4. The links you would put in the pull request: intent, approved plan, test results and accepted limits.

For real work, use synthetic data and your team's rules in Practices Discovery. Hosting, monitoring and incident response belong to a profile with an Operation phase. [Phases and stages](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/04-phases-and-stages.md) · [Interaction modes](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/07-interaction-modes.md) · [Quick reference](workshop-quick-reference.md)

## 11. What was tested

| Item | Status |
|---|---|
| First run, kickoff to `Completed` | An automated operator typed the replies. 842 credits, 18/18 stages, 37/37 tests, 93.61% line coverage. |
| Second run, following an earlier version of this manual as a learner | An AI agent, not a person. 2 h 37 min, 1,049 credits, 18/18 stages, 44/44 tests, 93.06% line coverage. |
| Third run, following this manual as a learner before the last text fixes | An AI agent, not a person, with `--trust-workspace`. 2 h 23 min, 840 credits, 18/18 stages, 41/41 tests, 98.40% line coverage, 30 tool approvals (one denied). A second agent rechecked the result. |
| Fourth run, following the published page | An AI agent, not a person. 2 h 16 min, 748.5 credits, 18/18 stages, 30/30 tests, 95.41% line coverage, 17 tool approvals. A second agent rechecked the result. The 6.5 commit block failed because Kiro had already committed; it was corrected and tested on copies of that lab. |
| Environment for all four | macOS, Kiro CLI 3.14.0, `claude-opus-5.5`, AI-DLC 2.11.4, Node.js 26.13.1 |
| Browser checks 1 to 8 | Passed in all four runs. The first three used headless Chrome 159. The second run's app had no Retry button, so check 5 used a reload. The third and fourth used Retry. |
| Fallback sentence | Used in the second run: added to the replies at 2.3 and 3.2, and sent as a separate follow-up at 3.4. Adding it to the 3.4 reply is new. |
| Generic 3.3 reply | Used in the second run |
| Accepting findings by number at the checkpoint | Used in the second run, for R-01 to R-05 |
| Replies changed after the first two runs (1.1, 1.6, 2.2, 3.4) and the 2.4 Request Changes | Used in the third run |
| Changed after the fourth run: the 6.5 commit block, the 6.5 gate reply (`The project files are committed.`) and explanatory text | The block was tested outside Kiro on copies of the fourth lab. **The new 6.5 reply has not been typed in Kiro.** |
| The checkpoint Request Changes example | Not tested |
| Preflight | `GO`, missing tools, unavailable model and busy port. The "not signed in" line was not triggered. |
| Setup block | Success, and a failing `aidlc` |
| Resume in a new chat | Tested after the checkpoint (first run) and at the end of Phase 2 (fourth run) |
| A denied tool request | Once, in the third run; the build continued |
| A failed checkpoint, rate limits, recovering from a mistaken denial, first-time sign-in | Not tested |
| The `Trust this workspace?` menu | Worked in the fourth run |
| Node.js 24, Linux, the hosted GitHub Actions workflow | Not tested |
| Timing with a human first-time participant | Not done |

The wording in your run will differ, because a model writes it. The decisions and their order should not.
