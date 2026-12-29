# Intent Capture & Framing — Questions

## Sources

- [desc] Initial description: "Build Task Timer, a single-user local web app using plain HTML/JS, Node.js 24 and built-in SQLite. Start, stop and view persisted session history. Keep to one thin end-to-end Unit for this lab. Start the workflow and wait at each real human decision. Use only this lab directory and loopback. No cloud, external services, or secrets."
- [scope] Workflow-selected scope: `mvp`.

## Q1. [Product owner] What problem does Task Timer solve?

Your description says what the app does (start, stop, view history) but not why it is needed. The problem statement shapes every later decision.

A. I want to know how much time I actually spend on individual tasks
B. I need a record of past work sessions to review or report later
C. Both A and B
D. This is mainly a learning exercise for the AI-DLC lab; the problem is secondary
E. Not yet defined
X. Other (please specify)

[Answer]: C. Both A and B — "know time spent and keep history"
**Mode:** chat

## Q2. [Product owner] Who is the user, and what pain do they have today?

The description says single-user. This confirms who that one user is.

A. Me, the developer running this lab, timing my own tasks
B. A workshop participant learning AI-DLC
C. A generic individual knowledge worker (freelancer, student)
D. Not identified
X. Other (please specify)

[Answer]: A. Me, the developer running this lab, timing my own tasks — "individual engineer"
**Mode:** chat

## Q3. [Product owner] What does success look like for this first version?

Success measures need a clear pass/fail check.

A. I can start a timer, stop it, and see the finished session in history after restarting the server
B. A plus: the whole slice is built, tested and runs locally within this lab session
C. A plus: automated tests pass with the mvp plan's 80% line-coverage floor
D. Not yet defined
X. Other (please specify)

[Answer]: B. A plus: the whole slice is built, tested and runs locally within this lab session — "start, stop and see completed history after server restart, working locally in the lab"
**Mode:** chat

## Q4. [Product owner] Why build this now?

A. It is the hands-on exercise for this AI-DLC training lab
B. I have a real, current need to track my time
C. Both A and B
D. Not applicable
X. Other (please specify)

[Answer]: A. It is the hands-on exercise for this AI-DLC training lab — "hands-on lab"
**Mode:** chat

## Q5. [Product owner] Who else has a stake in this, and who decides scope?

A single-user lab app may have only you. Name anyone else who cares or decides.

A. Only me: I use it and I decide scope
B. Me as user and decision-maker, plus a workshop facilitator who reviews the result
C. Me as user; a facilitator or instructor decides scope
D. Not identified
X. Other (please specify)

[Answer]: B — "engineer decides and QA reviews"
**Mode:** chat

## Q6. [Product owner] Are there reporting or communication needs?

A. None: the decision record in this lab directory is enough
B. I will demo the result at the end of the lab
C. I share progress with a facilitator at each approval
D. Not applicable
X. Other (please specify)

[Answer]: B. I will demo the result at the end of the lab — "demo the result"
**Mode:** chat

## Q7. [Product owner] What should this first version NOT do? (select all that apply)

The mvp plan is already chosen. This asks only which product features stay out of the first version.

A. No editing or deleting past sessions
B. No task names, labels or categories (a session is just a start and stop time)
C. No reports, totals, charts or export
D. No running more than one timer at once
E. None of these: no extra exclusions beyond what the description says
X. Other (please specify)

[Answer]: A, B, C, D, X — X: "Also exclude auth and remote hosting."
**Mode:** chat

## Consolidated Summary Confirmation

- Problem (Q1, narrowed by Q8): measure individual work sessions and keep their history; linking sessions to named tasks is deferred to a later version.
- User (Q2): one individual engineer timing their own work.
- Success (Q3, made checkable by Q9 and Q10): start a timer, stop it, and see the completed session in history after a server restart; the automated test suite passes and meets the mvp plan's 80% line-coverage floor; the demo restarts the server on the same saved database and shows the session still in history.
- Trigger (Q4): the hands-on AI-DLC training lab.
- Stakeholders (Q5, clarified by Q12): the engineer uses the app and decides scope; QA reviews the acceptance evidence before the lab demo.
- Communication (Q6): demo the result at the end of the lab.
- Left out of the first version (Q7): editing or deleting past sessions; task names, labels or categories; reports, totals, charts or export; more than one timer at once; authentication; remote hosting.
- Carried to Requirements Analysis (Q11): what happens to a timer still running when the server restarts or the browser closes, and what happens when Start is pressed while a timer is already running.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

## Q8. [Product owner] How should the problem be framed for this first version?

The review found that the problem said "time spent on tasks" while task names are excluded, so the first version can only measure sessions.

A. Measure individual work sessions and keep their history; defer linking sessions to named tasks
B. Bring back an optional note per session so a session can say what it was for
C. Not yet defined
X. Other (please specify)

[Answer]: A — "Resolve R-01 by framing this as measuring individual work sessions and retaining their history. Defer linking sessions to named tasks."
**Mode:** chat

## Q9. [Quality engineer] What does "tested" mean for this lab?

The mvp plan's testing posture sets an 80% line-coverage floor.

A. The automated test suite passes and meets the mvp plan's 80% line-coverage floor
B. The automated test suite passes, with no coverage floor
C. Not yet defined
X. Other (please specify)

[Answer]: A — "For R-02 and R-03, specify an automated pass and the applicable coverage floor"
**Mode:** chat

## Q10. [Quality engineer] What must the end-of-lab demo show?

A. Start a timer, stop it, restart the server using the same database, and show the session still in history
B. Start and stop a timer and show the history, with no restart
C. Not yet defined
X. Other (please specify)

[Answer]: A — "require a restart using the same database in the demo"
**Mode:** chat

## Q11. [Product owner] How should an unfinished timer and a repeated Start be handled?

Nothing yet says what happens to a timer still running when the server restarts or the browser closes, or when Start is pressed while a timer is already running.

A. Carry both into Requirements Analysis as items to decide there
B. Decide them now in this stage
C. Not applicable
X. Other (please specify)

[Answer]: A — "For R-04, carry active-state recovery and repeated Start into Requirements Analysis."
**Mode:** chat

## Q12. [Product owner] What is QA's role?

A. QA reviews the acceptance evidence before the lab demo
B. QA must sign off before the demo can happen
C. Not identified
X. Other (please specify)

[Answer]: A — "For R-05, state that QA reviews acceptance evidence before the lab demo."
**Mode:** chat
