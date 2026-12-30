# Code Generation Plan: task-timer

## Summary

- Builds: the whole Task Timer: SQLite storage, the 127.0.0.1 server, the browser page, and the verify, ci:local and GitHub Actions checks
- Touches: package.json, src/timer-store.js, src/timer-server.js, public/, scripts/ci-local.js, test/, .github/workflows/verify.yml, and one added `data/` line in the existing .gitignore
- Tests: about 36 automated tests (unit and integration, Node's built-in runner, 80% line floor over src/), plus a hand check of the page

## Context

**Inputs:** `unit-of-work.md` (U1 task-timer), `requirements.md`, Functional Design `functional-spec.md`, `rules.md` and `entities.md`, NFR Design `security-design.md` and `performance-design.md`, Infrastructure Design `infrastructure-specification.md`, and the other design files of this Unit (`reliability-design.md`, `observability-design.md`, `logical-components.md`, `cicd-pipeline.md`).

- Greenfield; Node.js 24 or later (this machine runs v26.13.1); no npm dependencies; ES modules, `node:` imports, 2-space indentation, semicolons, single quotes, camelCase names, kebab-case file names (`team.md` Code Style).
- Two src modules, as decided in Domain Design: `src/timer-store.js` (TimerStore, the only module that uses SQLite) and `src/timer-server.js` (TimerServer).
- Methodology: test-after, in the team's order: storage, then server, then page; each src layer's tests are written and run before the next layer starts (`team.md` Testing Posture).
- `.gitignore` and `AGENTS.md` were in the project before this work and are the person's. `AGENTS.md` is not touched. `.gitignore` gets one added line, `data/`, below the existing AI-DLC block, because FR5.3 requires `data/` to be ignored by git and the work cannot meet it otherwise; nothing already in the file changes.

## Steps

### Step 1: Project skeleton and production configuration (US2.1)

- [x] Create `package.json`: `"name": "task-timer"`, `"private": true`, `"type": "module"`, `"engines": { "node": ">=24" }`, scripts `start` (`node src/timer-server.js`), `verify` (Node's built-in test runner over `test/` with built-in coverage limited to `src/`, failing below 80% lines), `ci:local` (`node scripts/ci-local.js`); no `dependencies` or `devDependencies` (NFR2.1, NFR3.1, BR5.5).
- [x] Add `data/` on its own line after the `# END AI-DLC:gitignore` line of the existing `.gitignore` (FR5.3; A-ID5), leaving every existing line as it is.
- [x] Every script calls `node` directly, with no shell operators or environment-variable syntax (NFR4.1); no flag hides warnings (NFR3.2).

### Step 2: Test runner readiness (US2.1)

- [x] Confirm the built-in coverage flags on this Node version (`node --help`) and write the exact `verify` script: run every `test/*.test.js` file, include only `src/` in coverage, fail below 80% line coverage (FR8.1, BR5.1). Never lower the 80% figure.
- [x] Write `test/package.test.js`: `package.json` has no `dependencies` or `devDependencies` and `engines.node` is `>=24` (AC2.1.5).
- [x] Write `test/load-all-modules.test.js`: lists every `.js` file in `src/` and imports each, so every module is counted in coverage (AC2.1.2, BR5.2).
- [x] Run the unit-scoped command from `unit-test-instructions.md` once to prove the runner works.

### Step 3: TimerStore - implement (US1.1, US1.2, US1.3, US1.4)

`src/timer-store.js`, the storage layer and the timer rules (BR1.1 to BR1.8, BR2.1 to BR2.3, BR3.9).

- [x] `openStore(dbPath)`: create the file's folder when missing, open the file with Node's built-in SQLite through one connection kept for the store's life (NFR5.4), fail with a clear error when the file cannot be opened or is not a valid SQLite database (A7), and create the table when missing (NFR5.7).
- [x] Table `sessions`, one row per Session entity (`entities.md`), with columns `id` (integer primary key, autoincrement, never reused), `started_at` (integer milliseconds, required), `stopped_at` (integer milliseconds, empty while running) and `duration_ms` (integer milliseconds, empty while running). No other table, column or index.
- [x] `start(now)`: in one immediate transaction (write lock taken first), reject with "A session is already running." when a row has no `stopped_at`, else insert `started_at = now`; commit; return the new state (BR1.1 to BR1.3).
- [x] `stop(now)`: in one immediate transaction, reject with "No session is running." when no row is running, else set `stopped_at` to `now` or `started_at` when `now` is earlier, and `duration_ms = stopped_at - started_at`; commit; return the new state (BR1.4 to BR1.7).
- [x] Any error inside a transaction rolls it back before it is reported, so the connection stays usable (BR1.8, NFR5.5). No `await` between begin and commit.
- [x] `getState()`: `running` (`{ id, startedAt }` or `null`) and `history` (completed rows ordered by `started_at` descending, then `id` descending, all of them) (BR2.1 to BR2.3, BR2.5).
- [x] `close()`.
- [x] The current time is always passed in; the store never reads a clock (A-DD1).

### Step 4: TimerStore - write and run its tests (US1.1 to US1.4)

`test/timer-store.test.js`, each test with its own temporary database in the system temporary directory, removed afterwards (AC2.1.3, BR5.3):

- [x] Start when idle records `startedAt = now` (AC1.1.1).
- [x] Start while running is rejected and changes nothing (AC1.1.2).
- [x] Stop at T plus 5,000 gives stop T plus 5,000 and duration 5,000 (AC1.2.1).
- [x] Stop when idle is rejected and changes nothing (AC1.2.2).
- [x] Stop with a clock earlier than the start gives stop = start and duration 0 (AC1.2.3).
- [x] History order C, B, A for sessions (100, id 1), (200, id 2), (200, id 3) (AC1.3.1).
- [x] A running session is not in the history; an empty store gives an empty list (AC1.3.2, AC1.3.3).
- [x] Reopening the same file returns the completed sessions unchanged and the running session with its start (AC1.4.1, AC1.4.2).
- [x] A missing folder is created; a file that is not SQLite fails to open (AC1.4.3, A7).
- [x] Run the store tests and fix the code until they pass.

### Step 5: TimerServer - implement (US1.1 to US1.4)

`src/timer-server.js`, the API layer, settings, startup and shutdown (BR2.4, BR2.5, BR3.1 to BR3.11; `security-design.md`; `reliability-design.md`; `observability-design.md`). Three separate exported steps, so each startup criterion can be tested on its own:

- [x] `readSettings(env, cwd)`: `PORT` (default 3000; a whole number from 1 to 65535, else a failure naming the port) and `TASK_TIMER_DB` (default `data/task-timer.db`), made absolute from `cwd`; the path must lie inside `cwd`, checked by path comparison (not a text prefix), else the failure "outside the project folder" (BR3.3, NFR1.6).
- [x] `startServer({ port, dbPath, store, now, publicDir, errorLog })`: opens the store (or takes a given one, for tests), binds to the literal `127.0.0.1` (NFR1.1), and returns the listening server and its address. Port 0 is accepted here only for tests.
- [x] Request handling in this order (`security-design.md`): path (unknown `/api/` path gives JSON 404; missing page file gives a plain 404), method (wrong method on an `/api/` path gives JSON 405; on a page file a plain 405), then for `POST /api/start` and `POST /api/stop` the Origin check (present and not exactly `http://127.0.0.1:<port>` gives 403 "Requests from other websites are not accepted."), then the store. The query string is ignored; a malformed percent-encoding or a path outside `public/` gives a plain 404 (NFR1.5). Request bodies are never read (BR3.10).
- [x] Replies: 200 with `running`, `history`, `serverNow`; 409 with `reason` and the state; 403, 404 and 405 with `reason` and `serverNow`; 500 with "The database could not be updated." and `serverNow`, one line `Task Timer error: <method> <path>: <reason>` on standard error, and the server keeps running (BR2.4, NFR5.5, NFR9.3). Nothing is printed for any other request (NFR9.4).
- [x] Clean shutdown on SIGINT or SIGTERM: stop accepting connections, let requests in progress finish, close the store, exit 0 (BR3.8, NFR5.6).
- [x] `main()`: read settings from the process, start, print `Task Timer on http://127.0.0.1:<port>` on standard output; on any startup failure print one line `Task Timer could not start: <port or file>: <reason>` on standard error and exit 1 (BR3.4, BR3.5, NFR9.1, NFR9.2). It runs only when the file is started directly by `npm start`.

### Step 6: TimerServer - write and run its tests (US1.1 to US1.4)

`test/timer-server.test.js` (in-process server on a free port with a temporary database):

- [x] `GET /api/state` returns `running`, `history` and `serverNow` (AC1.1.6, BR2.5).
- [x] Start then Stop replies 200 with the new state (AC1.1.1, AC1.2.1).
- [x] Start while running and Stop while idle reply 409 with the reason and the state (AC1.1.2, AC1.2.2).
- [x] Two Start requests together give one 200 and one 409; two Stop requests together likewise (AC1.1.3, AC1.2.4, NFR5.4).
- [x] A foreign `Origin` on Start and Stop gives 403 and changes nothing; the own `Origin` and no `Origin` succeed (NFR1.4).
- [x] Unknown path gives 404 and wrong method gives 405, both changing nothing (AC1.4.5).
- [x] The page file is served; a path outside `public/` and a malformed encoding give 404 (NFR1.5).
- [x] A request body with a start time is ignored (BR3.10).
- [x] A stand-in store that fails once gives 500 and one error line, and the next request succeeds (AC1.2.5, NFR5.5, NFR9.3).
- [x] Ordinary requests print nothing (NFR9.4).
- [x] `readSettings`: defaults, `PORT` not a number, `TASK_TIMER_DB` inside and outside the folder, including a sibling folder whose name starts with the folder's name (BR3.3).

`test/server-integration.test.js` (the server started as its own process with `node src/timer-server.js`, its working folder a new temporary folder, removed afterwards, so the default `data/task-timer.db` is created there and the project's own `data/` is never touched):

- [x] Startup prints exactly one line with the 127.0.0.1 address, and the server answers there (AC1.1.9, AC1.4.5).
- [x] With no `data/` folder, `data/task-timer.db` is created with an empty history; `TASK_TIMER_DB` naming another file inside the folder is used (AC1.4.3).
- [x] A taken port, a `PORT` that is not a number, an unopenable file and a file outside the folder each print exactly one failure line and exit non-zero (AC1.4.4).
- [x] Two completed sessions and a running session survive a restart; Stop measures from the original start (AC1.4.1, AC1.4.2).
- [x] SIGTERM ends the server with exit code 0 and the running session is still running after a restart (BR3.8).
- [x] Run the server tests and fix the code until they pass.

### Step 7: TimerPage - implement (US1.1, US1.2, US1.3)

`public/index.html`, `public/app.js`, `public/style.css`, plain HTML and JavaScript with no build step, following the Refined Mockups `interaction-spec.md` and `rules.md` BR4.1 to BR4.7:

- [x] States loading, idle, running, busy and unreachable, with the button, status line, elapsed line, message line and focus rules of `interaction-spec.md` (BR4.1, BR4.2).
- [x] Elapsed time from `serverNow`, the browser's monotonic clock since the reply and `startedAt`, rounded down to whole seconds, 0:00:00 below zero, paused while unreachable (BR4.3).
- [x] Any non-200 reply (403, 404, 405, 409, 500) shows its reason in the message line and shows the state from the reply or reloads it (BR4.4, A-NFR6); no answer gives "Cannot reach the server." with a focused Retry (BR4.5).
- [x] Local date and time, H:MM:SS durations, "No sessions yet" (BR4.6).
- [x] `lang`, one h1 "Task Timer", h2 "Current session" and "History", header and main landmarks, native buttons and an `ol`, a polite live region for the status and message lines (the elapsed line is not live), a visible focus outline, no colour-only status, contrast at least 4.5:1, buttons at least 44 by 44 CSS pixels, stacking below 30rem (BR4.7).
- [x] `data-testid` attributes on the Start, Stop and Retry buttons, the status, elapsed and message lines, and the history list.

### Step 8: TimerPage - hand check (US1.1, US1.2, US1.3, US1.4)

- [ ] The browser code is outside the coverage floor and is checked by hand (`team.md` Testing Posture), following the checklist in `unit-test-instructions.md`: start, live elapsed time, stop, history order, restart, unreachable and Retry, keyboard only, phone width. The engineer runs it; the result is recorded in `code-summary.md`.

### Step 9: CiLocalCheck and the GitHub Actions workflow (US2.1)

- [x] `scripts/ci-local.js` as in `cicd-pipeline.md`: refuse with one line and the list of paths when files outside `aidlc/` and `.kiro/` are uncommitted (A-ID2, A-ID3); fail with one line when the folder is not a git repository or has no commit; clone `HEAD` into a new folder in the system temporary directory and print the commit; run `npm run verify` there; remove the folder whether verify passed, failed or was interrupted by SIGINT or SIGTERM; exit with verify's result (FR8.4, BR5.4).
- [x] `.github/workflows/verify.yml`: on `push` and `pull_request` to `main`, one job on `ubuntu-latest`, check out, set up Node.js 24, run `npm run verify`; no caching, no secrets (FR8.5, NFR4.2, A-ID1).

### Step 10: Environment and build check

- [x] Run `npm run verify` and confirm every test passes and line coverage over `src/` is at least 80% (AC2.1.1). If coverage is short, add tests; never lower the floor.
- [x] Commit the work directly on `main` with the message `Add task timer`, with no branch, no squash and no push (`team.md` Way of Working).
- [x] Run `npm run ci:local` on that commit and confirm it exits 0 and leaves no folder behind (AC2.1.4).

### Step 11: Documentation and traceability

- [x] Short comments at the top of each src module and script saying what it does.
- [ ] The conductor writes `code-summary.md`, `traceability.json` and `source-manifest.json` after the build, from the developer's account of the files it wrote.

## Story Traceability

| Story | Plan steps |
|---|---|
| US1.1 Start a session and watch it run | 3, 4, 5, 6, 7, 8 |
| US1.2 Stop the running session | 3, 4, 5, 6, 7, 8 |
| US1.3 Review my completed sessions | 3, 4, 5, 6, 7, 8 |
| US1.4 Keep everything across a restart | 3, 4, 5, 6, 8 |
| US2.1 Check the evidence with one command | 1, 2, 9, 10 |

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "Build each src layer in dependency order (storage, then server), then write and run that layer's tests before starting the next layer; browser code in public/ is checked by hand.",
  "scope": "mvp",
  "test_strategy": "standard",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: The engineer chose \"tests after each src layer\" in the interview (Q3, option A). This matches the framework default for mvp and the Scope Definition assumption that tests are written with each layer.\n- **Ordering**: Build each src layer in dependency order (storage, then server), then write and run that layer's tests before starting the next layer; browser code in public/ is checked by hand.\n- `npm run verify` runs every unit and integration test with Node's built-in test runner and fails when line coverage over src/ is below 80%, using Node's built-in coverage.\n- One test loads every module in src/, so no server file escapes coverage.\n- Tests live in test/. No npm packages are used for testing or coverage.\n- Browser code in public/ is outside the coverage floor and is checked by hand: start, live elapsed time, stop, history order, and restart.\n- Integration tests cover the risks found in Feasibility: two quick Start requests (only one may succeed) and a server restart while a session runs.\n- `npm run ci:local` runs `npm run verify` in a clean clone of the committed revision, made in the system temporary directory and removed afterwards, and must pass before work is done; it stands in for CI because there is no remote.\n- Experimental Node warnings stay visible; a check passes or fails by its exit code."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:127668de0d8c04d6bc2dfbccc87898f184d3cea19840441019ccd0c637440a1d",
  "contract_sha256": "sha256:dc545736133f34ab0d434d64997f5227fb78bde43250fa3a2df16873e0fbdd5d"
}
```
