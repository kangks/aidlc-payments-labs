# MVP Workshop - Restructured Sample Stages
## WHY/WHAT/HOW Format Proof-of-Concept

**Purpose:** Compare restructured format against current workshop to determine if full restructuring adds value

**Sample stages included:**
1. Stage 1.1: Intent Capture & Framing (Artifact Gate)
2. Stage 3.5: Code Generation (TWO Decision Points)
3. Phase 4 Completion (Critical fix from Iteration 4)

---

## Sample 1: Stage 1.1 - Intent Capture & Framing (Artifact Gate)

**⏱ Estimated time:** 10-15 minutes  
**🎯 Gate type:** Approve vs Request Changes  
**📍 Progress:** Stage 1 of 22 (5%)

---

### 🤔 WHY: Purpose of This Stage

The Intent Capture stage ensures you have **clear, complete requirements before any code is written**. This prevents scope creep and ensures the AI understands what "done" means.

**Without this gate:**
- AI might build the wrong thing
- Scope grows uncontrollably ("let's add auth!")
- Acceptance criteria remain vague
- You discover missing requirements in Phase 3 (expensive)

**With this gate:**
- Explicit boundaries (what's IN vs OUT of scope)
- Clear acceptance criteria upfront
- Stakeholder alignment on the increment
- Contract the AI verifies against

**Key insight from validation:**
> "Define what survives reload and restart before API design. Otherwise a working browser demo could still lose the data it claims to retain."

This captures AI-DLC's rigor: **verify acceptance criteria early and explicitly**.

---

### 🎯 WHAT: What You'll Achieve

By the end of this stage, you will have:

✅ **Answered 7 product-trade questions:**
- Who needs this, and for what?
- Which environment and risks?
- What belongs in the first increment?
- What should the first screen show?
- What data persists?
- What survives restart?
- What's explicitly out of scope?

✅ **Created intent artifact** with:
- Problem statement
- Target user
- Success criteria
- Assumptions documented
- Boundaries defined

✅ **Made your first approval decision:**
- ✅ Approve: Intent matches workshop requirements
- 🔄 Request Changes: Intent has gaps/misalignments

---

### 🛠 HOW: Step-by-Step Execution

#### Step 1: Choose your answering mode

Kiro will ask: **"Would you like to Chat or edit the file?"**

**Two modes:**
- **Chat:** Answer questions one-by-one conversationally (slower, more guided)
- **Edit:** Fill all 7 answers in the file at once (faster, requires understanding)

**For first-timers:** Choose **Chat** mode.

:::alert{type="info" header="Why two modes?"}
Chat mode lets you think through each question with AI guidance. Edit mode is for experienced users who know their answers upfront. Both lead to the same artifact.
:::

---

#### Step 2: Answer the 7 product-trade questions

**Question 1: Who needs this, and for what?**

**Workshop answer:**
```
One engineer wants a visible timer and a durable record of work sessions.
Local single-user lab.
```

**What to include:**
- Target user (one engineer)
- Primary need (track work sessions)
- Context (local lab, learning AI-DLC)

**What to exclude:**
- Team features (not needed for lab)
- Cloud deployment (scope too large)
- Authentication (single-user only)

---

**Question 2: Which environment and risks?**

**Workshop answer:**
```
Node.js 24 or later, built-in SQLite, writable local data directory, loopback.
No external services.
```

**Key decisions:**
- Runtime: Node.js 24+ (modern, stable)
- Database: SQLite (built-in, no installation)
- Network: Loopback only (no external dependencies)
- Tests: Use temporary database (don't contaminate user data)

:::alert{type="warning" header="Common mistake: Skipping test isolation"}
If you don't specify "tests use temporary database," AI might write tests that overwrite your real data. Always define test boundaries in this question.
:::

---

**Question 3: What belongs in the first increment?**

**Workshop answer:**
```
Start, stop, view history, recover state after a reload.
Keep auth, exports, shared hosting and analytics outside this increment.
```

**IN scope (walking skeleton):**
- Start timer
- Stop timer
- View session history
- Data survives browser reload

**OUT of scope (explicitly deferred):**
- Authentication
- Export to CSV
- Shared hosting / multi-user
- Analytics dashboard

:::alert{type="success" header="Why explicit OUT-of-scope matters"}
Defining what's NOT included prevents the AI from adding "helpful" features that balloon scope. "No auth" is as important as "has timer."
:::

---

**Question 4: What should the first screen show?**

**Workshop answer:**
```
Timer state, Start/Stop buttons, empty/history states and actionable errors.
```

**UI elements:**
- Current timer state (running/stopped)
- Start button (when stopped)
- Stop button (when running)
- Session history list
- Empty state ("No sessions yet")
- Error messages (readable, actionable)

**Walkthrough:** Start → Stop → History using the mockup.

---

**Question 5-7: (Additional questions based on AI elicitation)**

The AI will ask follow-up questions based on your answers. These typically cover:
- Data persistence specifics (SQLite schema)
- Error handling approach
- Testing boundaries
- Acceptance criteria details

**Answer based on workshop scenario:**
- Persistence: YES (SQLite, not in-memory)
- Reloads: YES (data survives restart)
- UI: Simple (plain HTML, no frameworks)
- Tests: 80% coverage, integration tests

---

#### Step 3: Review the generated intent artifact

After answering all questions, Kiro generates an intent statement artifact. Example:

```markdown
# Intent Statement: Task Timer MVP

## Problem Statement
One engineer needs a visible timer and durable record of work sessions
for a local single-user lab environment.

## Target User
Single engineer, local development environment

## Success Criteria
1. Can start timer
2. Can stop timer
3. Session history persists across browser reloads
4. Can view all past sessions

## Assumptions
- Node.js 24+ available
- SQLite built-in module used
- Local loopback only (no cloud)
- Single-user (no auth needed)

## Out of Scope (Explicitly Deferred)
- Authentication
- Multi-user support
- Export functionality
- Analytics dashboard
```

---

#### Step 4: Advisory review checkpoint

Kiro will perform an **advisory review** checking for:
- ❌ Problem statement vs scope misalignment
- ❌ Vague acceptance criteria
- ❌ Missing persistence guarantees
- ❌ Invented requirements (not from your answers)
- ❌ Unbounded scope (no limits defined)

**Example finding from live run:**
```
❌ Problem statement promises "task-level attribution" but agreed scope 
   excludes task names. Recommend framing increment as "timing sessions"
   and deferring named tasks to later.
```

---

#### Step 5: Make your approval decision

**Decision framework:**

✅ **Approve when:**
- [ ] Scope matches your 7 answers
- [ ] Acceptance criteria are testable
- [ ] Persistence guarantees are explicit
- [ ] Out-of-scope items are documented
- [ ] No invented requirements
- [ ] You can explain the increment to QA

**Enter:** `Approve`

🔄 **Request Changes when:**
- [ ] Scope too broad ("adds auth automatically")
- [ ] Scope too narrow ("missing reload persistence")
- [ ] Vague acceptance criteria ("timer works")
- [ ] Misalignment (problem ≠ solution)
- [ ] Missing test boundaries

**Enter:** `Request Changes: [specific issue]`

**Example Request Changes from live run:**
```
Request Changes: Frame the increment as timing sessions (not tasks).
Keep named task attribution for later. Require a restart in the demo.
Make QA review explicit.
```

---

#### Step 6: If Request Changes, review revision

Kiro will revise the artifact based on your feedback. The advisory review runs again on the revision.

**Expected:**
- ✅ All findings resolved
- ✅ Artifact matches your intent
- ✅ Boundaries clear

**Decision:** Approve the revised artifact.

---

### ✅ What Just Happened

**You completed your first approval gate!** 🎉

You have:
- ✅ Defined clear boundaries (IN vs OUT of scope)
- ✅ Set testable acceptance criteria
- ✅ Created a contract the AI will verify against
- ✅ Learned how Approve vs Request Changes works
- ✅ Experienced the advisory review feedback loop

**Key lesson:** Defining what's OUT is as important as defining what's IN.

**Progress:** 1/22 stages complete (5%)  
**Next gate:** Stage 1.3 Feasibility & Constraints

---

### 🔧 Troubleshooting

:::alert{type="warning" header="Kiro doesn't generate questions"}
**Likely causes:**
1. AI-DLC not initialized - run `/aidlc --doctor` first
2. Wrong profile - make sure you ran `/aidlc mvp`, not `/aidlc security-patch`
3. Model access issue - check Kiro CLI is signed in with `kiro-cli whoami`

**Fix:** Return to Phase 0 and verify setup.
:::

:::alert{type="warning" header="Advisory review finds issues but I think intent is correct"}
**Decision:** You can still Approve if you disagree with advisory findings. The review is advisory, not blocking.

**However:** If multiple findings point to the same issue (e.g., "scope too broad"), consider whether Request Changes might save debugging time later.
:::

:::alert{type="warning" header="I approved but now Stage 1.3 questions don't make sense"}
**What happened:** Intent artifact had gaps that surfaced later.

**Fix:** Use `/aidlc --revert` to go back to Stage 1.1, Request Changes, and tighten the scope.

**Lesson:** Better to Request Changes early than debug vague requirements in Phase 3.
:::

---

### 📚 Optional Deep Dive

**Q: Why 7 questions specifically?**

The MVP profile uses a fixed question set designed to cover:
- **User & outcome** (questions 1-2): Who and why?
- **Boundaries** (questions 3-4): What's in vs out?
- **Testability** (questions 5-6): How to verify?
- **Risk** (question 7): What could fail?

Different profiles ask different questions. Security-Patch has only 3 questions because existing code already answers many of these.

**Q: Can I customize the questions?**

Yes! You can create custom AI-DLC profiles with your own question sets. See [AI-DLC docs on custom profiles](https://awslabs.github.io/aidlc-workflows/).

**Q: What if stakeholder requirements change mid-workshop?**

Request Changes at the next gate, cite the new requirement, and ask for updated artifacts. AI-DLC workflows are iterative - changing direction early is normal and expected.

---

**When ready, continue to → [Stage 1.3: Feasibility & Constraints](#stage-13-feasibility--constraints)**

---

## Sample 2: Stage 3.5 - Code Generation (TWO Decision Points)

**⏱ Estimated time:** 25-45 minutes  
**🎯 Gate type:** TWO approval decisions (Plan, then Verification)  
**📍 Progress:** Stage 11 of 22 (50% - Construction phase)

---

### 🤔 WHY: Purpose of This Stage

Stage 3.5 is where **code is actually generated**. This is the highest-risk stage because:
- AI writes hundreds of lines of code
- Easy to approve a plan without verifying it works
- Broken code looks correct until you run tests
- Bugs introduced here are expensive to debug later

**Two decision points protect you:**
1. **Decision Point 1:** Approve the CODE PLAN (what will be built)
2. **Decision Point 2:** Verify the WORKING SKELETON (it actually works)

**Common mistake:** Approving after Decision Point 1 without Decision Point 2.  
**Result:** Approving a plan that doesn't actually work.

**Critical insight from validation:**
> "Code plan approval authorizes WHAT to build. Skeleton verification proves it WORKS as integrated software. Approve only after BOTH gates completed."

---

### 🎯 WHAT: What You'll Achieve

By the end of this stage, you will have:

✅ **Reviewed and approved code plan** including:
- Architecture approach
- File structure
- API endpoints
- Database schema
- Test strategy
- Verification command

✅ **Generated working code:**
- `server.js` - Express.js backend
- `index.html` - Frontend UI
- `server.test.js` - Integration tests
- `package.json` - Dependencies

✅ **Verified working skeleton:**
- `npm test` runs successfully
- Tests show real HTTP + SQLite integration
- Code implements approved plan
- No unexpected files/dependencies

✅ **Made TWO approval decisions:**
- ✅ Decision Point 1: Approve Plan
- ✅ Decision Point 2: Checkpoint Verified

---

### 🛠 HOW: Step-by-Step Execution

#### Decision Point 1: Approve Code Plan

**🤔 WHY:** Authorize WHAT to build before AI writes code

---

**Step 1: AI generates code plan**

Kiro will generate a detailed plan showing:

```markdown
# Code Generation Plan

## Architecture
- Express.js server on port 3000
- SQLite database (tasks.db)
- REST API (POST /tasks, GET /tasks)
- Static HTML served from /

## Files to Create
1. server.js - Express server + SQLite integration
2. index.html - Timer UI with fetch() calls
3. server.test.js - Integration tests
4. package.json - Dependencies (express, better-sqlite3)

## API Endpoints
POST /tasks - Start new task
  Request: { action: 'start' }
  Response: { id: 1, started_at: '2024-01-01T10:00:00Z' }

POST /tasks/:id/stop - Stop task
  Request: { action: 'stop' }
  Response: { id: 1, stopped_at: '2024-01-01T11:00:00Z' }

GET /tasks - List all tasks
  Response: [{ id: 1, started_at: '...', stopped_at: '...' }]

## Database Schema
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  started_at TEXT NOT NULL,
  stopped_at TEXT
);

## Verification Command
npm test

Tests will:
- Start Express server on random port
- Use temporary SQLite database (:memory: or temp file)
- Verify POST /tasks creates record
- Verify GET /tasks returns created tasks
- Verify data persists (not in-memory only)
```

---

**Step 2: Review the plan against checklist**

**Review checklist:**

- [ ] **Scope matches approved requirements**
  - Only POST /tasks and GET /tasks (no edit/delete)
  - SQLite persistence (not in-memory)
  - Local server only (no cloud)
  
- [ ] **Verification command is `npm test` with real HTTP + SQLite**
  - Tests use real Express server (not mocked)
  - Tests use real SQLite database (not mocked)
  - Tests verify integration (HTTP → server → SQLite → response)
  
- [ ] **Tests use temporary database**
  - Database is `:memory:` or unique temp file per test
  - Tests don't contaminate user data
  - Tests clean up after themselves

- [ ] **No unexpected features**
  - No authentication (out of scope)
  - No export (out of scope)
  - No analytics (out of scope)

- [ ] **Architecture is simple**
  - Plain HTML (no React/Vue)
  - Express.js (standard, well-known)
  - SQLite built-in (no external DB)

:::alert{type="info" header="What to look for in the plan"}
**Good signs:**
- Verification uses `npm test` with real integration
- Database is temporary (`:memory:` or test-specific file)
- Scope matches approved requirements exactly

**Warning signs:**
- Verification is "manual testing only" (no automation)
- Database is production file (contaminates data)
- Features not in original scope (auth, exports)
:::

---

**Step 3: Make Decision Point 1**

**✅ Approve Plan when:**
- [ ] All checklist items above are ✅
- [ ] Verification command will prove integration works
- [ ] No scope creep beyond approved requirements
- [ ] You understand the architecture approach

**Enter:** `Approve Plan`

**🔄 Request Changes when:**
- [ ] Verification is manual only (needs automated tests)
- [ ] Tests use production database (needs temporary DB)
- [ ] Features outside approved scope
- [ ] Unclear how verification proves integration

**Example Request Changes:**
```
Request Changes: Verification shows "manual testing" but I need 
automated npm test with real HTTP + SQLite integration. Update 
plan to include integration tests that start real server.
```

---

**After Approve Plan: AI generates code**

Kiro will now write the actual code files. This takes 2-5 minutes.

**Expected output:**
```
✅ Created server.js (120 lines)
✅ Created index.html (85 lines)
✅ Created server.test.js (45 lines)
✅ Created package.json
✅ Installed dependencies (npm install)

Code generation complete. Run npm test to verify.
```

**⚠️ CRITICAL: Don't approve yet!** You've only approved the PLAN. Now verify it WORKS.

---

#### Decision Point 2: Verify Working Skeleton

**🤔 WHY:** Prove it WORKS as integrated software

---

**Step 4: Run verification command**

**In a separate terminal** (not in Kiro chat):

```bash
cd <your-lab-directory>
npm test
```

**Expected output (all passing):**
```bash
npm test

> task-timer@1.0.0 test
> node --test

✔ server starts on port 3000
✔ POST /tasks creates new task (50ms)
✔ GET /tasks returns all tasks (25ms)
✔ task persists across requests (30ms)

ℹ tests 4
ℹ suites 1
ℹ pass 4
ℹ fail 0
✅ All tests passed
```

**🎯 What you're verifying:**
- Real HTTP server starts
- POST creates task in SQLite
- GET retrieves task from SQLite
- Data persists (not in-memory only)

---

**Step 5: Understand what the tests prove**

**Read the test file** (`server.test.js`) to understand what's being verified:

```javascript
// Example test showing HTTP + SQLite integration
test('POST /tasks creates new task', async () => {
  const response = await fetch('http://localhost:3000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'start' })
  });
  
  const task = await response.json();
  expect(task.id).toBeTruthy();         // SQLite assigned ID
  expect(task.started_at).toBeTruthy(); // Timestamp persisted
});
```

**What this proves:**
- fetch() makes real HTTP call (not mocked)
- Express server receives and processes request
- SQLite database persists the task
- Response includes database-generated ID

**Without this test:**
- Code might work in browser but not via API
- Database might be in-memory only (data lost on restart)
- Integration between layers might be broken

---

**Step 6: Handle test failures**

**Scenario A: Tests pass ✅**

Great! Code works as planned. Proceed to Decision Point 2.

---

**Scenario B: Tests fail ❌**

**Example failure:**
```bash
✔ server starts on port 3000
✖ POST /tasks creates new task (error)
  AssertionError: Expected status 201, got 500
  
  Caused by: SQLite error: table tasks does not exist
```

**🔄 This means: Request Changes**

**How to Request Changes:**
```
Request Changes: npm test fails on POST /tasks test. Error shows 
"table tasks does not exist". Database schema needs to be created 
before server starts. Update server.js to run CREATE TABLE on startup.
```

**AI will fix and regenerate code.** Re-run `npm test` after fix.

---

**Scenario C: Tests pass but don't prove integration**

**Example:** Tests mock the database

```javascript
// ❌ BAD: Mocked database, doesn't prove integration
const mockDb = { tasks: [] };
app.post('/tasks', (req, res) => {
  mockDb.tasks.push({ id: 1 });  // Fake, not real SQLite
});
```

**🔄 This means: Request Changes**

```
Request Changes: Tests pass but use mock database. I need real 
SQLite integration verified. Update tests to use temporary SQLite 
database (`:memory:` or unique temp file), not mocks.
```

---

**Step 7: Make Decision Point 2**

**After `npm test` passes:**

**✅ Checkpoint Verified when:**
- [ ] All tests pass
- [ ] Tests use real HTTP (not mocked)
- [ ] Tests use real SQLite (not mocked)
- [ ] Coverage > 80% (run `npm run coverage` if available)
- [ ] No unexpected files created

**Enter:** `Checkpoint Verified`

**🔄 Request Changes when:**
- [ ] Any test fails
- [ ] Tests use mocks instead of real integration
- [ ] Coverage < 80%
- [ ] Unexpected files/features added

---

### ✅ What Just Happened

**You completed the most critical stage!** 🎉

You have:
- ✅ Reviewed code plan BEFORE code was written
- ✅ Approved plan based on architecture and test strategy
- ✅ Verified generated code ACTUALLY WORKS via `npm test`
- ✅ Understood TWO separate approval decisions
- ✅ Learned to Request Changes when tests fail

**Key lesson:** 
> Code plan approval ≠ working code. Always verify with tests before final approval.

**Progress:** 11/22 stages complete (50%)  
**Phase 3 (Construction):** Nearly complete

---

### 🔧 Troubleshooting

:::alert{type="warning" header="I approved after Decision Point 1, now what?"}
**What happened:** You approved the plan without verifying it works.

**Fix:**
1. Exit Kiro chat
2. Run `npm test` in terminal
3. If tests fail, return to Kiro and say "Tests failed, here's the error: [paste error]"
4. Kiro will fix and regenerate
5. Re-run `npm test`
6. Only proceed when tests pass

**Lesson:** Always run verification command before final approval.
:::

:::alert{type="warning" header="Tests fail with 'Cannot find module express'"}
**Likely cause:** Dependencies not installed

**Fix:**
```bash
npm install
npm test
```

If still fails, check `package.json` has `express` and `better-sqlite3` listed in dependencies.
:::

:::alert{type="warning" header="Tests pass but browser UI doesn't work"}
**What this means:** Integration tests pass but UI code has bugs.

**Decision:** 
- Checkpoint Verified (integration proven) ✅
- Note browser issue for next stage (Stage 3.7 catches UI bugs)

**Why:** Walking skeleton is about integration (server ↔ database), not UI polish.
:::

:::alert{type="warning" header="Coverage is 65%, below 80%"}
**Decision framework:**

**Low coverage is OK if:**
- Critical paths (create task, list tasks) are covered
- Integration is proven (HTTP + SQLite)
- Uncovered code is edge cases

**Low coverage needs fix if:**
- Main business logic uncovered
- Happy path not tested
- No integration test

**When in doubt:** Request Changes to add missing tests.
:::

---

### 📚 Optional Deep Dive

**Q: Why TWO decision points instead of one?**

**Answer:** Separates authorization from verification.

- **Decision Point 1:** "Is this the right approach?" (authorize work)
- **Decision Point 2:** "Does it actually work?" (verify delivery)

**Real-world parallel:**
- Decision Point 1 = Approving PR plan
- Decision Point 2 = Verifying PR tests pass

**Q: What if I disagree with the generated code style?**

**Answer:** 
- If code WORKS (tests pass), approve
- File style issues separately
- Don't block on formatting

**AI-DLC principle:** Functionality > Style. Code can be refactored later.

**Q: Can I edit the generated code before verification?**

**Answer:** Yes, but:
- Document what you changed
- Re-run `npm test` after edits
- Be prepared to explain changes at next gate

**Better approach:** Request Changes and ask AI to generate it correctly.

---

**When ready, continue to → [Stage 3.6: Build and Test](#stage-36-build-and-test)**

---

## Sample 3: Phase 4 Completion Checklist

**⏱ Estimated time:** 5 minutes (verification only)  
**🎯 Purpose:** Confirm Phase 4 is complete when stages conditionally skip  
**📍 Progress:** End of Phase 4 (Operation)

---

### 🤔 WHY: Why This Section Exists

**Problem identified in Iteration 4:**
> Learner agents were unclear if workshop "completes" when deployment stages conditionally skip in local-only labs.

**Confusion:**
- Stage 4.1 (Deployment Pipeline) → Conditionally skips (no CI/CD)
- Stage 4.3 (Deployment Execution) → Conditionally skips (no target)
- **Question:** "Is the workshop done, or did something break?"

**Solution:** Explicit completion checklist showing skips are EXPECTED.

---

### 🎯 WHAT: Expected Behavior for Local-Only Lab

**Stage 4.1: Deployment Pipeline**
- **Status:** Conditionally skips
- **Reason:** No CI/CD system in local lab
- **Expected:** `/aidlc --status` shows "Skipped: No deployment pipeline configured"

**Stage 4.3: Deployment Execution**
- **Status:** Conditionally skips
- **Reason:** No deployment target (AWS, cloud) in local lab
- **Expected:** `/aidlc --status` shows "Skipped: No deployment target"

**✅ Both skips are NORMAL for this lab.**

---

### 🛠 HOW: Verify Phase 4 Completion

#### Step 1: Check workflow status

```bash
/aidlc --status
```

**Expected output:**
```
Workflow: MVP Profile
Phase: OPERATION
Status: Completed

Stages:
✅ 4.1 Deployment Pipeline - Skipped (no CI/CD configured)
✅ 4.3 Deployment Execution - Skipped (no deployment target)
✅ 4.4 Candidate Verification - Completed
✅ 4.5 Baseline Rollback Rehearsal - Completed
```

**Key indicators:**
- Both 4.1 and 4.3 show "Skipped"
- 4.4 and 4.5 show "Completed"
- Overall status: "Completed"

---

#### Step 2: Verify candidate functionality

Even without deployment, verify the app works locally:

```bash
# Start server
node server.js &
SERVER_PID=$!

# Verify endpoints work
curl http://localhost:3000/tasks
# Expected: []

curl -X POST http://localhost:3000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"action":"start"}'
# Expected: {"id":1,"started_at":"..."}

curl http://localhost:3000/tasks
# Expected: [{"id":1,"started_at":"...","stopped_at":null}]

# Stop server
kill $SERVER_PID
```

---

#### Step 3: Verify baseline rollback rehearsal

Check that rollback evidence was saved:

```bash
ls operation-rehearsal.txt
cat operation-rehearsal.txt
```

**Expected content:**
```
# Operation Rehearsal - Task Timer MVP

## Candidate Verification
✅ Server starts successfully
✅ POST /tasks creates task
✅ GET /tasks retrieves tasks
✅ Data persists across requests

## Baseline Rollback
✅ Reverted to baseline (empty git commit)
✅ No server.js present
✅ No data files present
✅ Rollback successful

## Deployment Evidence
Stages 4.1 and 4.3 conditionally skipped (local-only lab).
Candidate functionality verified via curl commands.
Rollback procedure tested and documented.
```

---

### ✅ Phase 4 Completion Checklist

**Confirm all items:**

- [ ] Both deployment stages (4.1, 4.3) show skip decision in `/aidlc --status`
- [ ] Candidate verification completed (curl shows working endpoints)
- [ ] Baseline rollback rehearsal completed
- [ ] Rehearsal evidence saved to `operation-rehearsal.txt`
- [ ] `/aidlc --status` shows Phase: OPERATION, Status: Completed

**When all checked:**

✅ **Phase 4 Complete!** Both stages skipped (expected for local lab).

---

### 🎓 What Just Happened

**You completed Phase 4 (Operation)!** 🎉

You have:
- ✅ Understood that conditional skips ≠ failure
- ✅ Verified candidate works locally
- ✅ Documented deployment evidence
- ✅ Tested rollback procedure
- ✅ Confirmed workshop completion

**Key lesson:**
> In local labs, deployment stages SHOULD skip. Completion is proven by verification + rollback evidence, not by actual cloud deployment.

**Progress:** 22/22 stages complete (100%)  
**Workshop:** ✅ COMPLETE

---

### 🔧 Troubleshooting

:::alert{type="warning" header="/aidlc --status shows 'Failed' for stages 4.1 or 4.3"}
**What this means:** Stages tried to deploy but encountered errors (not skipped).

**Likely cause:** AI-DLC detected cloud configuration (AWS creds, deployment config) and attempted deploy.

**Fix:**
1. Check if AWS credentials are set (`env | grep AWS`)
2. If present, unset them for this lab: `unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY`
3. Run `/aidlc --revert` to go back before Stage 4.1
4. Re-run with explicit "local-only" instruction

**Expected:** Stages should skip, not fail.
:::

:::alert{type="warning" header="Candidate verification curl commands fail"}
**Likely causes:**
1. Server not started: Run `node server.js` first
2. Wrong port: Check server.js for port number
3. Code has bugs: Return to Stage 3.6, verify tests pass

**Fix:** Debug locally, don't proceed until curl commands work.
:::

:::alert{type="warning" header="operation-rehearsal.txt missing"}
**What this means:** Rehearsal evidence wasn't saved.

**Fix:**
```bash
# Manually document evidence
cat > operation-rehearsal.txt <<EOF
# Operation Rehearsal - Task Timer MVP

## Candidate Verification
[paste curl command results]

## Baseline Rollback
[describe rollback steps taken]

## Completion
Both deployment stages skipped (local-only lab).
Candidate verified, rollback tested, evidence documented.
EOF
```

**Lesson:** Always save evidence during Operation phase.
:::

---

### 📚 Optional Deep Dive

**Q: Why do stages 4.1 and 4.3 exist if they skip in labs?**

**Answer:** They're REQUIRED for production workflows.

**Production workflow:**
- Stage 4.1: Deploy to staging, run smoke tests
- Stage 4.3: Deploy to production, verify deployment
- Both stages execute fully (no skips)

**Lab workflow:**
- No staging/production environments
- Stages conditionally skip
- Completion proven by local verification

**Q: How does AI-DLC decide to skip a stage?**

**Answer:** Conditional logic based on environment detection.

**Checks for Stage 4.1 (Deployment Pipeline):**
- Is CI/CD configured? (Jenkins, GitHub Actions, etc.)
- Are deployment credentials present?
- If NO → Skip stage

**Checks for Stage 4.3 (Deployment Execution):**
- Is deployment target defined? (AWS, Heroku, etc.)
- Are deployment scripts present?
- If NO → Skip stage

**Q: Can I force stages to execute even in local lab?**

**Answer:** Yes, by providing deployment configuration.

**Example:**
```bash
# Configure local "deployment" (really just git commit)
git add .
git commit -m "Deployment candidate"
```

Then AI-DLC might treat this as "deployment" and execute stages.

**However:** For learning purposes, skips are fine. Focus is on the PATTERN, not actual cloud deployment.

---

**🎉 Congratulations! You completed the MVP workshop!**

**What you learned:**
- 5 AI-DLC phases (Initialization → Ideation → Inception → Construction → Operation)
- 19 approval gates and how to make decisions
- Request Changes cycle for quality control
- Walking skeleton pattern
- Integration testing with real HTTP + SQLite
- Deployment rehearsal and rollback procedures

**Apply this to real client work:**
- Sprint features → Use MVP workflow
- Internal tools → Use MVP workflow
- Security patches → Use Security-Patch workflow
- Proof of concepts → Use PoC profile

**Next steps:**
- Try Security-Patch workshop (2-3 hours)
- Apply to real task at work
- Customize AI-DLC profiles for your stack
- Share learnings with team

---

**END OF RESTRUCTURED SAMPLES**
