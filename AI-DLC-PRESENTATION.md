# AI-DLC for Payments Engineers
## Self-Service Workshop Presentation

**Workshop Series:** MVP Profile (Greenfield) & Security-Patch Profile (Brownfield)  
**Duration:** MVP: 3-5 hours | Security-Patch: 2-3 hours  
**Target Audience:** Fintech/Payments Engineers

---

## Slide 1: Title
# AI-DLC for Payments Engineers
## Disciplined AI-Assisted Development

**Learn to:**
- Build MVPs with AI assistance
- Patch security vulnerabilities safely
- Make quality decisions at approval gates
- Deliver production-ready code with confidence

---

## Slide 2: The Problem

### Without AI-DLC
```
Engineer: "ChatGPT, build me a payment API"
AI: *generates 500 lines of code*
Engineer: *copies code*
Result: ❌ No tests
        ❌ No error handling
        ❌ Security holes
        ❌ Can't explain what it does
        ❌ Breaks in production
```

**Problem:** AI generates code fast, but without discipline, it creates technical debt.

---

## Slide 3: The Solution

### With AI-DLC
```
5-Phase Lifecycle + Human Approval Gates = Quality

Phase 0: Initialization  → Set up environment
Phase 1: Ideation       → Define requirements
Phase 2: Inception      → Plan architecture
Phase 3: Construction   → Build & test
Phase 4: Operation      → Deploy & verify
```

**Solution:** Structured workflow that keeps humans in control at critical decision points.

---

## Slide 4: What is AI-DLC?

### AI-Driven Life Cycle

**Definition:** A workflow framework that structures AI-assisted development with:
- **5 Phases:** From idea to deployment
- **Approval Gates:** Human review at key checkpoints  
- **QA Compliance:** Built-in quality checks
- **Testability:** Every deliverable is verified

**Origin:** AWS Labs open-source project  
**Used for:** Sprint features, MVPs, security patches, proof-of-concepts

---

## Slide 5: Workshop Overview

### Two Labs, Two Workflows

| Workshop | Type | Duration | You'll Build/Fix |
|----------|------|----------|------------------|
| **MVP Profile** | Greenfield | 3-5 hours | Task Timer web app from scratch |
| **Security-Patch Profile** | Brownfield | 2-3 hours | Harden Express.js app with security headers |

**Both teach:**
- How to use Kiro CLI with AI-DLC
- When to Approve vs Request Changes
- How to verify AI-generated code
- How to apply this to real client work

---

## Slide 6: Learning Outcomes

### After these workshops, you will:

✅ **Understand** what AI-DLC is and how it works  
✅ **Explain** the 5 phases and their purposes  
✅ **Make decisions** at approval gates (Approve vs Request Changes)  
✅ **Understand** QA compliance checkpoints  
✅ **Differentiate** greenfield vs brownfield workflows  
✅ **Apply** these patterns to real work (sprint tasks, CVE fixes, spikes)

**Key Quote:**
> "Define what survives reload and restart before API design. Otherwise a working browser demo could still lose the data it claims to retain."

This captures AI-DLC's rigor: **verify acceptance criteria early and explicitly**.

---

## Slide 7: Prerequisites

### Before Starting Any Workshop

```bash
# Required tools and versions
node --version        # Need: v24.0.0 or later
npm --version         # Any recent version
git --version         # Need: 2.28 or later
kiro-cli --version    # Need: 3.5.0 or later
aidlc --version       # Need: 2.11.4 or later

# Required access
kiro-cli whoami       # Confirm signed in (not "signed out")
```

**Time Commitment:**
- MVP: 3-5 hours uninterrupted
- Security-Patch: 2-3 hours uninterrupted

**Interactive:** Cannot be fully automated. Plan focused time.

---

## Slide 8: Greenfield vs Brownfield

### MVP Profile (Greenfield)
**When to use:**
- New feature from scratch
- Proof of concept
- Internal tool
- Microservice

**Example:** Build Task Timer web app
- HTML/JS frontend
- Node.js backend
- SQLite persistence
- Full test coverage

### Security-Patch Profile (Brownfield)
**When to use:**
- Fix CVE in existing code
- Add security headers
- Patch vulnerability
- Preserve API contracts

**Example:** Harden Express.js app
- Add X-Content-Type-Options
- Remove X-Powered-By
- Defensive regression tests
- Zero API changes

---

## Slide 9: The 5 Phases Explained

### Phase 0: Initialization
**WHY:** Set up environment and verify tools work  
**WHAT:** Working development environment  
**HOW:** Check prerequisites, initialize AI-DLC  
**Time:** 10-15 minutes

### Phase 1: Ideation  
**WHY:** Define clear requirements before code  
**WHAT:** Approved product requirements  
**HOW:** Answer product-trade questions, review scope  
**Time:** 15-30 minutes  
**Gates:** 1-2 approval decisions

### Phase 2: Inception
**WHY:** Plan technical approach  
**WHAT:** Approved architecture and test plan  
**HOW:** Design walking skeleton, define acceptance criteria  
**Time:** 20-45 minutes  
**Gates:** 2-3 approval decisions

---

## Slide 10: The 5 Phases Explained (continued)

### Phase 3: Construction
**WHY:** Build and verify code works  
**WHAT:** Working, tested implementation  
**HOW:** Generate code, run tests, verify integration  
**Time:** 60-120 minutes (longest phase)  
**Gates:** 3-5 approval decisions

### Phase 4: Operation
**WHY:** Deploy safely and verify rollback works  
**WHAT:** Deployment rehearsal completed  
**HOW:** Plan deployment, rehearse rollback, document evidence  
**Time:** 30-60 minutes  
**Gates:** 2-3 approval decisions

**Total:** 2-5 hours depending on complexity

---

## Slide 11: Approval Gates Deep-Dive

### What is an Approval Gate?

**Definition:** A checkpoint where you review AI output and decide:
- ✅ **Approve:** Output meets requirements, proceed
- 🔄 **Request Changes:** Output has issues, go back and fix

### Why Gates Matter

**Without gates:**
```
AI generates code → You copy → Deploy → 💥 Breaks in production
```

**With gates:**
```
AI generates code → You review → ❌ Request fix → AI revises → You approve ✅ → Deploy safely
```

**Key principle:** Humans make quality decisions, AI does mechanical work.

---

## Slide 12: Approve vs Request Changes

### Decision Framework

#### ✅ Approve When:
- Scope matches requirements
- Tests cover acceptance criteria
- Security concerns addressed
- API contracts preserved (brownfield)
- You can explain what the code does
- Ready to move to next stage

#### 🔄 Request Changes When:
- Scope too broad or too narrow
- Missing test coverage
- Security holes present
- Breaks existing functionality (brownfield)
- You don't understand the approach
- Acceptance criteria unclear

**Rule:** When in doubt, Request Changes. It's faster to fix now than debug later.

---

## Slide 13: QA Compliance Checkpoints

### Built-in Quality Gates

**Testing Posture:**
- Standard: 80% code coverage minimum
- Critical paths: 100% coverage
- Integration tests: Real HTTP + database

**Security Checks:**
- No hardcoded secrets
- Input validation on boundaries
- Secure headers (brownfield)
- Dependency vulnerability scan

**Deployment Safety:**
- Rollback procedure documented
- Deployment rehearsal completed
- Baseline measurements captured

**Documentation:**
- README with setup instructions
- Architecture decisions recorded
- Known limitations documented

---

## Slide 14: Walking Skeleton Pattern

### What is a Walking Skeleton?

**Definition:** A tiny implementation of the system that performs a small end-to-end function.

**Example for Task Timer:**
```
Walking Skeleton:
✅ POST /tasks → saves to SQLite → returns 201
✅ GET /tasks → reads from SQLite → returns JSON
✅ Static HTML page → calls API → renders tasks
✅ Tests verify HTTP + persistence integration

NOT in Walking Skeleton:
❌ Edit task
❌ Delete task
❌ Task priority
❌ Due dates
```

**Why this matters:** Proves the architecture works before adding features.

---

## Slide 15: Request Changes Feedback Cycle

### How the Cycle Works

```
1. AI generates code plan
2. You review ━━━━┐
3. ❌ Request Changes: "Missing error handling"
4. AI revises plan
5. You review ━━━━┘
6. ✅ Approve
7. AI generates code
8. You verify ━━━━┐
9. Tests fail
10. ❌ Request Changes: "API contract broken"
11. AI fixes code
12. You verify ━━━━┘
13. Tests pass
14. ✅ Checkpoint verified
```

**Typical cycles:** 1-3 iterations per stage  
**Time saved vs debugging later:** 10x

---

## PART 2: MVP WORKSHOP DEEP-DIVE

---

## Slide 16: MVP Workshop Overview

### What You'll Build

**Task Timer Web Application**
- **Frontend:** Plain HTML/JavaScript
- **Backend:** Node.js + Express.js
- **Database:** SQLite
- **API:** RESTful (POST /tasks, GET /tasks)
- **Tests:** 80%+ coverage, integration tests
- **Deployment:** Local only (no cloud)

**Functionality:**
- Create tasks with descriptions
- List all tasks
- Data persists across browser reloads

**22 Stages across 4 phases**

---

## Slide 17: MVP Phase 0 - Initialization

### Phase 0: Initialization

**🤔 WHY:** Verify environment before starting  
**🎯 WHAT:** Working Kiro CLI session  
**⏱ TIME:** 10-15 minutes

**Stages:**
1. **Stage 0.1:** Prerequisites Check
2. **Stage 0.2:** Lab Setup
3. **Stage 0.3:** AI-DLC Doctor

**Key Commands:**
```bash
kiro-cli chat --v3 --model claude-opus-5.5
/aidlc --doctor
/aidlc mvp
```

**Completion:** Kiro session ready, MVP workflow initialized

---

## Slide 18: MVP Phase 1 - Ideation

### Phase 1: Ideation

**🤔 WHY:** Define clear requirements before coding  
**🎯 WHAT:** Approved product scope  
**⏱ TIME:** 15-30 minutes  
**Gates:** 2 approval decisions

**Stages:**
1. **Stage 1.1:** Artifact Gate - 7 product-trade questions
2. **Stage 1.3:** Inception Kick-off - Scope review

**Key Decisions:**
- What persists? (Tasks saved to SQLite)
- What survives reload? (Yes - data persists)
- UI complexity? (Simple HTML, no framework)
- Deployment scope? (Local only, no cloud)

**Approval Gate 1:** Artifact scope matches requirements

---

## Slide 19: MVP Phase 2 - Inception

### Phase 2: Inception

**🤔 WHY:** Plan technical approach and test strategy  
**🎯 WHAT:** Approved architecture + test plan  
**⏱ TIME:** 20-45 minutes  
**Gates:** 3 approval decisions

**Stages:**
1. **Stage 2.1:** Walking Skeleton Definition
2. **Stage 2.2:** Acceptance Criteria
3. **Stage 2.4:** Test Strategy

**Key Outputs:**
- Architecture: Express.js server, SQLite DB, REST API
- Walking Skeleton: POST /tasks + GET /tasks only
- Acceptance Criteria: 5 specific tests
- Test Strategy: 80% coverage, integration tests

**Approval Gates:**
- Gate 2: Walking skeleton scope approved
- Gate 3: Acceptance criteria approved
- Gate 4: Test strategy approved

---

## Slide 20: MVP Phase 3 - Construction

### Phase 3: Construction

**🤔 WHY:** Build and verify working code  
**🎯 WHAT:** Tested, working Task Timer  
**⏱ TIME:** 60-120 minutes (longest phase)  
**Gates:** 5 approval decisions

**Key Stages:**
1. **Stage 3.2:** NFR Requirements
2. **Stage 3.5:** Code Generation - **TWO Decision Points**
3. **Stage 3.6:** Build and Test
4. **Stage 3.7:** Verify Integration

**Critical Concept - Stage 3.5 has TWO gates:**
1. **Decision Point 1:** Approve Code Plan (what to build)
2. **Decision Point 2:** Verify Working Skeleton (it actually works)

**Verification:** `npm test` shows all tests passing

---

## Slide 21: MVP Stage 3.5 - TWO Decision Points

### Stage 3.5: Code Generation

#### Decision Point 1: Approve Code Plan
**🤔 WHY:** Authorize WHAT to build  
**Review:**
- [ ] Plan scope matches approved requirements
- [ ] Verification command is `npm test` with real HTTP + SQLite
- [ ] Tests use temporary database
- [ ] No cloud deployment code

**Enter:** **Approve Plan** or **Request Changes**

#### Decision Point 2: Verify Working Skeleton  
**🤔 WHY:** Prove it WORKS as integrated software  
**Run:** `npm test`

**If tests pass:** **Checkpoint Verified** ✅  
**If tests fail:** **Request Changes** (fix before proceeding)

**Common mistake:** Approving after Decision Point 1 without Decision Point 2  
**Result:** Approving a plan that doesn't actually work

---

## Slide 22: MVP Phase 4 - Operation

### Phase 4: Operation

**🤔 WHY:** Ensure safe deployment and rollback  
**🎯 WHAT:** Deployment rehearsal documented  
**⏱ TIME:** 30-60 minutes  
**Gates:** 2 approval decisions

**Stages:**
1. **Stage 4.1:** Deployment Pipeline (may skip for local-only)
2. **Stage 4.3:** Deployment Execution (may skip for local-only)
3. **Stage 4.4:** Candidate Verification
4. **Stage 4.5:** Baseline Rollback Rehearsal

**Key Outputs:**
- Deployment evidence saved
- Rollback procedure tested
- Production-readiness verified

**For this lab:** Stages 4.1 and 4.3 conditionally skip (local-only deployment)

---

## PART 3: SECURITY-PATCH WORKSHOP DEEP-DIVE

---

## Slide 23: Security-Patch Workshop Overview

### What You'll Fix

**Express.js Status App Hardening**
- **Starting State:** Basic Express app with security holes
- **Vulnerabilities:** X-Powered-By header exposed, missing X-Content-Type-Options
- **Goal:** Add security headers WITHOUT breaking API contracts

**Deliverables:**
- Remove X-Powered-By header
- Add X-Content-Type-Options: nosniff
- 2 existing tests still pass (compatibility)
- 3 new tests verify security headers
- Zero API changes

**10 Stages across 3 phases**

---

## Slide 24: Security-Patch Phase 0 - Initialization

### Phase 0: Initialization

**🤔 WHY:** Establish baseline before patching  
**🎯 WHAT:** Working app + baseline measurements  
**⏱ TIME:** 10-15 minutes

**Stages:**
1. **Stage 0.1:** Prerequisites Check
2. **Stage 0.2:** Lab Setup
3. **Stage 0.3:** Baseline Tests

**Key Commands:**
```bash
kiro-cli chat --v3 --model claude-opus-5.5
/aidlc --doctor
/aidlc security-patch
npm test  # Baseline: 2/2 tests passing
```

**Critical:** Baseline measurements prove what worked BEFORE the patch

---

## Slide 25: Security-Patch Phase 2 - Inception

### Phase 2: Inception (No Phase 1 for brownfield!)

**🤔 WHY:** Understand existing code before patching  
**🎯 WHAT:** Reverse-engineered architecture + patch plan  
**⏱ TIME:** 20-30 minutes  
**Gates:** 2 approval decisions

**Stages:**
1. **Stage 2.1:** Reverse Engineering - **WITH baseline measurements**
2. **Stage 2.3:** Requirements Analysis

**Key Insight:** Brownfield skips Ideation phase (Phase 1)  
**Reason:** Requirements already exist (fix CVE, preserve API)

**Approval Gates:**
- Gate 1: Reverse engineering complete
- Gate 2: Requirements understood

---

## Slide 26: Security-Patch Phase 3 - Construction

### Phase 3: Construction

**🤔 WHY:** Implement security fix safely  
**🎯 WHAT:** Hardened app with passing tests  
**⏱ TIME:** 30-60 minutes  
**Gates:** 3 approval decisions

**Stages:**
1. **Stage 3.2:** NFR Requirements
2. **Stage 3.5:** Code Generation
3. **Stage 3.6:** Build and Test

**Code Changes:**
```javascript
// server.cjs
app.disable('x-powered-by');  // Remove header
app.use((_req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');  // Add header
  next();
});
```

**Tests:** 5/5 passing (2 compatibility + 3 security)

---

## Slide 27: Security-Patch Phase 4 - Operation

### Phase 4: Operation

**🤔 WHY:** Verify deployment safety  
**🎯 WHAT:** Deployment rehearsal completed  
**⏱ TIME:** 20-30 minutes  
**Gates:** 2 approval decisions

**Stages:**
1. **Stage 4.1:** Deployment Pipeline (conditionally skips)
2. **Stage 4.3:** Deployment Execution (conditionally skips)

### Phase 4 Completion (Local Lab)

**Expected behavior:**
- Stage 4.1: **Conditionally skips** (no CI/CD in lab)
- Stage 4.3: **Conditionally skips** (no deployment target)

**Completion checklist:**
- [ ] Both stages show skip decision in `/aidlc --status`
- [ ] Candidate verification completed (`curl` shows headers)
- [ ] Baseline rollback rehearsal completed
- [ ] Rehearsal evidence saved to `operation-rehearsal.txt`

✅ **Phase 4 Complete:** Both stages skipped (expected for local lab)

---

## PART 4: KEY CONCEPTS

---

## Slide 28: Defensive Regression Testing

### What is Defensive Regression Testing?

**Definition:** Tests that verify existing functionality still works after changes.

**Brownfield Pattern:**
```javascript
// BEFORE patch
describe('compatibility tests', () => {
  test('GET /health returns 200', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
  });
  
  test('GET /about returns JSON', async () => {
    const res = await request(app).get('/about');
    expect(res.headers['content-type']).toMatch(/json/);
  });
});

// AFTER patch - same tests must still pass
// + NEW security tests
```

**Rule:** Old tests stay green, new tests verify the patch.

---

## Slide 29: API Contract Preservation

### What is an API Contract?

**Definition:** The public interface your service exposes.

**What must NOT change in a security patch:**
- Status codes (200, 404, 500)
- Response body structure
- Required vs optional fields
- Endpoint URLs
- HTTP methods

**What CAN change:**
- Internal implementation
- Security headers (non-breaking)
- Performance optimizations
- Error messages (careful!)

**How to verify:** Defensive regression tests prove the contract holds.

---

## Slide 30: Deployment Rehearsal

### Why Rehearse Deployment?

**Problem:** Deployment is high-risk, one-time operation  
**Solution:** Rehearse in a safe environment first

**Rehearsal Steps:**
1. Document deployment procedure
2. Execute in lab environment
3. Verify functionality
4. Document rollback procedure
5. Execute rollback
6. Verify rollback worked
7. Save evidence

**Output:** `operation-rehearsal.txt` with:
- Deployment commands executed
- Verification results
- Rollback commands executed
- Rollback verification

**Production:** Use this doc as runbook

---

## Slide 31: Baseline Measurements

### Why Measure Before Patching?

**Problem:** How do you know the patch broke something?  
**Answer:** Compare against baseline

**Baseline Measurements:**
```bash
# Before any changes
npm test          # 2/2 passing ← baseline
curl /health      # 200 OK ← baseline
curl -I /about    # X-Powered-By: Express ← baseline (vulnerable)
```

**After Patch:**
```bash
npm test          # 5/5 passing ← 2 old + 3 new
curl /health      # 200 OK ← still works
curl -I /about    # X-Content-Type-Options: nosniff ← fixed!
                  # X-Powered-By: (absent) ← fixed!
```

**Without baseline:** Can't tell if you broke something or it was already broken.

---

## Slide 32: Testing Postures

### Standard Testing Posture (80% Coverage)

**AI-DLC Default:** 80% code coverage minimum

**What this means:**
```bash
npm test -- --coverage

Coverage summary:
Statements   : 88.24% ( 15/17 )  ✅ > 80%
Branches     : 100.00% ( 0/0 )   ✅
Functions    : 50.00% ( 1/2 )    ❌ < 80%
Lines        : 88.24% ( 15/17 )  ✅ > 80%
```

**Decision:**
- ✅ Approve if critical paths covered
- 🔄 Request Changes if business logic uncovered

**Other Postures:**
- Minimal: 50% (prototypes only)
- High: 95% (payment processing, auth)
- Critical: 100% (security, compliance)

---

## Slide 33: Walking Skeleton vs Full Implementation

### Comparison

| Aspect | Walking Skeleton | Full Implementation |
|--------|------------------|---------------------|
| **Scope** | Minimal end-to-end flow | All features |
| **Time** | 1-2 hours | Days to weeks |
| **Purpose** | Prove architecture works | Deliver all requirements |
| **Tests** | Integration tests only | Unit + integration + E2E |
| **Deployment** | Often skipped | Full CI/CD pipeline |

**Task Timer Example:**

**Walking Skeleton:**
- POST /tasks (create)
- GET /tasks (list)
- Tests verify HTTP + SQLite integration

**Full Implementation (not in this workshop):**
- PUT /tasks/:id (edit)
- DELETE /tasks/:id (delete)
- Task priority
- Due dates
- User authentication
- Task filtering
- Pagination

---

## Slide 34: Request Changes - When and Why

### When to Request Changes

#### Too Broad
```
❌ AI proposes: "Full CRUD API with auth and admin panel"
✅ Request Changes: "Walking skeleton should only be POST + GET"
```

#### Too Narrow
```
❌ AI proposes: "POST endpoint but no GET endpoint"
✅ Request Changes: "Need GET to verify POST worked"
```

#### Missing Tests
```
❌ AI proposes: "Code generated, no tests"
✅ Request Changes: "Need integration tests with real SQLite"
```

#### Security Holes
```
❌ AI proposes: "API key in source code"
✅ Request Changes: "Move secrets to environment variables"
```

**Key:** Request Changes is not a failure, it's quality control.

---

## Slide 35: Approve - When and Why

### When to Approve

#### Scope Matches
```
✅ Artifact scope: "POST /tasks and GET /tasks only"
✅ Code plan: "Implements POST and GET endpoints"
Decision: Approve Plan
```

#### Tests Pass
```
✅ npm test shows 2/2 passing
✅ Integration test hits real SQLite
✅ Coverage > 80%
Decision: Checkpoint Verified
```

#### Security Clean
```
✅ No hardcoded secrets
✅ Input validation on POST body
✅ SQL injection prevented (parameterized queries)
Decision: Approve
```

**Key:** Approval means "ready for next stage," not "perfect code."

---

## PART 5: APPLYING TO REAL WORK

---

## Slide 36: Mapping to client Work

### When to Use MVP Profile (Greenfield)

**Scenarios:**
- Sprint feature: "Build payment webhook handler"
- Internal tool: "Create merchant onboarding dashboard"
- Proof of concept: "Test new payment gateway integration"
- Microservice: "Build transaction reconciliation service"

**Pattern:** Starting from zero, need to build something new

### When to Use Security-Patch Profile (Brownfield)

**Scenarios:**
- CVE fix: "Upgrade Express.js and patch security headers"
- Vulnerability: "Fix SQL injection in legacy API"
- Compliance: "Add GDPR-required logging"
- Performance: "Optimize slow database query"

**Pattern:** Existing code, need to fix without breaking

---

## Slide 37: Adapting AI-DLC to Production

### What Changes for Production?

**Lab → Production Differences:**

| Aspect | Lab | Production |
|--------|-----|------------|
| **Deployment** | Local only | AWS/Cloud |
| **Testing** | 80% coverage | 95%+ for payments |
| **Phase 4** | May skip stages | Full deployment pipeline |
| **Rollback** | Rehearsal only | Actual rollback procedure |
| **Monitoring** | None | CloudWatch, Datadog, etc. |

**What stays the same:**
- 5-phase workflow
- Approval gates
- Request Changes cycle
- Defensive regression testing

---

## Slide 38: Other AI-DLC Profiles

### Beyond MVP and Security-Patch

**Available Profiles:**

1. **PoC (Proof of Concept)**
   - Faster than MVP
   - Lower testing standards
   - Throwaway code
   - Use for: Technical spikes, feasibility studies

2. **Feature Profile**
   - Full production feature
   - Higher testing standards
   - Full deployment pipeline
   - Use for: Sprint work, new capabilities

3. **Enterprise Profile**
   - Highest standards
   - Security reviews
   - Performance testing
   - Use for: Core payment processing, compliance features

**Documentation:** https://awslabs.github.io/aidlc-workflows/

---

## Slide 39: Customizing AI-DLC

### How to Customize

**What You Can Customize:**
- Testing posture (50% → 95%)
- Approval gate questions
- Phase inclusions (skip Phase 4 for local dev)
- Code generation prompts
- Verification commands

**What You Shouldn't Customize:**
- Phase order (always 0 → 1 → 2 → 3 → 4)
- Approval gates (humans must review)
- Verification requirement (always test before deploy)

**How to Customize:**
```bash
# Edit AI-DLC profile configuration
~/.aidlc/profiles/custom-mvp.yaml
```

**See:** AI-DLC docs on custom profiles

---

## Slide 40: Common Mistakes

### Mistake 1: Skipping Prerequisites Check
❌ **Result:** 30 minutes into workshop, discover Node.js not installed  
✅ **Fix:** Always run Prerequisites Check before starting

### Mistake 2: Approving Without Verifying
❌ **Result:** Approve code plan, later discover tests fail  
✅ **Fix:** Run `npm test` before approval (Decision Point 2)

### Mistake 3: Stacking Changes
❌ **Result:** Change model AND edit prompt, don't know which broke it  
✅ **Fix:** One variable change at a time

### Mistake 4: Ignoring Request Changes
❌ **Result:** Accept bad scope, spend hours debugging  
✅ **Fix:** Request Changes early and often

### Mistake 5: No Baseline Measurements
❌ **Result:** Can't tell if patch broke something  
✅ **Fix:** Run tests BEFORE making changes

---

## Slide 41: Troubleshooting Guide

### Common Issues

#### Kiro CLI Issues
```
Problem: "Kiro not signed in"
Solution: kiro-cli login
```

#### AI-DLC Issues
```
Problem: "/aidlc: command not found"
Solution: Check /aidlc --doctor, verify install
```

#### Test Failures
```
Problem: "npm test fails"
Solution: 
1. Read error message carefully
2. Check if baseline tests pass
3. Request Changes with specific error
4. Don't approve until green
```

#### Approval Gates Confusion
```
Problem: "Should I approve?"
Solution: Use decision checklist in workshop
```

**Full troubleshooting:** See workshop Common Issues sections

---

## Slide 42: Time Management Tips

### How to Budget Your Time

**MVP Workshop (3-5 hours):**
- Phase 0: 15 min (3%)
- Phase 1: 30 min (10%)
- Phase 2: 45 min (15%)
- Phase 3: 2 hours (60%)  ← Longest phase
- Phase 4: 45 min (12%)
- Breaks: 15 min

**Security-Patch Workshop (2-3 hours):**
- Phase 0: 15 min (8%)
- Phase 2: 30 min (17%)  ← No Phase 1!
- Phase 3: 1 hour (50%)  ← Longest phase
- Phase 4: 30 min (25%)

**Tips:**
- Schedule uninterrupted time
- Take 5-min break between phases
- Don't rush approval decisions
- Budget extra time for Request Changes cycles

---

## Slide 43: What to Do After Workshop

### Next Steps

**Immediate (Day 1-7):**
1. Apply to small task at work
2. Run through one more time (muscle memory)
3. Share learnings with team
4. Identify production customizations needed

**Short-term (Week 2-4):**
1. Customize AI-DLC profiles for your stack
2. Train team members
3. Establish team approval gate standards
4. Document lessons learned

**Long-term (Month 2+):**
1. Measure quality improvements
2. Adjust testing postures
3. Integrate with CI/CD
4. Scale across team

---

## Slide 44: Resources

### Official Resources
- **AI-DLC Docs:** https://awslabs.github.io/aidlc-workflows/
- **GitHub:** https://github.com/awslabs/aidlc-workflows
- **Kiro CLI:** https://kiro.dev/docs/cli/

### Workshop Materials
- **GitHub Repo:** https://github.com/kangks/aidlc-payments-labs
- **Workshops:** `workshop-mvp-detailed.md`, `workshop-security-patch-detailed.md`
- **Quick Reference:** `workshop-quick-reference.md`
- **Validation Reports:** `VALIDATION-COMPLETE.md`

### Support
- Review Common Issues in each workshop
- Consult validation logs for examples
- Check official AI-DLC docs
- Ask team members who completed workshop

---

## Slide 45: Summary

### Key Takeaways

✅ **AI-DLC = Disciplined AI-Assisted Development**
- 5 phases: Initialization → Ideation → Inception → Construction → Operation
- Human approval gates keep quality high
- Request Changes is quality control, not failure

✅ **Two Workflows:**
- MVP Profile: Greenfield development (new features)
- Security-Patch Profile: Brownfield patching (fix existing code)

✅ **Apply to Real Work:**
- Sprint features → MVP workflow
- CVE fixes → Security-Patch workflow
- Approval gates → Quality decisions
- Request Changes → Catch issues early

✅ **You're Ready:**
- Open `workshop-mvp-detailed.md` or `workshop-security-patch-detailed.md`
- Follow step-by-step
- Trust the process
- **Ship quality code with AI assistance!**

---

## Slide 46: Questions & Next Steps

### Q&A

**Common Questions:**
1. How long will it take me?
   - MVP: 3-5 hours | Security-Patch: 2-3 hours

2. Can I pause and resume?
   - Yes! Kiro saves session state

3. What if I get stuck?
   - Check workshop Troubleshooting section
   - Review validation logs for examples
   - Consult AI-DLC docs

4. Can I use this for [my specific use case]?
   - Probably! MVP = new code, Security-Patch = fix existing

### Ready to Start?

**Pick your workshop:**
- **New to AI-DLC?** Start with Security-Patch (shorter, 2-3 hours)
- **Want full experience?** Do MVP first (longer, more concepts)

**Open workshop file and begin! 🚀**

---

**END OF PRESENTATION**
