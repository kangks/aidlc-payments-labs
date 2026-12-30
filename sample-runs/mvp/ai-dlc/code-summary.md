# Code Summary: task-timer

Built from the approved `code-generation-plan.md` and committed on `main` as `8ddefdd` ("Add task timer"). `npm run verify` and `npm run ci:local` both exit 0.

## Files Created

| Path | What it is |
|---|---|
| `package.json` | `"type": "module"`, `engines.node` `>=24`, scripts `start`, `verify`, `ci:local`; no dependencies |
| `src/timer-store.js` | TimerStore: one SQLite connection, table `sessions` (`id`, `started_at`, `stopped_at`, `duration_ms`), Start and Stop in immediate transactions with rollback on any error |
| `src/timer-server.js` | TimerServer: `readSettings`, `startServer`, `StartupError`, `main`; request checks in the order path, method, Origin, store; startup, failure and error lines; shutdown on SIGINT or SIGTERM |
| `public/index.html`, `public/app.js`, `public/style.css` | the page, following `interaction-spec.md` |
| `scripts/ci-local.js` | `npm run ci:local` |
| `.github/workflows/verify.yml` | GitHub Actions: push and pull request to `main`, ubuntu-latest, Node.js 24, `npm run verify` |
| `test/helpers.js` | temporary-folder, HTTP-request and free-port helpers for the tests |
| `test/package.test.js`, `test/load-all-modules.test.js`, `test/timer-store.test.js`, `test/timer-server.test.js`, `test/server-integration.test.js` | the automated tests |

## Files Modified

- `.gitignore`: one line, `data/`, added after `# END AI-DLC:gitignore` (FR5.3); nothing else changed.

## Key Implementation Decisions

- `verify` runs `node --test --experimental-test-coverage --test-coverage-include=src/**/*.js --test-coverage-lines=80 test/*.test.js`. The flags were checked with `node --help` on v26.13.1; a run with a higher threshold fails, so the floor is enforced. The 80% figure was never changed.
- The integration tests run the server as its own process, and those runs count toward coverage, which is how `main()` and startup are covered.
- `start(now)` and `stop(now)` return `{ ok, reason?, state }`. A rejection is a value; an unexpected error throws after rollback.
- Page-file paths are checked as sent, without normalising the URL first. An encoded `..`, `%2F` and a malformed encoding all get a plain 404.
- Request bodies are discarded unread.
- The in-process server tests use their own small `public/` folder in a temporary folder.
- The page shows the server's rejection reason as given.

## Test Coverage Summary

- 30 automated tests, all passing (the plan estimated about 36; every listed case is covered, some grouped into one test).
- Line coverage over `src/`: 95.41% overall (`timer-store.js` 100%, `timer-server.js` 93.75%), against the 80% floor.
- The same result came from the clean clone `npm run ci:local` made of `8ddefdd`. No temporary folder was left behind and no `data/` folder was created in the project.

## Tests Written but Not Executed, and Checks Not Run

- The page hand check (plan Step 8) has not been done yet. It is the engineer's: `npm start`, then the checklist in `unit-test-instructions.md`.
- `scripts/ci-local.js` has no automated test (it is outside the coverage floor). Its passing path was run for real; its refusal, signal and failure paths were not run.
- The GitHub Actions workflow is unproven until the project is pushed, and the project rules forbid pushing for this work.

## Deviations from the Plan

- `test/helpers.js` was added for shared test helpers. It is not named in the plan or in `unit-test-instructions.md`.
- `AGENTS.md` and `.gitignore` were also committed in `8ddefdd`. Both were untracked before this work, and `npm run ci:local` refuses to run while files outside `aidlc/` and `.kiro/` are uncommitted. Their content is unchanged apart from the `data/` line in `.gitignore`. `aidlc/` and `.kiro/` were not committed.
- The coverage pattern in the `verify` script is unquoted. It works with npm's default `sh`, but would not if npm's script shell were set to zsh.
