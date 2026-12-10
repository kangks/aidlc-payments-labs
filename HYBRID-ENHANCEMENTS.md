# Hybrid Workshop Enhancements
## Implementation Guide for workshop-mvp-detailed.md

**Purpose:** Add pedagogical scaffolding to current format while preserving conciseness  
**Effort:** ~6 hours implementation  
**Target:** Improve first-timer clarity from 5.3/10 to 8-9/10

---

## Enhancement 1: Terminology Glossary

**Location:** Insert after "Prerequisites Check" section (after line 63), before "Roles and perspectives" (before line 66)

**Content to add:**

```markdown
---

## AI-DLC Terminology Guide · 2 minutes

**Read this glossary before starting. These terms appear throughout the workshop.**

| Term | Definition | Example |
|------|------------|---------|
| **Walking Skeleton** | Minimal code proving integration across all architectural layers (UI → HTTP → Database). NOT a full application - just enough to verify the architecture works end-to-end. | For Task Timer: POST /tasks + GET /tasks endpoints with SQLite persistence. Proves browser can call server, server can store data, data survives restart. |
| **Baseline** | A known-good state captured as a Git commit BEFORE making changes. Used as the rollback target if changes break functionality. | After Phase 0 setup, create empty commit: `git commit --allow-empty -m "Baseline"`. If Phase 3 code fails, `git reset --hard <baseline-sha>` to recover. |
| **Operation Rehearsal** | Practice deployment and rollback procedures in a safe environment (local lab or staging) BEFORE executing in production. Documents evidence that procedures work. | Run deployment script locally, verify app works, run rollback script, verify rollback works. Save commands and outputs to `operation-rehearsal.txt`. |
| **Advisory Review** | AI-generated automated checking of artifacts against quality criteria. Flags potential issues (scope misalignment, vague criteria, missing tests). Human decides whether to accept or address findings. | After intent artifact generated, advisory review checks: "Problem statement promises task-level attribution but scope excludes task names." Human decides: "Valid finding" (Request Changes) or "Acceptable for MVP" (Approve anyway). |
| **Unit of Work** | One integrated vertical slice of functionality spanning all layers (UI, API, database). Deliverable as one testable, deployable piece. | "Task Timer" is ONE Unit: Create task UI + POST endpoint + SQLite storage + GET endpoint + History display. NOT split into "API Unit" and "UI Unit". |
| **Approval Gate** | Checkpoint where human reviews AI output and decides: **Approve** (proceed to next stage) or **Request Changes** (revise and re-review). Gates prevent bad decisions from propagating. | Stage 3.5 Code Generation has TWO gates: (1) Approve code PLAN, (2) Verify working SKELETON. Can't skip gate 2 even if gate 1 approved. |

**Key Principle:** These terms have specific meanings in AI-DLC. When you see them in the workshop, refer back to this glossary.

---
```

**Why this helps:** Addresses 6 critical "undefined term" gaps identified by validation agents. Prevents confusion when terms appear in later stages.

---

## Enhancement 2: Phase WHY/WHAT/HOW Overviews

**Add 5 short sections (one before each phase). Each section: ~15-20 lines.**

---

### Phase 0 Overview

**Location:** Insert before "Phase 0 — Initialization · 20 minutes" section (before line 79)

**Content to add:**

```markdown
### Phase 0 — Initialization

**🤔 WHY this phase exists:**

Before writing any code, you need a working environment where AI-DLC and Kiro CLI can communicate. Without proper initialization, later stages fail silently or produce errors that waste time debugging. This phase front-loads all setup blockers.

**🎯 WHAT you'll achieve:**

By the end of Phase 0, you will have:
- ✅ A clean Git repository with baseline commit
- ✅ AI-DLC configured for MVP workflow
- ✅ Kiro CLI session connected and authenticated
- ✅ Workspace ready for Ideation (Phase 1)

**⏱ Time budget:** 20 minutes

**🚪 No approval gates:** Phase 0 is fully automated. First human decision is in Phase 1.

**Common failure:** Starting in a directory with existing code triggers brownfield detection instead of greenfield. Solution: Use `mktemp -d` to create clean workspace.

---

#### Detailed walkthrough:

**Phase 0 — Initialization · 20 minutes**
```

---

### Phase 1 Overview

**Location:** Insert before "Phase 1 — Ideation · 35 minutes" section (before line 125)

**Content to add:**

```markdown
### Phase 1 — Ideation

**🤔 WHY this phase exists:**

The #1 cause of project failure is building the wrong thing. Ideation forces you to define WHAT you're building and WHY before any design or code. Without this phase, scope creeps ("let's add auth!"), acceptance criteria stay vague ("make it work"), and you discover missing requirements in Phase 3 when fixing them is expensive.

**🎯 WHAT you'll achieve:**

By the end of Phase 1, you will have:
- ✅ Answered 7 product-trade questions defining scope boundaries
- ✅ Created `intent-statement.md` with problem, users, success criteria
- ✅ Created `stakeholder-map.md` identifying decision-makers
- ✅ Made 2 approval decisions (summary confirmation + artifact approval)
- ✅ Explicit OUT-of-scope list (what you're NOT building)

**⏱ Time budget:** 35 minutes (4 stages)

**🚪 Approval gates:** 2
- Gate 1: Summary confirmation after answering questions
- Gate 2: Artifact approval (intent statement + stakeholder map)

**Key insight from validation:**
> "Define what survives reload and restart BEFORE API design. Otherwise a working browser demo could still lose the data it claims to retain."

**Common mistakes:**
- ❌ Approving artifacts without reading them (artifact blindness)
- ❌ Accepting vague success criteria like "persistence works"
- ❌ Not explicitly stating what's OUT of scope

**Decision framework:**
- **Approve** when: User clear, success criteria testable, boundaries explicit
- **Request Changes** when: Vague criteria, scope includes excluded features, contradictions between problem and solution

---

#### Detailed walkthrough:

**Phase 1 — Ideation · 35 minutes**
```

---

### Phase 2 Overview

**Location:** Insert before Phase 2 section (around line 155 based on structure)

**Content to add:**

```markdown
### Phase 2 — Inception

**🤔 WHY this phase exists:**

You have clear requirements (Phase 1), but HOW will you build it? Inception plans the technical approach, defines the "walking skeleton," and establishes test strategy BEFORE writing code. This prevents "code first, test never" anti-patterns.

**🎯 WHAT you'll achieve:**

By the end of Phase 2, you will have:
- ✅ Walking skeleton defined (thinnest end-to-end slice)
- ✅ Acceptance criteria documented (how to verify it works)
- ✅ Test strategy approved (80% coverage, integration tests)
- ✅ Architecture decided (Express.js + SQLite + vanilla JS)
- ✅ Made 3-4 approval decisions on design approach

**⏱ Time budget:** 55 minutes (8-9 stages, some conditional)

**🚪 Approval gates:** 3-4 (varies by conditions)
- Walking skeleton scope
- Acceptance criteria
- Test strategy
- Architecture (if applicable)

**Key concept: Walking Skeleton**

A walking skeleton is NOT:
- ❌ Full CRUD (Create, Read, Update, Delete)
- ❌ All features from Phase 1 scope
- ❌ Production-ready polish

A walking skeleton IS:
- ✅ Thinnest possible end-to-end flow
- ✅ Proves architecture layers can communicate
- ✅ For Task Timer: POST /tasks + GET /tasks (proves UI→HTTP→SQLite)

**Common mistakes:**
- ❌ Defining skeleton as "full app minus polish"
- ❌ Approving test strategy without integration tests
- ❌ Accepting "manual testing only" (no automation)

**Decision framework:**
- **Approve** when: Skeleton is minimal, tests prove integration, 80% coverage achievable
- **Request Changes** when: Skeleton too broad, tests are manual only, missing acceptance criteria

---

#### Detailed walkthrough:

**Phase 2 — Inception · 55 minutes**
```

---

### Phase 3 Overview

**Location:** Insert before Phase 3 section (around line 180 based on structure)

**Content to add:**

```markdown
### Phase 3 — Construction

**🤔 WHY this phase exists:**

This is where code is generated and verified. Construction is the LONGEST and HIGHEST-RISK phase because:
- AI generates hundreds of lines of code
- Easy to approve plans without verifying they work
- Integration bugs hidden until tests run
- Most Request Changes cycles happen here

**🎯 WHAT you'll achieve:**

By the end of Phase 3, you will have:
- ✅ Working code (server.js, index.html, tests)
- ✅ Passing tests (`npm test` shows all green)
- ✅ Verified integration (HTTP + SQLite + UI proven)
- ✅ 80%+ code coverage
- ✅ Made 5+ approval decisions including TWO at Code Generation

**⏱ Time budget:** 75 minutes (longest phase)

**🚪 Approval gates:** 5+ (most of any phase)
- NFR requirements
- Code plan approval ← **Decision Point 1**
- Skeleton verification ← **Decision Point 2**
- Build and test confirmation
- Final checkpoint

**🚨 CRITICAL: Stage 3.5 has TWO Decision Points**

:::alert{type="warning"}
**Common mistake:** Approving after Decision Point 1 (code plan) without Decision Point 2 (working skeleton).

**Why this fails:** A great-looking plan can generate broken code. You MUST run `npm test` and verify integration before approving.

**Correct sequence:**
1. Review code plan → **Approve Plan** (DP1)
2. AI generates code (wait 2-5 minutes)
3. Run `npm test` in terminal
4. If tests pass → **Checkpoint Verified** (DP2)
5. If tests fail → **Request Changes** with error details

**Never skip DP2.** Code plan approval ≠ working code.
:::

**Common mistakes:**
- ❌ Approving code plan without verifying tests pass (most common)
- ❌ Accepting tests that mock database instead of real SQLite
- ❌ Not checking if tests prove UI→HTTP→Database integration
- ❌ Approving when coverage is 50% (below 80% threshold)

**Decision framework:**
- **Approve Plan (DP1)** when: Scope matches requirements, verification is `npm test`, temporary test DB used
- **Checkpoint Verified (DP2)** when: `npm test` passes, real integration proven, coverage ≥80%
- **Request Changes** when: Tests fail, mocks used instead of real integration, coverage too low

---

#### Detailed walkthrough:

**Phase 3 — Construction · 75 minutes**
```

---

### Phase 4 Overview

**Location:** Replace the existing Phase 4 section (lines 238-240) with this expanded version

**Content to replace existing Phase 4 section:**

```markdown
### Phase 4 — Operation

**🤔 WHY this phase exists:**

Real production software requires deployment, monitoring, incident response, and change management. Phase 4 teaches these Operation disciplines even though MVP profile skips actual execution in local labs.

**🎯 WHAT you'll achieve:**

By the end of Phase 4, you will have:
- ✅ Understanding of what Operation phase includes
- ✅ Confirmed that MVP profile skips deployment stages (by design)
- ✅ Verified workflow status shows "Completed"
- ✅ Knowledge of when to use workflows that include full Operation

**⏱ Time budget:** 5 minutes

**🚪 Approval gates:** 0 (informational only)

---

#### What IS Operation? (In Full Workflows)

**Full Operation phase includes:**

1. **Stage 4.1 - Deployment Pipeline Setup**
   - Configure CI/CD (GitHub Actions, Jenkins, AWS CodePipeline)
   - Set up staging and production environments
   - Define deployment triggers and approval workflows

2. **Stage 4.2 - Monitoring and Alerting**
   - Configure application monitoring (CloudWatch, Datadog, New Relic)
   - Set up error tracking (Sentry, Rollbar)
   - Define SLOs (Service Level Objectives) and alerts

3. **Stage 4.3 - Deployment Execution**
   - Deploy to staging environment
   - Run smoke tests
   - Deploy to production (with approval gate)
   - Verify deployment success

4. **Stage 4.4 - Incident Response Planning**
   - Document rollback procedures
   - Define incident escalation paths
   - Create runbooks for common failures

**When to use workflows that INCLUDE Operation:**
- **Enterprise Profile:** Full production deployment with monitoring
- **Feature Profile:** Deploying to existing production system
- **Security-Patch Profile:** Fixing CVEs in production (includes deployment + rollback rehearsal)

---

#### Why MVP Profile SKIPS Operation

**Local lab limitations:**
- ❌ No CI/CD system (GitHub Actions, Jenkins)
- ❌ No staging/production environments (only localhost)
- ❌ No monitoring infrastructure (CloudWatch, etc.)
- ❌ No deployment target (no AWS, Heroku, cloud)

**What MVP teaches instead:**
- ✅ Awareness that Operation exists
- ✅ When to bring Operation into planning
- ✅ How to verify work is complete without deployment

---

#### How to Complete Phase 4 in This Lab

**Step 1: Check workflow status**

In Kiro CLI, run:

```bash
/aidlc --status
```

**Expected output:**

```
Workflow: MVP Profile
Phase: OPERATION
Status: Completed

Recent Stages:
✅ 3.6 Build and Test - Completed
✅ 3.7 Verify Integration - Completed
✅ Phase 3 Construction - COMPLETE

Phase 4 (Operation):
ℹ️  Stage 4.1 Deployment Pipeline - Skipped (no CI/CD configured)
ℹ️  Stage 4.3 Deployment Execution - Skipped (no deployment target)
✅ Workflow terminal state reached
```

**Key indicators:**
- Stages 4.1 and 4.3 show "Skipped" (normal for local lab)
- Phase 3 shows "COMPLETE"
- Overall status: "Completed"

:::alert{type="success"}
**This is CORRECT.** MVP profile is designed to skip deployment stages in local environments. The workflow is complete when you see this output.
:::

---

**Step 2: Review test evidence**

Review your test output from Phase 3:

```bash
cd <your-lab-directory>
npm test
```

**Verify:**
- ✅ All tests pass
- ✅ Coverage ≥80%
- ✅ Integration proven (HTTP + SQLite)

---

**Step 3: Save your evidence**

Create a completion record:

```bash
cat > workshop-completion.txt <<EOF
# Task Timer MVP - Completion Record

## Workflow Status
Phase: Operation
Status: Completed
Date: $(date)

## Test Evidence
$(npm test 2>&1)

## Coverage
$(npm test -- --experimental-test-coverage 2>&1 | grep -A 5 "Coverage")

## Deployment Notes
MVP profile completed at Construction phase.
Operation stages 4.1 and 4.3 conditionally skipped (local lab, no deployment infrastructure).

## Next Steps
If this becomes a client production feature:
1. Use Enterprise or Feature profile (includes full Operation)
2. Set up CI/CD pipeline (GitHub Actions recommended)
3. Configure staging and production environments
4. Add monitoring (CloudWatch, Datadog)
5. Document deployment and rollback procedures
EOF
```

---

**Step 4: Record stopping point**

The workshop ends here. Operation phase is complete (stages skipped by design).

---

#### ✅ What Just Happened

You completed the MVP workflow! Here's what you learned:

**About MVP Profile:**
- ✅ Greenfield development workflow (new code from scratch)
- ✅ 5 phases (Initialization → Ideation → Inception → Construction → Operation)
- ✅ 19+ approval gates (human decisions at critical checkpoints)
- ✅ Walking skeleton pattern (minimal integration proof)
- ✅ Operation awareness (what's needed for production)

**Key Skills Developed:**
1. **Scope Definition:** Defining what's IN vs OUT before coding
2. **Approval Decisions:** When to Approve vs Request Changes
3. **Walking Skeleton:** Building minimal integration first
4. **Test Verification:** Proving code works with `npm test`
5. **Operation Planning:** Understanding deployment requirements

**Critical Lessons:**
- **Code plan ≠ working code:** Always verify with tests (Stage 3.5 DP2)
- **Define persistence early:** "What survives reload/restart?" (Phase 1)
- **Skeleton before features:** Prove architecture before adding complexity
- **Skip ≠ failure:** Operation stages skip in local labs (by design)

---

#### Next Steps: Applying to Real client Work

**When to use MVP profile:**
- 🆕 New internal tool (e.g., merchant onboarding dashboard)
- 🆕 Proof of concept (e.g., test payment gateway integration)
- 🆕 Sprint feature starting from zero (e.g., new API endpoint)

**When to use OTHER profiles:**
- 🔧 **Security-Patch Profile:** Fix CVE in existing code (see `workshop-security-patch-detailed.md`)
- 🏢 **Enterprise Profile:** Production deployment with full Operation phase
- ⚡ **PoC Profile:** Faster MVP with lower testing standards

**Adapting for production:**

1. **Phase 1 changes:**
   - Include stakeholders (product, QA, security)
   - Define regulatory requirements (PCI-DSS, SOC2)
   - Add customer impact analysis

2. **Phase 3 changes:**
   - Increase coverage to 95%+ for payment processing
   - Add security review gate
   - Include performance testing

3. **Phase 4 addition:**
   - Use Enterprise profile (includes full Operation)
   - Set up monitoring and alerts
   - Document runbooks and escalation

**Try it:** Pick a small sprint task (1-2 days scope) and run it through MVP workflow. Compare velocity and quality vs. your current process.

---

#### 🎉 Workshop Complete!

**Time spent:** 3-5 hours  
**Stages completed:** 20+ stages  
**Approval decisions made:** 19+ gates  
**Code generated:** Working Task Timer app

**What's next?**
1. Try Security-Patch workshop (2-3 hours, brownfield workflow)
2. Apply MVP to real work this sprint
3. Share learnings with team
4. Customize AI-DLC profiles for client stack

**Resources:**
- **AI-DLC Docs:** https://awslabs.github.io/aidlc-workflows/
- **GitHub:** https://github.com/awslabs/aidlc-workflows
- **This Repository:** https://github.com/kangks/aidlc-payments-labs
- **Quick Reference:** `workshop-quick-reference.md`

**Questions?** See "Common Issues" section below or consult validation logs in `workshop-runs/`.

---
```

---

## Enhancement 3: Alert Boxes at Critical Points

**Add 3 alert boxes at key decision points.**

---

### Alert Box 1: Stage 1.1 (Two Confirmations)

**Location:** After Stage 1.1 description, before Stage 1.3

**Content to add:**

```markdown
:::alert{type="info" header="Understanding the Two-Step Confirmation"}
Stage 1.1 has TWO separate confirmations:

1. **Summary Confirmation:** After answering 7 questions, Kiro shows a summary. You confirm "Looks correct" or request changes.

2. **Artifact Gate:** After summary confirmation, Kiro generates intent-statement.md and stakeholder-map.md. You review these artifacts and either Approve or Request Changes.

**Why two steps?**
- Summary confirmation checks your ANSWERS were captured correctly
- Artifact gate checks the GENERATED DOCUMENTS match your intent

**Common confusion:** "I already confirmed, why am I reviewing again?"
- First confirmation = data input validation
- Second confirmation = output artifact quality

**Decision:** Both confirmations are required. You can Request Changes at either point.
:::
```

---

### Alert Box 2: Stage 3.5 (TWO Decision Points)

**Already covered in Phase 3 Overview above** - the warning alert about DP1 vs DP2.

---

### Alert Box 3: Phase 4 Completion

**Already covered in Phase 4 expanded section above** - the success alert about skips being correct.

---

## Enhancement 4: "What Just Happened" Reflections

**Add 3 reflection sections after key stages.**

---

### Reflection 1: After Stage 1.1

**Location:** After Stage 1.1 completion, before Stage 1.3

**Content to add:**

```markdown
---

#### ✅ What Just Happened (Stage 1.1)

You completed your first approval gate! Here's what you learned:

**Decision Made:**
- ✅ Reviewed 7 product-trade questions
- ✅ Confirmed summary was accurate
- ✅ Approved intent artifacts (or requested changes)

**Key Concepts:**
- **Scope Boundaries:** You explicitly defined what's IN and what's OUT
- **Approval Gates:** You made first "Approve vs Request Changes" decision
- **Artifact Review:** You saw how AI generates documents from your answers

**Progress:** 1 of 4 Ideation stages complete (25% of Phase 1)

**Common Takeaway:**
> "Defining what's NOT included is as important as defining what IS included."

**Next:** Stage 1.3 will verify the technical feasibility of what you scoped.

---
```

---

### Reflection 2: After Stage 3.5 Decision Point 2

**Location:** After Stage 3.5 completion (after npm test verification)

**Content to add:**

```markdown
---

#### ✅ What Just Happened (Stage 3.5)

You navigated the most critical stage! Here's what you learned:

**Decisions Made:**
- ✅ **Decision Point 1:** Approved code plan (WHAT to build)
- ✅ **Decision Point 2:** Verified working skeleton (it WORKS)

**Key Concepts:**
- **Two-Gate Protection:** Code plan ≠ working code
- **Integration Proof:** `npm test` verified UI→HTTP→SQLite actually works
- **Walking Skeleton:** You built minimal end-to-end flow, not full application

**Progress:** 5 of 7 Construction stages complete (71% of Phase 3)

**Critical Lesson:**
> "Always run verification command before approving. A perfect plan can generate broken code."

**What's Next:**
- Stage 3.6: Build and test additional components
- Stage 3.7: Verify full integration

**Confidence Check:**
If `npm test` passed, you have:
- ✅ Working HTTP server
- ✅ SQLite persistence
- ✅ Integration between all layers
- ✅ Automated tests proving it

**If tests failed:** Request Changes was correct. After fix, re-run this reflection.

---
```

---

### Reflection 3: After Phase 4

**Already included in Phase 4 expanded section above** - the "What Just Happened" section at end.

---

## Implementation Checklist

**To apply these enhancements to workshop-mvp-detailed.md:**

- [ ] **1. Add Terminology Glossary** (after line 63)
  - 6 terms defined
  - Table format
  - Examples for each term

- [ ] **2. Add Phase 0 Overview** (before line 79)
  - WHY/WHAT/HOW structure
  - Time budget
  - Approval gates (none)

- [ ] **3. Add Phase 1 Overview** (before Phase 1 section)
  - WHY/WHAT/HOW structure
  - Time budget
  - 2 approval gates
  - Decision framework

- [ ] **4. Add Phase 2 Overview** (before Phase 2 section)
  - WHY/WHAT/HOW structure
  - Time budget
  - 3-4 approval gates
  - Walking skeleton explanation

- [ ] **5. Add Phase 3 Overview** (before Phase 3 section)
  - WHY/WHAT/HOW structure
  - Time budget
  - 5+ approval gates
  - TWO Decision Points warning

- [ ] **6. Replace Phase 4 Section** (replace lines 238-240)
  - Expanded from 3 lines to ~100 lines
  - What IS Operation explanation
  - Why MVP skips it
  - How to complete in lab
  - Next steps for production

- [ ] **7. Add Alert Box: Two Confirmations** (after Stage 1.1)
  - Explains summary vs artifact gate
  - Why two steps exist

- [ ] **8. Add Reflection: After Stage 1.1**
  - What you learned
  - Key concepts
  - Progress indicator

- [ ] **9. Add Reflection: After Stage 3.5**
  - Two-gate navigation
  - Integration proof
  - Critical lesson

---

## Validation After Implementation

**After applying enhancements, re-test with fresh executor agent:**

**Expected improvements:**
- Terminology confusion: 6 gaps → 0 gaps (glossary resolves)
- Phase understanding: Agents see WHY before HOW
- Phase 4 confusion: 3/10 → 7-8/10 (expanded explanation)
- Overall clarity: 5.3/10 → 8-9/10

**Success criteria:**
- ✅ Fresh executor agent rates clarity ≥8/10 on all 3 sample stages
- ✅ Zero "undefined term" confusion points
- ✅ Phase 4 completion understood without confusion
- ✅ Supervisors recommend "SHIP WITH CONFIDENCE"

---

## Estimated Implementation Time

| Enhancement | Time |
|-------------|------|
| 1. Terminology Glossary | 1 hour |
| 2. Phase Overviews (5 sections) | 2 hours |
| 3. Alert Boxes (3 boxes) | 30 min |
| 4. Reflections (3 sections) | 1 hour |
| 5. Phase 4 Expansion | 1 hour |
| 6. Testing and polish | 30 min |
| **Total** | **6 hours** |

---

## Next Steps

1. **Review this enhancement guide** - Confirm approach with user
2. **Apply enhancements** - Edit workshop-mvp-detailed.md
3. **Validate changes** - Launch fresh executor agent
4. **Compare ratings** - Target: 5.3/10 → 8-9/10
5. **Ship when ready** - Commit and push to GitHub

**Status:** ⏳ Awaiting user approval to implement
