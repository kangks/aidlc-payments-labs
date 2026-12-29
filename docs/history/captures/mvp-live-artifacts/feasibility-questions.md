# Feasibility & Constraints — Questions

Already settled upstream, so not asked again: no integration with other systems, no cloud or AWS accounts, no external services, no secrets, loopback only inside this lab directory, single user, no authentication (initial description and intent-statement.md).

## Q1. [Developer] Is Node.js 24 already installed on the lab machine?

The description names Node.js 24 and its built-in SQLite module. If Node.js 24 is not installed, getting it is a setup step that has to happen before any build.

A. Yes, Node.js 24 is installed and on the PATH
B. A different Node.js version is installed (say which)
C. Not sure; check it as the first build step
D. Not installed
X. Other (please specify)

[Answer]:

## Q2. [Developer] May the project install third-party npm packages?

"No external services" could also mean no downloads from the npm registry. Node.js 24 ships a test runner and coverage reporting, so the app and its tests can be built with no packages at all.

A. No third-party packages at all: Node.js built-ins only, for the app and the tests
B. Packages allowed for development only (for example a test or lint tool), none at runtime
C. Packages allowed where they help
D. Not yet defined
X. Other (please specify)

[Answer]:

## Q3. [Quality engineer] How should the browser page be tested?

The 80% coverage floor and QA's acceptance evidence need a test approach. Browser automation tools usually download a browser, which may conflict with the lab's limits.

A. Automated tests cover the server and its data; the page is checked by the manual restart demo checklist
B. Also test the page's own script automatically, without a real browser
C. Full browser automation (needs a browser download)
D. Not yet defined
X. Other (please specify)

[Answer]:

## Q4. [Compliance] Are there regulatory or data-handling rules for the saved sessions?

Sessions hold only start and stop times for one local user, and no personal details are planned.

A. None: lab data, local only, no regulation applies
B. The database file must stay inside the lab directory and may be deleted after the lab
C. Both A and B
D. Not identified
X. Other (please specify)

[Answer]:

## Q5. [Delivery] How much time is there to finish, and what happens if it runs short?

A. One lab session (a few hours); trim polish before cutting the restart demo
B. One working day
C. No fixed deadline
D. Not yet defined
X. Other (please specify)

[Answer]:

## Q6. [Operations] Which address and port should the app listen on?

Loopback only means 127.0.0.1. The port number may clash with something already running.

A. 127.0.0.1 on a fixed default port (for example 3000) that can be changed with a setting
B. 127.0.0.1 on a port I will name
C. Not yet defined; decide in a later design stage
X. Other (please specify)

[Answer]:
