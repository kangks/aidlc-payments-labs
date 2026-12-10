# Email to team lead - Two-Day Workshop Proposal

**Subject:** AI-DLC Workshop Proposal: Two-Day Format for client Team

---

## Email Content

```
Hi team lead,

Following up on our discussion about AI-DLC training for the team's engineering team.

**Core goal:** Familiarize the team with AI-DLC workflow - how to structure AI-assisted development with quality gates.

**Engagement format is flexible** - DoiT adapts to what works best for the team's distributed team and schedules.

**Recommended approach:**
1. **Foundation:** Online self-paced learning (start anytime, 2-3 weeks)
2. **Application:** Bring own topics - format adapts to the team's needs:
   - Async support via Slack/email
   - Online deep-dive sessions with specific squads
   - In-person workshop (2 days)

This way the team learns the workflow first (following guided examples), then applies it to real client work in whatever format fits best.

---

## Phase 1: Foundation - Online Self-Paced Learning

**Goal:** Familiarize team with AI-DLC workflow through guided exercises

**Format:** Self-paced, asynchronous  
**Duration:** 2-3 weeks at own pace  
**Investment:** 8-12 hours per person  
**Why start here:** Fast to start, works for distributed teams, builds consistent foundation

### What DoiT provides:
- GitHub repo with complete guided materials:
  - AI-DLC concept guides (5 phases, approval gates, all 4 scopes)
  - Scripted hands-on exercises (step-by-step)
  - Pre-defined mini-projects with walkthroughs:
    - MVP mini-project (build simple webhook endpoint)
    - Security Patch mini-project (upgrade dependency, fix tests)
    - Bug Fix mini-project (fix retry logic, add regression tests)
    - PoC mini-project (prove WebSocket can handle load)
  - Templates and checklists
- Async support via Slack/email
- Weekly 1-hour office hours (optional live Q&A)
- Review and feedback on submitted work

### What the team does:
1. Read AI-DLC concept guides (understand framework)
2. Follow scripted exercises at own pace
3. Complete pre-defined mini-projects (2-4 hours each)
4. Submit completed work for review
5. Share learnings with team

### Outcome:
✅ the team familiar with AI-DLC workflow across all 4 scopes  
✅ Consistent foundation across team  
✅ Ready to apply to real client work

---

## Phase 2: Application - Bring Your Own Topics (Flexible Format)

**Goal:** Apply AI-DLC to real client work

**Format adapts to the team's needs** - DoiT supports application in whatever way fits the team:

### Option A: Async Support
**What:** Ongoing Slack/email support as the team applies AI-DLC to their projects  
**Investment:** As needed  
**Best for:** Teams working on different projects, need flexibility

### Option B: Online Deep-Dive Sessions
**What:** 2-4 hour online sessions with specific squads focusing on their project  
**Investment:** Per session  
**Best for:** Specific squad needs live guidance without travel

### Option C: In-Person Workshop (High Touch)
**What:** 2 full days at client office  
**Format:** Bangkok proven approach - "One screen, one plan" (Day 1) → "Many keyboards, one codebase" (Day 2)  
**Best for:** Substantial project (5-6 Units), full team collaboration, maximum impact

**All options:**
- Bring own topics (real client projects)
- Apply AI-DLC workflow learned in Phase 1
- Format is secondary to goal: familiarizing the team with AI-DLC

---

## If You Choose Option C (In-Person Workshop): Day-by-Day Breakdown

### Day 1: Planning Together (Nobody Codes)

**09:00-10:00: Intro and Kick-off**
- Welcome and introductions
- AI-DLC overview: 5 phases, approval gates
- Project introduction (see use cases below)
- Form pairs/teams

**10:00-10:30: Phase 0 - Initialization**
- Install and verify tools
- Run health check
- Create project workspace
- Initialize AI-DLC workflow

**10:30-12:30: Phase 2 - Inception (Part 1)**
- Define practices (testing standards, coverage requirements)
- Gather requirements (user stories, acceptance criteria)
- Design walking skeleton (minimal end-to-end flow)
- **APPROVAL GATES:** Team reviews and approves together

**12:30-13:30: Lunch**

**13:30-14:30: Phase 2 - Inception (Part 2)**
- Break work into Units (5-6 independent pieces)
- Define contracts between Units (APIs, data formats)
- Create claim board (who builds what on Day 2)
- **KEY OUTPUT:** Everyone knows what they're building tomorrow

**14:30-16:30: Phase 3 - First Bolt**
- Walk through ONE Unit end-to-end as team
- Watch AI generate code plan → Team approves
- Watch AI write code → Verify tests pass
- **LEARN THE PATTERN** for Day 2

**16:30-17:00: Day 1 Retrospective**
- Review decisions made
- Clarify confusion
- Confirm Unit assignments
- Preview Day 2

### Day 1 Takeaways:
✅ Clear requirements documented
✅ Architecture agreed upon
✅ Work divided into 5-6 Units
✅ Each Unit has clear acceptance criteria
✅ Everyone claimed their piece for Day 2
✅ ONE Unit completed as example
✅ Team confident in the workflow

**Who's needed on Day 1:**
- Engineers (review technical decisions)
- Product (clarify requirements)
- QA (define acceptance tests)
- **Everyone participates in approval gates**

---

## Day 2: Building in Parallel (Everyone Codes)

**09:00-09:30: Day 2 Kick-off**
- Quick retrospective from Day 1
- Everyone starts their own AI session
- Create Git branches for each Unit
- Troubleshoot any issues

**09:30-12:30: Phase 3 - Construction (Parallel)**
- **Everyone builds their Unit independently**
- AI generates code for your Unit
- You approve at gates:
  - Approve code plan
  - Verify tests pass
  - Request changes if needed
- Facilitators circulate to help

**12:30-13:30: Lunch**

**13:30-15:00: Phase 3 - Integration**
- Merge all Units to main branch
- Run integration test suite
- Fix any conflicts
- Run CI pipeline

**15:00-16:00: Demo and Reflections**
- Each person demos their Unit (5 min)
- Show integrated application working
- Walk through audit trail (all decisions documented)
- Discuss critical decision points

**16:00-17:00: Phase 4 - Operation**
- Deploy to staging environment
- Smoke test deployment
- Rehearse rollback procedure
- Document deployment evidence

### Day 2 Takeaways:
✅ Working code for all Units
✅ All tests passing (80%+ coverage target)
✅ Integrated application deployed to staging
✅ Demo-ready software
✅ Audit trail of all decisions
✅ Team confident using AI-DLC independently

**Who's needed on Day 2:**
- Engineers (build their Units)
- Product (review demos, verify requirements met)
- QA (verify tests, check acceptance criteria)
- **Everyone ships working software**

---

## Overall Takeaways

By the end of this workshop, your team will:

**Understand:**
- 5 AI-DLC phases and when to use them
- Approval gates (Approve vs Request Changes)
- Walking skeleton pattern
- Units of Work concept
- Greenfield vs Brownfield workflows

**Be able to:**
- Structure AI-assisted development with quality gates
- Break work into independent Units
- Make decisions at approval gates
- Verify AI-generated code with tests
- Integrate parallel work safely
- Apply this to real client features

**Have built:**
- Real working software (not demo-ware)
- 80%+ test coverage
- Deployed to staging
- Full audit trail of decisions

**Most importantly:**
Your team learns by DOING, not just watching slides.

---

## Use Case Options

### For Phase 1 (Online): Follow Scripted Mini-Projects
Pre-defined exercises provided in GitHub repo (everyone follows same path):

**Mini-Project 1: MVP Profile** (2-3 hours)
- Build simple webhook receiver endpoint from scratch
- Write tests, deploy locally
- Learn greenfield AI-DLC workflow

**Mini-Project 2: Security Patch Profile** (2-3 hours)
- Upgrade Express.js dependency (fix CVE)
- Fix breaking changes in tests
- Learn brownfield patching workflow

**Mini-Project 3: Bug Fix Profile** (2-3 hours)
- Fix retry logic bug in existing code
- Add regression tests
- Learn surgical fix workflow

**Mini-Project 4: PoC Profile** (2-3 hours)
- Build WebSocket proof-of-concept
- Measure performance, decide feasibility
- Learn exploration workflow

Everyone completes all 4 (or subset), following step-by-step guidance.

### For Phase 2 (In-Person): Bring Your Own Project
Whole team picks ONE substantial project (5-6 Units, 2-day scope):
- Choose from 7 options below (or bring your own)
- Real client business value
- Team builds it together

### Option 1: Payment Webhook System ⭐ RECOMMENDED

**What we'll build:**
- Unit 1: Webhook receiver endpoint (POST /webhooks/payment)
- Unit 2: Event validation & signature verification
- Unit 3: Retry logic with exponential backoff
- Unit 4: Status dashboard (track delivery success/failure)
- Unit 5: Alert system for failed deliveries
- Unit 6: Webhook event log for debugging

**Business value:**
Reliable payment notifications to merchants. Currently, do you handle webhook retries manually or have engineers debug failed deliveries? This automates it.

**Why recommended:**
- Clear requirements (industry-standard webhook patterns)
- Independent Units (easy to split Day 1, build Day 2)
- Everyone on team understands webhooks
- High business value for payments company
- 2-day scope is proven (we've run this before)

**Technologies:**
Node.js, Express.js, PostgreSQL/MySQL, Redis (for queue), REST API

---

### Option 2: Merchant Onboarding API

**What we'll build:**
- Unit 1: Onboarding status endpoint (GET /merchants/:id/status)
- Unit 2: KYC document upload (POST /merchants/:id/kyc)
- Unit 3: Fee schedule management (PUT /merchants/:id/fees)
- Unit 4: Compliance checklist tracker
- Unit 5: Admin dashboard for support team
- Unit 6: Notification system (email/SMS for status updates)

**Business value:**
Faster merchant onboarding, less support load. How long does merchant onboarding take now? This streamlines it.

**Why good fit:**
- Real pain point for payments companies
- Clear user stories (merchant, admin, compliance roles)
- Testable workflows
- Integrates with existing systems

**Technologies:**
Node.js, Express.js, PostgreSQL, S3 (for documents), REST API

---

### Option 3: Transaction Reconciliation Tool

**What we'll build:**
- Unit 1: Transaction export API (GET /transactions?date_range)
- Unit 2: Mismatch detection algorithm (compare internal vs partner)
- Unit 3: Manual review UI (flag discrepancies)
- Unit 4: Automated report generation (daily/weekly summaries)
- Unit 5: Slack/email notification integration
- Unit 6: Audit log for all reconciliation actions

**Business value:**
Reduce manual reconciliation work. How many hours does your team spend on reconciliation now?

**Why good fit:**
- Clear success criteria (mismatches detected)
- Involves multiple systems (good for integration practice)
- Real operational pain point
- Immediate time savings

**Technologies:**
Node.js, Express.js, PostgreSQL, React (for UI), Slack API

---

### Option 4: Fraud Detection Scoring Service

**What we'll build:**
- Unit 1: Scoring API (POST /fraud/score)
- Unit 2: Rule engine (velocity, amount, location checks)
- Unit 3: Machine learning model integration (existing model or simple heuristics)
- Unit 4: Admin UI for rule management
- Unit 5: Reporting dashboard (fraud patterns, false positives)
- Unit 6: Real-time alerting system

**Business value:**
Reduce fraud losses, faster detection. What's your current fraud detection process?

**Why good fit:**
- High business impact
- Mix of rules and ML (interesting technically)
- Real-time requirements (good for learning)
- Clear metrics (precision, recall)

**Technologies:**
Node.js, Express.js, PostgreSQL, Python (for ML), REST API

---

### Have a Different Idea?

If none of these fit, we can discuss alternatives! Ideal characteristics:
- 2-4 days total effort (not weeks)
- Splits into 5-6 independent pieces
- Testable locally
- Clear business value
- Your team knows the domain

---

## Prerequisites

### Phase 1 (Online):
**For participants:**
- Node.js 24+
- Git 2.28+
- Kiro CLI (install link provided in materials)
- AI-DLC runtime (install link provided in materials)
- Slack access for async support

**No logistics needed** - work from their own desks

### Phase 2 (In-Person):
**For participants:**
- Already have tools installed from Phase 1
- Completed at least one Phase 1 project

**For client (logistics):**
- Room for 2 full days
- Projector for Day 1
- Good wifi (everyone coding on Day 2)
- Power outlets for 10-15 laptops
- Lunch arrangements

---

## Investment

### Foundation (Online):
**Time:** 8-12 hours per person over 2-3 weeks (self-paced)  
**Cost:** Included as AWS partnership benefit  
**What client gets:**
- Team familiar with AI-DLC workflow
- Consistent foundation across team
- Ready to apply to real work

### Application (Flexible Format):
**Time:** Depends on format chosen:
- Async: As needed
- Online sessions: 2-4 hours per session
- In-person: 2 full days

**Cost:** Included as AWS partnership benefit  
**What client gets:**
- DoiT support applying AI-DLC to real client work
- Format adapts to the team's needs

---

## Next Steps

### Recommended Path: Foundation → Application

**Step 1: Start Foundation (This week)**
- DoiT sends GitHub repo with materials
- the team installs tools, starts guided exercises
- 2-3 weeks self-paced learning

**Step 2: Choose Application Format (After foundation)**
Based on the team's needs:
- **Async:** Team applies to their projects, DoiT supports via Slack/email
- **Online sessions:** Schedule deep-dives with specific squads
- **In-person:** Schedule 2-day workshop in Q1

**Timeline:**
- Week 1: Team receives materials, installs tools
- Weeks 2-3: Team completes foundation exercises
- Week 4: Review session, choose application format
- Ongoing: Application support in chosen format

### Alternative: Skip Foundation (If already familiar)

If the team already knows AI-DLC workflow:
- Choose application format directly
- Bring own topics
- DoiT provides support in format that fits

### Or: Foundation Only

Start with foundation, decide on application later based on results.

---

## Questions?

Happy to discuss:
- Foundation → application approach?
- Which application format fits the team best?
- Timeline and support model?
- Which use cases fit client best?
- Technical requirements?

**DoiT's recommendation:** Start with foundation online in December. Fast to start, works for distributed team. Then application format adapts to what the team needs. **Core goal is familiarizing the team with AI-DLC - engagement format is secondary.**

Let us know what works best!

Best regards,
[Your name]

---

P.S. This approach gives the team's distributed team flexibility while focusing on what matters: learning AI-DLC workflow. Teams that learn foundation first apply it way more effectively - in Bangkok, prepared teams built in 4 hours what normally takes 2 weeks.
```

---

## Alternative: Shorter Email Version

```
Subject: AI-DLC Training: Familiarize client Team with AI-DLC Workflow

Hi team lead,

**Goal:** Familiarize the team with AI-DLC workflow

**Approach:**

**Foundation (Online, start anytime):**
- 2-3 weeks, 8-12 hours per person
- GitHub repo with scripted exercises
- 4 guided mini-projects
- Self-paced, works for distributed teams

**Application (Flexible format):**
Once familiar, bring own topics:
- Async support (Slack/email)
- Online deep-dive sessions (specific squads)
- In-person workshop (2 days, full team)

Format adapts to what works best for the team.

**Outcomes:**
✅ Foundation: the team familiar with AI-DLC workflow
✅ Application: Apply to real client projects

**7 Example Projects** (or bring own):
- 4 MVPs (webhooks, onboarding, reconciliation, fraud)
- 2 Brownfield (security patch, bug fix)
- 1 PoC (WebSocket feasibility)

**DoiT's recommendation:** Start foundation online (fast, distributed-friendly), then choose application format that fits.

Thoughts?

[Your name]
```

---

## Attachments to Include

When sending email, attach:
1. `AI-DLC-PRESENTATION.md` (PDF export)
2. `workshop-quick-reference.md` (PDF)
3. `team-preparation-two-day-workshop.md` (for team lead to forward later)

---

## Expected Questions from team lead

### "How much does this cost?"
```
Both phases included as AWS partnership benefit.

the team's investment:
- Foundation: Team time (8-12 hours per person over 2-3 weeks)
- Application: Team time (varies by format) + room logistics (if in-person)

DoiT provides:
- All materials (Foundation + Application)
- Async support (Foundation)
- On-site facilitators (Application in-person option)
- Ongoing support
```

### "Why not skip foundation and just apply?"
```
client can skip foundation if team already knows AI-DLC workflow.

But foundation first is DoiT's recommendation:
- Lower commitment (test the approach)
- Application is way more effective with foundation
- Fast to start online (distributed-friendly)

client can also do foundation only, decide application later.
```

### "Which application format should client choose?"
```
Depends on the team's needs:

Async support = teams working on different projects, need flexibility
Online sessions = specific squad needs live guidance
In-person workshop = substantial project, full team collaboration

Format is secondary to goal: familiarizing the team with AI-DLC.

Can start with one format, switch to another later.
```

### "Can in-person be 1 day instead of 2?"
```
Not recommended for in-person option:

1 day = rushed decisions OR incomplete software
2 days = quality decisions AND working software

The Bangkok format is proven. Compressing loses value.

If time is constraint:
- Choose async or online session format instead
- Or pilot in-person with smaller group (6 people)
```

### "What if client wants to build their own production feature?"
```
Perfect! That's what application phase is for.

Foundation: Everyone follows scripted mini-projects (no custom projects)
- Learn from proven examples first
- Build consistent foundation

Application: Bring own project! Needs to fit format:
- 2-4 days total effort
- Splits into 5-6 independent pieces
- Testable locally
- Real business value

Send DoiT the idea, we'll verify it fits and adapt materials.
```

### "What happens after foundation?"
```
Post-foundation:
- Review session (what worked, questions)
- client chooses application format (async/online/in-person)
- Bring own topics

Ongoing:
- DoiT support in chosen format
- Can switch formats as needs change
- Month 1: Check-in on adoption

Goal: Foundation teaches workflow, application helps the team own it.
```

### "What if only some people complete foundation?"
```
Foundation: Anyone can participate (self-paced)
Application: DoiT recommends same core group who did foundation

client can have:
- Broad group (15-20) for foundation
- Select core group (6-15) for application

Application assumes foundation knowledge.
```

---

## Notes for Sending

- Send on Tuesday-Thursday (not Friday/Monday)
- Morning send (better response rate)
- Follow up after 3 days if no response
- Be ready with quick call if team lead wants to discuss

**Key message:** This is hands-on, proven format. By Day 2 end, they'll have real working software.
