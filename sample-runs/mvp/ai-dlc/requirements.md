# Requirements: Task Timer

**Inputs:** `intent-statement.md` (Intent Capture), `scope-document.md` (Scope Definition), `team-practices.md` (Practices Discovery), the Rough Mockups wireframes and user flow, and `requirements-analysis-questions.md` (this stage). The project rules in `aidlc/spaces/default/memory/project.md` apply throughout.

## Intent Analysis

- **Goal:** a hands-on training exercise that produces a small, complete, working product: one engineer on their own machine starts a timed session, watches it run, stops it, and sees the history of completed sessions, with nothing lost across a server restart (`intent-statement.md`).
- **Type:** new product (greenfield).
- **Scope:** one thin end-to-end Unit, task-timer: storage, server and page (`scope-document.md`).
- **Complexity:** simple domain (one entity, two actions), with a few exacting rules: the server owns the clock, a rejected action changes nothing, at most one session runs, and the running session survives a restart.
- **Depth:** Standard.

## Functional Requirements

### FR1 Start a session

- **FR1.1** When no session is running, Start creates a running session whose start time is the server's current time in milliseconds since 1970 UTC, and replies with the new state.
- **FR1.2** When a session is already running, Start is rejected with a plain-language reason and changes nothing.
- **FR1.3** When two Start requests arrive at the same moment while idle, exactly one succeeds and the other is rejected as in FR1.2; there is never more than one running session.

Acceptance criteria:
- Given no session is running, When Start is requested, Then a running session exists with a start time taken from the server clock, And the reply shows it as running.
- Given a session is running, When Start is requested, Then the reply is a rejection with a reason, And the stored sessions are unchanged.
- Given no session is running, When two Start requests are sent together, Then one succeeds and one is rejected, And exactly one running session exists.

### FR2 Stop the running session

- **FR2.1** When a session is running, Stop sets its stop time to the server's current time in milliseconds and its duration to stop time minus start time in milliseconds, making it a completed session, and replies with the new state.
- **FR2.2** When no session is running, Stop is rejected with a plain-language reason and changes nothing.
- **FR2.3** If the server's current time is earlier than the start time when Stop is requested, Stop still succeeds, the stop time is set equal to the start time and the duration is 0.
- **FR2.4** When two Stop requests arrive at the same moment for one running session, exactly one succeeds and the other is rejected as in FR2.2.

Acceptance criteria:
- Given a session started at time T is running, When Stop is requested at time T plus 5,000 ms, Then the session is completed with stop time T plus 5,000 and duration 5,000.
- Given no session is running, When Stop is requested, Then the reply is a rejection with a reason, And the stored sessions are unchanged.
- Given a session started at time T is running and the clock reads T minus 1,000, When Stop is requested, Then the session is completed with stop time T and duration 0.
- Given one session is running, When two Stop requests are sent together, Then one succeeds and one is rejected, And the session is completed once.

### FR3 Current state and server time

- **FR3.1** The server returns the current state: the running session (its id and start time) or none.
- **FR3.2** Every reply from the server's data requests, including rejections, includes the server's current time in milliseconds.

Acceptance criteria:
- Given a session is running, When the state is requested, Then the reply includes its id and start time and the server's current time.
- Given no session is running, When the state is requested, Then the reply says none is running and includes the server's current time.
- Given any Start or Stop rejection, When the reply arrives, Then it includes the server's current time.

### FR4 History

- **FR4.1** The history contains completed sessions only, each with its id, start time, stop time and duration; a running session never appears in it.
- **FR4.2** The history is ordered by start time, newest first; when two sessions have the same start time, the one with the higher id comes first.
- **FR4.3** The whole history is returned at once, with no paging; with no completed sessions it is an empty list.

Acceptance criteria:
- Given completed sessions A (start 100, id 1), B (start 200, id 2) and C (start 200, id 3), When the history is requested, Then the order is C, B, A.
- Given a session is running, When the history is requested, Then it is not in the list.
- Given no completed sessions, When the history is requested, Then the list is empty.

### FR5 Persistence

- **FR5.1** Completed sessions are stored in a SQLite database file and are still returned after the server restarts.
- **FR5.2** A running session is stored, never held only in memory, and after a restart it is still running with its original start time.
- **FR5.3** The database file is `data/task-timer.db` by default and can be changed with the `TASK_TIMER_DB` environment variable; `data/` is ignored by git. On first run the folder and the file are created and the history is empty.

Acceptance criteria:
- Given two completed sessions, When the server is stopped and started again with the same database file, Then the history returns both, unchanged.
- Given a session started at time T is running, When the server restarts, Then the state shows it running with start time T, And Stop completes it with duration measured from T.
- Given no `data/` folder, When the server starts, Then it creates `data/task-timer.db` and the history is empty.
- Given `TASK_TIMER_DB` names another file in this folder, When the server starts, Then it uses that file.

### FR6 Server

- **FR6.1** `npm start` serves the app on 127.0.0.1, port 3000 by default, changeable with the `PORT` environment variable.
- **FR6.2** The server serves the files in public/ for the page.
- **FR6.3** If the server cannot start (the port is taken or invalid, or the database file cannot be opened or created), it exits with a non-zero code and prints a one-line message naming the port or file and the reason.
- **FR6.4** A request for an unknown path gets a not-found reply, and a request with the wrong method for a known path gets a method-not-allowed reply; neither changes anything.

Acceptance criteria:
- Given no `PORT` is set, When `npm start` runs, Then the app answers on http://127.0.0.1:3000 and not on other interfaces.
- Given port 3000 is already in use, When `npm start` runs, Then it exits non-zero with one line naming port 3000 and the reason.
- Given `TASK_TIMER_DB` points to a location that cannot be created, When the server starts, Then it exits non-zero with one line naming that file and the reason.
- Given the server is running, When an unknown path is requested, Then the reply is not-found and nothing changes.

### FR7 Page

- **FR7.1** One page: the current session and the Start and Stop buttons on top, the history below.
- **FR7.2** While a session runs, the page shows its start time and a live elapsed time that ticks every second, computed from the server's start time and the server's current time from the last reply.
- **FR7.3** Start and Stop are two buttons; the one that does not apply is disabled. Both are disabled while a request is in flight and while the server is unreachable.
- **FR7.4** Times are shown as local date and time; durations as H:MM:SS, rounded down to whole seconds. An empty history shows "No sessions yet".
- **FR7.5** When Start or Stop is rejected, the page shows the server's reason in a short plain message next to the buttons, then reloads the state from the server.
- **FR7.6** When the server cannot be reached, the page shows a message saying so with a Retry button that reloads the state.
- **FR7.7** Keyboard focus never rests on a disabled control: during a request it moves to the status line; after a successful Start it moves to Stop; after a successful Stop it moves to Start; after a rejection it moves to whichever button is enabled; when the server cannot be reached it moves to Retry.
- **FR7.8** The page is usable at phone width: the buttons and history entries stack, with nothing cut off or scrolled sideways, and every button is at least 44 by 44 CSS pixels.

Acceptance criteria (checked by hand, per `team-practices.md`):
- Given the page is open and idle, When the engineer clicks Start, Then both buttons disable during the request, And then Stop is enabled with focus, And the elapsed time starts ticking.
- Given a session runs, When the engineer clicks Stop, Then the session appears first in the history with its local times and H:MM:SS duration, And focus moves to Start.
- Given a session was started in another tab, When Start is clicked in an out-of-date tab, Then the server's reason is shown and the page reloads the state.
- Given the server is stopped, When the page makes a request, Then the unreachable message with Retry appears and both buttons are disabled.

### FR8 Checks

- **FR8.1** `npm run verify` runs every unit and integration test with Node's built-in test runner and fails when line coverage over src/ is below 80%, using Node's built-in coverage.
- **FR8.2** One test loads every module in src/, so no file escapes coverage measurement.
- **FR8.3** Tests use their own temporary databases in the system temporary directory, removed afterwards; they never touch `data/task-timer.db`.
- **FR8.4** `npm run ci:local` makes a clean clone of the committed revision in the system temporary directory, runs `npm run verify` in it, removes the clone afterwards, and exits with the verify result.
- **FR8.5** A GitHub Actions workflow file runs `npm run verify` on ubuntu-latest with Node.js 24, for use only if the project is ever pushed.

Acceptance criteria:
- Given the tests pass and line coverage over src/ is at least 80%, When `npm run verify` runs, Then it exits 0.
- Given line coverage over src/ falls below 80%, When `npm run verify` runs, Then it exits non-zero.
- Given a new module is added to src/, When `npm run verify` runs, Then that module is counted in the coverage report.
- Given a committed revision, When `npm run ci:local` runs, Then it verifies that revision in a clean clone, And no clone is left behind afterwards, And uncommitted changes are not included.

## Non-Functional Requirements

- **NFR1 Security, network:** the server listens on 127.0.0.1 only and makes no outgoing network calls; no cloud, external services or secrets.
- **NFR2 Dependencies:** `package.json` declares no dependencies and no devDependencies.
- **NFR3 Runtime:** Node.js 24 or later, declared in `package.json` `engines`; Node's experimental warnings stay visible.
- **NFR4 Portability:** `npm start`, `npm run verify` and `npm run ci:local` work on macOS and Linux, with no shell-specific syntax.
- **NFR5 Reliability:** each Start and Stop is all or nothing in the database; an accepted Start or Stop is never lost by a restart; a rejected one changes nothing.
- **NFR6 Accessibility:** WCAG 2.1 AA basics: the page declares its language; it has one h1 ("Task Timer"), an h2 for each region ("Current session", "History"), and header and main landmarks; every action works by keyboard with a visible focus outline; buttons and the list are real HTML elements with labels; state changes and messages are announced through a polite live region, but the ticking elapsed time is not announced every second; nothing is shown by colour alone; and text contrast is at least 4.5:1.
- **NFR7 Maintainability:** all storage code sits in one src module; code follows the `team-practices.md` Code Style (ES modules, `node:` imports, 2-space indentation, semicolons, single quotes).
- **NFR8 Testability:** line coverage over src/ of at least 80%, measured by `npm run verify`.
- **NFR9 Observability:** on a successful start the server prints one line with the address it serves; on a startup failure it prints the one line in FR6.3.

## Constraints

- Plain HTML and JavaScript in the browser; Node.js 24 or later with built-in SQLite, test runner and coverage; no npm dependencies (project rules).
- Server code in src/, browser files in public/, tests in test/ (project rules).
- Only this folder and loopback, except the system temporary directory for the `npm run ci:local` clone and temporary test databases, each removed afterwards (project rules).
- Commit directly to `main`; no branches, no squash, no remote, no push (`team-practices.md`).
- One thin end-to-end Unit named task-timer (`scope-document.md`).

## Assumptions

- **A1** If the clock has moved backwards, Stop succeeds with duration 0 and the stop time set to the start time (Q4; chosen as the option that adds no scope). [assumption]
- **A2** Start and Stop do not check which website sent them; listening only on 127.0.0.1 is enough for a training exercise (Q5; chosen as the option that adds no scope). [assumption]
- **A3** There is no numeric performance target (Q6; chosen as the option that adds no scope). [assumption]
- **A4** An open page does not poll the server; it learns of changes on its next request or on Retry (Rough Mockups). [assumption]
- **A5** Times are stored as UTC milliseconds and turned into local date and time only in the browser. [assumption]
- **A6** Start and Stop take no input from the request body; anything sent is ignored. [assumption]
- **A7** A database file that exists but is not a valid SQLite database is a startup failure under FR6.3. [assumption]
- **A8** The GitHub Actions file is unproven until the project is pushed (`team-practices.md`). [assumption]

## Out of Scope

- Task names or tags, editing, deleting, totals, export, a second concurrent timer, login, hosting (`intent-statement.md`).
- Paging or limits on the history (`scope-document.md`).
- Automated tests for browser code in public/; it is checked by hand (`team-practices.md`).
- Live updates between tabs (A4).

## Open Questions

None.
