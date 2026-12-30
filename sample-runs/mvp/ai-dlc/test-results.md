# Test Results: Task Timer

**Inputs:** task-timer `code-generation-plan.md`, `unit-test-instructions.md` and `code-summary.md`. Runs made on 2026-12-30 on macOS with Node.js v26.13.1, against commit `8ddefdd` ("Add task timer") on `main`.

## Build Status

Success. There is no build step; the code runs as written (`build-instructions.md`).

## Commands Run

| Command | Exit | Result |
|---|---|---|
| `node --test test/package.test.js test/load-all-modules.test.js test/timer-store.test.js test/timer-server.test.js test/server-integration.test.js` (unit-scoped command from `unit-test-instructions.md`) | 0 | 30 tests, 30 pass, 0 fail, 0 skipped |
| `npm run verify` (full suite with the coverage floor) | 0 | 30 tests, 30 pass; line coverage 95.41% over `src/` |
| `npm run ci:local` | 0 | verified commit `8ddefdd6f524cfee20a54f4f9b626e856e8a9a1f` in a clean clone: 30 pass, 95.41% line coverage, then `ci:local: passed` |

## Coverage Report (`npm run verify`, Node built-in coverage)

| File | Line % | Branch % | Functions % | Uncovered lines |
|---|---|---|---|---|
| `src/timer-server.js` | 93.75 | 88.89 | 97.14 | 197-203, 229-232, 277, 294-295, 300-302, 325-326, 330-331 |
| `src/timer-store.js` | 100.00 | 100.00 | 100.00 | none |
| All files | 95.41 | 91.53 | 98.00 | |

## Failure Details

None. No test failed.

## Hand Check of the Page (real browser)

The engineer checked the page by hand in Chrome [version not verified] on macOS [version not verified] (reported at the task-timer checkpoint and again at the Build and Test approval). These passed:

- Opening the page.
- Starting a session with the keyboard: Tab, then Enter.
- Reload while a session runs.
- The unreachable state, with Retry.
- Stop, and the history order.
- A server restart.
- No sideways scrolling at 360 px width.

Left unverified, as the engineer asked:

- Use with a screen reader (live-region announcements, AC1.1.7, NFR6).
- A wrong browser clock (the elapsed time relies on the server's time, FR7.2).

Also not yet checked in a browser: the rejection from an out-of-date second tab, the full set of focus rules (FR7.7), button size at phone width, and the colour-contrast and heading points of AC1.1.8.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| TC-COV | Testing Contract scope floor; NFR8.1 | line coverage over `src/` at least 80% | 95.41% | `npm run verify` exit 0 | build-and-test | Met |
| TC-TESTS | Testing Contract strategy | unit and integration tests pass | 30 of 30 pass | `npm run verify`; unit-scoped command | build-and-test | Met |
| TC-CI | Testing Contract scope floor ("Run the selected tests in CI before merge.") | tests run in CI before merge | not checked here | CI Pipeline, later in this plan, sets up CI to run these tests before merge | ci-pipeline | N/A |
| NFR1.1 | `security-requirements.md` | listens on 127.0.0.1 only | startup line and answer on 127.0.0.1 | `test/server-integration.test.js` | build-and-test | Met |
| NFR1.4 | `security-requirements.md` | foreign Origin on Start and Stop gets 403, nothing changes | 403, state unchanged | `test/timer-server.test.js` | build-and-test | Met |
| NFR1.5 | `security-requirements.md` | paths outside `public/` get 404 | 404 | `test/timer-server.test.js` | build-and-test | Met |
| NFR1.6 | `security-requirements.md` | database outside the folder stops startup | one failure line, non-zero exit | `test/server-integration.test.js`, `test/timer-server.test.js` | build-and-test | Met |
| NFR1.7 | `security-requirements.md` | request body ignored | ignored | `test/timer-server.test.js` | build-and-test | Met |
| NFR2.1 | `tech-stack-decisions.md` | no dependencies or devDependencies | none | `test/package.test.js` | build-and-test | Met |
| NFR3.1 | `tech-stack-decisions.md` | `engines.node` `>=24` | `>=24` | `test/package.test.js` | build-and-test | Met |
| NFR5.1 | `reliability-requirements.md` | Start and Stop all or nothing | rollback leaves the store usable and unchanged | `test/timer-store.test.js` | build-and-test | Met |
| NFR5.4 | `reliability-requirements.md` | two requests together: one 200, one 409 | one 200, one 409 for Start and for Stop (handled one after the other) | `test/timer-server.test.js` | build-and-test | Met |
| NFR5.5 | `reliability-requirements.md` | 500, nothing stored, one line, server keeps running | as expected | `test/timer-server.test.js` (stand-in store) | build-and-test | Met |
| NFR5.6 | `reliability-requirements.md` | SIGTERM exits 0, running session stays | as expected | `test/server-integration.test.js` | build-and-test | Met |
| NFR5.7 | `reliability-requirements.md` | sessions survive a restart | as expected | `test/server-integration.test.js`, `test/timer-store.test.js` | build-and-test | Met |
| NFR9.1 to NFR9.4 | `observability-requirements.md` | one startup line; one failure line; one error line per 500; nothing else | as expected | `test/server-integration.test.js`, `test/timer-server.test.js` | build-and-test | Met |
| AC2.1.4 | `stories.md` | `ci:local` verifies the committed revision in a clean clone and removes it | passed on `8ddefdd`; no clone left after the passing run | `npm run ci:local` exit 0 | build-and-test | Met |
| CI-LOCAL-PATHS | `cicd-pipeline.md` steps 1, 3 and 7 (A-ID2, A-ID3) | refusal, no-repository, no-commit and interrupted runs behave as designed and leave no clone | not run; code review found the clone is not removed when interrupted during `git clone` | review findings R-01, R-03 | build-and-test | Unverified |
| PERF | `performance-requirements.md` | no numeric target | none | `performance-requirements.md` Decision | build-and-test | N/A |
| PAGE-CORE | FR7.2, FR7.3, FR7.4, FR7.6, FR7.8 (no sideways scroll), AC1.3.3 | open, start by keyboard, elapsed, reload, stop, history order, unreachable with Retry, restart, no sideways scroll at 360 px | work | engineer's hand check in Chrome [version not verified] on macOS [version not verified] | build-and-test | Met |
| PAGE-REST | FR7.5, FR7.7, NFR6; AC1.1.4, AC1.1.7, AC1.1.8 | second-tab rejection, full focus rules, screen reader announcements, button size and contrast, wrong browser clock | not checked in a browser; the engineer left the screen reader and the wrong clock unverified | hand check pending | build-and-test | Unverified |

## Accepted Failure

CI-LOCAL-PATHS is Unverified and its clean-up on interruption is a known defect. The engineer accepted it at the task-timer checkpoint: "I accept R-01, R-02, R-03, R-04, R-05 and R-06 as known limits." It is recorded here as an accepted failure and the stage goes on to its approval gate. PAGE-REST is a browser check that has not been run yet, and the gate says so.
