# AI-DLC Two-Day Workshop Preparation - WhatsApp Message

**For:** team lead to send to client engineering team  
**Purpose:** Prepare team for upcoming two-day in-person AI-DLC workshop  
**Format:** Based on Bangkok workshop model - "One screen, one plan" → "Many keyboards, one codebase"

---

## Version 1: Short Format (WhatsApp)

```
👋 Team — Heads up on our upcoming AI-DLC workshop

📅 [DAY 1 DATE] + [DAY 2 DATE]
📍 [LOCATION]
⏱ 2 FULL DAYS (09:00-17:00 each day)

🎯 What is AI-DLC?
A workflow framework that structures AI-assisted development with human approval gates. Think "TDD for AI" - you stay in control, AI does the mechanical work.

📋 Two-Day Format:

**DAY 1:** "One screen, one plan"
• Nobody types code
• We decide together: requirements, architecture, who builds what
• One keyboard, projector, everyone reviews and decides
• End of day: Clear plan, divided into Units of Work

**DAY 2:** "Many keyboards, one codebase"
• Everyone builds in parallel
• Each person/pair works on one Unit
• AI assists your Unit, you approve at gates
• End of day: Working integrated software + deployment

💡 What to bring:

**Day 1:**
- Laptop + charger (for reference, not coding)
- Product/QA perspective (we decide requirements together)
- Coffee! ☕ (lots of discussion)

**Day 2:**
- Laptop ready to code
- Tools installed (I'll share links)
- Energy for hands-on building

✅ Perfect projects for client:
• Payment webhook system with retry logic
• Merchant onboarding API (status, KYC, fees)
• Transaction reconciliation tool
• Fraud detection scoring service

❌ Too big:
• Complete payment gateway
• Auth system rewrite

🔧 Install BEFORE Day 1:
- Node.js 24+
- Git 2.28+
- Kiro CLI (link coming)
- AI-DLC runtime (link coming)

Questions? Drop them here 👇

This is hands-on, not slides. See you there! 🚀
```

---

## Version 2: Detailed Format (Email/Slack)

```
# AI-DLC Two-Day Workshop Preparation

Hi team 👋

We're running a **two-day AI-DLC workshop** using the proven Bangkok format. By the end, we'll have working software built collaboratively with AI assistance.

## Workshop Details

**When:** [DAY 1 DATE] + [DAY 2 DATE], 09:00-17:00 both days  
**Where:** [LOCATION]  
**Format:** Day 1 = Planning together, Day 2 = Building in parallel  
**Team Size:** [NUMBER] engineers + product/QA  

## The Two-Day Model

This follows the proven **Bangkok workshop format** used successfully with AWS customers:

### DAY 1: "One screen, one plan"

**Key Concept:** Nobody types code on Day 1. We decide together.

**Why?** AI can generate code fast, but only humans can decide what's RIGHT. Day 1 ensures everyone agrees before building starts.

**Format:**
- **One projector** showing the AI-DLC workflow
- **One person** drives Kiro CLI (AI assistant)
- **Everyone** reviews and makes decisions at gates

**What We Do:**

**Morning (09:00-12:30)**
- Intro: AI-DLC phases, approval gates, team roles
- Phase 0 (Initialization): Install tools, health check
- Phase 2 (Inception): Define requirements, write user stories

**Afternoon (13:30-16:30)**
- Phase 2 (continued): Break work into Units (independent pieces)
- Phase 3 (First Bolt): Walk through ONE Unit end-to-end as team
- Retrospective: Review decisions, clarify questions

**Day 1 Deliverables:**
- ✅ Clear requirements documented
- ✅ Architecture decided
- ✅ Work split into Units (one per person/pair for Day 2)
- ✅ Each Unit has clear acceptance criteria
- ✅ One Unit completed as example

**Who's Needed:**
- Engineers (review technical decisions)
- Product (clarify requirements)
- QA (define acceptance tests)

**Your Role on Day 1:**
- Read AI-generated artifacts (requirements, designs)
- Discuss and debate: "Is this right?"
- Vote: Approve or Request Changes at each gate
- Claim your Unit for Day 2

---

### DAY 2: "Many keyboards, one codebase"

**Key Concept:** Everyone builds in parallel, AI assists each person.

**Format:**
- **Each person/pair** runs their own Kiro CLI session
- **Each builds one Unit** (the piece they claimed on Day 1)
- **AI generates code** for your Unit
- **You approve** at gates
- **We integrate** at the end

**What We Do:**

**Morning (09:00-12:30)**
- Quick retrospective from Day 1
- Everyone re-claims their Unit
- Phase 3 (Construction): Build your Unit with AI assistance
  - AI generates code plan → You approve
  - AI writes code → You verify tests pass
  - AI handles errors → You review fixes

**Afternoon (13:30-17:00)**
- Phase 3 (Integration): Merge all Units together
- Build and Test: CI runs, integration tests
- Demo: Each person shows their Unit working
- Phase 4 (Operation): Deploy to staging, rehearse rollback
- Retrospective: What worked, what to improve

**Day 2 Deliverables:**
- ✅ Working code for all Units
- ✅ All tests passing (80%+ coverage)
- ✅ Integrated application running
- ✅ Deployed to staging environment
- ✅ Audit trail of all decisions

**Your Role on Day 2:**
- Drive your own Kiro CLI session
- Make approval decisions for YOUR Unit
- Verify your code works (run tests)
- Help teammates if blocked
- Demo your Unit at end of day

---

## Why This Two-Day Format Works

**Problem with one-day workshops:**
- Too rushed to make quality decisions
- Skip planning, jump to code (AI-Managed anti-pattern)
- No time to integrate or deploy

**Why two days:**
- **Day 1 = Decision quality:** Take time to get requirements right
- **Day 2 = Delivery speed:** AI generates code fast once plan is clear
- **Result:** High quality + High velocity

**Quote from Bangkok workshop:**
> "Day 1 felt slow, but Day 2 we built in 4 hours what normally takes 2 weeks. The difference was: we knew exactly what to build."

---

## What to Bring

### Day 1: Your Expertise

**You'll need:**
- ✅ Laptop + charger (for reference, light note-taking)
- ✅ Product knowledge (requirements, user needs)
- ✅ Technical judgment (architecture, tradeoffs)
- ✅ QA perspective (edge cases, acceptance criteria)

**You WON'T need:**
- ❌ IDE open
- ❌ Code editor
- ❌ Coding mindset

**Day 1 is DISCUSSION, not coding.**

---

### Day 2: Your Development Environment

**You'll need:**
- ✅ Laptop ready to code
- ✅ All tools installed (see Prerequisites)
- ✅ Your claimed Unit from Day 1
- ✅ Energy for hands-on building

**Prerequisites (Install BEFORE Day 1):**

```bash
# Check if you have these
node --version        # Need: v24.0.0+
git --version         # Need: 2.28+
npm --version         # Any recent version

# Install these (links shared 1 week before)
# - Kiro CLI (AI assistant interface)
# - AI-DLC runtime (workflow framework)
```

**Test everything:** We'll verify installations together at start of Day 1, but installing beforehand saves time.

---

## Project Selection

For this workshop, we'll work on **ONE client project together** that everyone contributes to.

**Good project characteristics:**
- 2-4 days total effort (perfect for 2-day workshop)
- 3-6 Units of Work (one per person/pair)
- Real client use case
- Testable locally
- Clear business value

### Perfect client Projects

#### Option 1: Payment Webhook System
**Units of Work:**
1. Webhook receiver endpoint (POST /webhooks/payment)
2. Event validation & signature verification
3. Retry logic with exponential backoff
4. Status dashboard (track delivery success/failure)
5. Alert system for failed deliveries

**Business Value:** Reliable payment notifications to merchants

---

#### Option 2: Merchant Onboarding API
**Units of Work:**
1. Onboarding status endpoint (GET /merchants/:id/status)
2. KYC document upload (POST /merchants/:id/kyc)
3. Fee schedule management (PUT /merchants/:id/fees)
4. Compliance checklist tracker
5. Admin dashboard for support team

**Business Value:** Faster merchant onboarding, less support load

---

#### Option 3: Transaction Reconciliation Tool
**Units of Work:**
1. Transaction export API (GET /transactions?date_range)
2. Mismatch detection algorithm
3. Manual review UI
4. Automated report generation
5. Slack/email notification integration

**Business Value:** Reduce manual reconciliation work

---

#### Option 4: Fraud Detection Scoring
**Units of Work:**
1. Scoring API (POST /fraud/score)
2. Rule engine (velocity, amount, location checks)
3. Machine learning model integration
4. Admin UI for rule management
5. Reporting dashboard

**Business Value:** Reduce fraud losses, faster detection

---

**team lead will choose project 1 week before workshop.** No prep needed from you - just bring your expertise!

---

## Detailed Agenda

### DAY 1: Planning Together

**09:00-10:00: Intro and Kick-off**
- Welcome, team intros
- AI-DLC overview: 5 phases, approval gates
- Project introduction
- Form pairs/teams

**10:00-10:30: Phase 0 - Initialization**
- Install any missing tools
- Run health check (`/aidlc --doctor`)
- Initialize project workspace
- One person drives, everyone watches

**10:30-12:30: Phase 2 - Inception (Part 1)**
- Define practices (testing posture, coverage, standards)
- Gather requirements (user stories, acceptance criteria)
- Design walking skeleton (minimal end-to-end flow)
- **APPROVAL GATES:** Everyone votes Approve/Request Changes

**12:30-13:30: Lunch Break** 🍜

**13:30-14:30: Phase 2 - Inception (Part 2)**
- Break into Units of Work (independent vertical slices)
- Define contracts between Units (APIs, data formats)
- Create claim board (each person picks their Unit)
- **KEY DECISION:** Who builds what on Day 2

**14:30-16:30: Phase 3 - First Bolt**
- Walk through ONE Unit end-to-end as team
- Watch AI generate code plan → Team approves
- Watch AI write code → Team verifies tests pass
- **LEARN THE PATTERN** for Day 2

**16:30-17:00: Day 1 Retrospective**
- Review all decisions made
- Clarify any confusion
- Confirm Unit assignments
- Preview Day 2 workflow

---

### DAY 2: Building in Parallel

**09:00-09:30: Day 2 Kick-off**
- Quick retrospective from Day 1
- Re-confirm Unit assignments
- Logistics: Git branches, naming conventions
- Start your Kiro CLI sessions

**09:30-12:30: Phase 3 - Construction (Parallel)**
- **Everyone works independently** on their Unit
- AI generates code for your Unit
- You approve at each gate:
  - Approve code plan
  - Verify tests pass
  - Request changes if needed
- Facilitators circulate to help

**12:30-13:30: Lunch Break** 🍜

**13:30-15:00: Phase 3 - Build and Test (Integration)**
- Merge all Units to main branch
- Run full integration test suite
- Fix any conflicts or integration issues
- CI pipeline runs

**15:00-16:00: Demo and Reflections**
- Each person demos their Unit (5 min each)
- Show the integrated application working
- Walk through audit trail (all decisions documented)
- Discuss: What decisions were critical?

**16:00-17:00: Phase 4 - Operation**
- Deploy to staging environment
- Smoke test deployment
- Rehearse rollback procedure
- Document deployment evidence

---

## Roles During Workshop

### Engineers
**Day 1:** Review technical decisions, approve architecture, claim Unit  
**Day 2:** Build your Unit, make gate decisions, integrate with team

### Product Manager
**Day 1:** Clarify requirements, approve user stories, define acceptance criteria  
**Day 2:** Review demos, verify features match requirements

### QA Engineer
**Day 1:** Define test strategy, write acceptance criteria, approve test plans  
**Day 2:** Review test coverage, verify edge cases, approve test results

### Everyone
**Both Days:** Participate in approval gates (Approve vs Request Changes votes)

---

## What Makes This Different

**vs. Traditional Development:**
- Usually: 2 weeks of coding → integration hell → surprise bugs
- AI-DLC: 1 day of planning → 1 day of parallel building → integrated from start

**vs. Just Using ChatGPT:**
- ChatGPT: Copy code → Hope it works → Debug for hours
- AI-DLC: Approve plan → Verify tests → Code works first time

**vs. AI-Managed Tools:**
- AI tools: AI decides everything → Black box → "Why did it do that?"
- AI-DLC: You decide at gates → Transparent → Audit trail of reasoning

---

## Success Criteria

**By end of Day 1, we have:**
- [ ] Clear requirements everyone agrees on
- [ ] Architecture documented
- [ ] Work split into Units (one per person/pair)
- [ ] Each Unit has acceptance criteria
- [ ] Everyone knows what they're building on Day 2

**By end of Day 2, we have:**
- [ ] Working code for all Units
- [ ] All tests passing (80%+ coverage)
- [ ] Integrated application deployed to staging
- [ ] Demo-ready software
- [ ] Audit trail of all decisions
- [ ] Team confident in AI-DLC workflow

---

## FAQs

**Q: I'm not a coder, should I skip Day 2?**  
A: NO! Day 2 needs you at demo time and for approval gates. Even if you don't code, you can pair with engineer and focus on requirements/testing.

**Q: Do I need to prepare anything about the project?**  
A: No. We start from zero together on Day 1. Just bring your client domain knowledge.

**Q: What if I've never used AI coding assistants?**  
A: Perfect! We teach from basics. Day 1 you watch, Day 2 you do (with help).

**Q: Can I work solo or must I pair?**  
A: Both work. Pairing recommended for Day 2 (one drives, one reviews). Solo is fine if you're experienced.

**Q: What if my Unit isn't done by Day 2 end?**  
A: Unlikely if Unit scoped correctly on Day 1. If happens, we adjust scope or extend slightly. The process matters more than 100% completion.

**Q: Do I need to be in office both days?**  
A: YES. This is in-person, collaborative workshop. Can't do Day 1 group decisions remotely.

**Q: What if I'm blocked on Day 2?**  
A: Facilitators will circulate. Also, your Unit should be independent (decided on Day 1), so limited cross-dependencies.

**Q: Will this change our sprint process?**  
A: Only if you want it to. Workshop teaches workflow. Team decides adoption after experiencing it.

---

## Pre-Workshop Checklist

### 2 Weeks Before:
- [ ] Read this document
- [ ] Install Node.js 24+ (if not already)
- [ ] Install Git 2.28+ (if not already)

### 1 Week Before:
- [ ] Install Kiro CLI (link will be shared)
- [ ] Install AI-DLC runtime (link will be shared)
- [ ] Sign in to Kiro CLI (`kiro-cli login`)
- [ ] Run health check (`kiro-cli --version`, `aidlc --version`)

### 1 Day Before:
- [ ] Verify installations work
- [ ] Charge laptop fully
- [ ] Prepare questions

### Day 1 Morning:
- [ ] Bring laptop + charger
- [ ] Bring notebook for notes
- [ ] Bring coffee/tea! ☕
- [ ] Ready to participate in group decisions

### Day 2 Morning:
- [ ] Laptop ready to code
- [ ] Review your claimed Unit from Day 1
- [ ] Fresh mindset for hands-on building

---

## Resources

**Shared after workshop:**
- Workshop recordings
- GitHub repository with all code
- Audit trail documents
- Quick reference guide
- Presentation slides

**Official AI-DLC:**
- Docs: https://awslabs.github.io/aidlc-workflows/
- GitHub: https://github.com/awslabs/aidlc-workflows

**Workshop Materials:**
- Repository: https://github.com/kangks/aidlc-payments-labs
- Presentation: AI-DLC-PRESENTATION.md
- Quick Reference: workshop-quick-reference.md

---

## Questions?

Drop questions in this thread or ping me directly.

Looking forward to building quality software together! 🚀

— team lead
```

---

## Version 3: Ultra-Short (Slack Announcement)

```
📢 Heads up team: 2-Day AI-DLC Workshop

📅 [DAY 1 DATE] + [DAY 2 DATE]
⏱ 09:00-17:00 both days
📍 [LOCATION]

**Format:**
🗓 Day 1: "One screen, one plan" - We decide together (no coding)
👨‍💻 Day 2: "Many keyboards, one codebase" - Everyone builds in parallel

**What we'll build:**
[PROJECT NAME] - real client feature with 4-6 Units of Work

**Bring:**
✅ Day 1: Laptop, product knowledge, decision-making energy
✅ Day 2: Dev environment ready, hands-on building mindset

**Install before Day 1:**
- Node.js 24+, Git 2.28+
- Kiro CLI (link coming)
- AI-DLC runtime (link coming)

Thread with questions 👇

This is the Bangkok format - proven to work! 🇹🇭🚀
```

---

## Version 4: Calendar Invite Description

```
AI-DLC Two-Day Workshop: Structured AI-Assisted Development

TWO-DAY FORMAT:

DAY 1 (09:00-17:00): "One screen, one plan"
• Nobody codes - we decide together
• Define requirements, architecture, Units of Work
• One keyboard, projector, everyone reviews
• End result: Clear plan for Day 2

DAY 2 (09:00-17:00): "Many keyboards, one codebase"
• Everyone builds in parallel with AI assistance
• Each person works on one Unit
• Integrate at end, deploy to staging
• End result: Working software + audit trail

PROJECT: [To be announced 1 week before]
Examples: Payment webhook system, Merchant onboarding API, Reconciliation tool

BRING:
Day 1: Laptop (reference only), domain expertise, coffee ☕
Day 2: Dev environment ready, hands-on energy

INSTALL BEFORE DAY 1:
• Node.js 24+, Git 2.28+
• Kiro CLI (link: TBD)
• AI-DLC runtime (link: TBD)

BOTH DAYS REQUIRED - In-person collaboration essential

Questions? Contact team lead
```

---

## Suggested Communication Timeline for team lead

### 3 Weeks Before Workshop:
- [ ] Send Version 2 (Detailed Format) to team via email
- [ ] Announce project selection (which of 4 options)
- [ ] Share Kiro CLI and AI-DLC install links
- [ ] Create Slack/Teams channel for workshop questions

### 2 Weeks Before:
- [ ] Send reminder about tool installation
- [ ] Share project details (requirements, context)
- [ ] Ask team to confirm attendance BOTH days

### 1 Week Before:
- [ ] Send installation verification reminder
- [ ] Collect list of who's attending (for Unit assignments)
- [ ] Share final project selection and Unit breakdown

### 3 Days Before:
- [ ] Send Version 1 (WhatsApp) as reminder
- [ ] Send calendar invites with Version 4 description
- [ ] Final check: Who's installed tools?

### 1 Day Before Day 1:
- [ ] Send final logistics (room, parking, wifi)
- [ ] Reminder: Bring laptop + charger BOTH days
- [ ] Set expectations: Day 1 = discussion, Day 2 = coding

### Morning of Day 1:
- [ ] Arrive early to test projector, wifi
- [ ] Welcome team as they arrive
- [ ] Quick tool check (troubleshoot installations)

### Evening After Day 1:
- [ ] Send Day 1 summary (decisions made, Units assigned)
- [ ] Reminder for Day 2: Dev environment ready
- [ ] Address any confusion from Day 1

### Morning of Day 2:
- [ ] Welcome back, quick retrospective
- [ ] Distribute Unit assignments
- [ ] Help everyone start Kiro CLI sessions

---

## Post-Workshop Follow-up (Draft for team lead)

```
🎉 Thanks for the AI-DLC workshop! Two great days.

**What we accomplished:**

**Day 1:**
✅ Decided on [PROJECT] requirements
✅ Designed architecture
✅ Split into [X] Units of Work
✅ Completed first Bolt as example

**Day 2:**
✅ Built all [X] Units in parallel
✅ Integrated and tested together
✅ Deployed to staging
✅ [X] passing tests, [Y]% coverage

**Next steps:**

1️⃣ **Finish remaining items** (if any)
See Day 2 retrospective notes for punch list

2️⃣ **Review audit trail**
All decisions documented in `aidlc/spaces/default/intents/*/audit/`

3️⃣ **Team decision: Adoption**
Let's discuss in next sprint planning:
- Use for all new features?
- Use for specific types (MVPs, integrations)?
- Pilot with 2-3 engineers first?

**Workshop materials:**
- GitHub repo: [LINK]
- Audit trail: [LINK]
- Presentation: [LINK]
- Quick reference: [LINK]

**Questions or feedback?**
Drop in #ai-dlc channel or ping me

Excellent teamwork - proud of what we built! 🚀

— team lead
```

---

## Key Differences: 1-Day vs 2-Day Workshop

| Aspect | 1-Day Workshop | 2-Day Workshop (Bangkok Model) |
|--------|---------------|--------------------------------|
| **Day 1** | Setup + Build + Demo (rushed) | Planning only (quality decisions) |
| **Day 2** | N/A | Building in parallel (delivery speed) |
| **Coding** | Everyone codes same time | Everyone codes independently |
| **Integration** | Last-minute chaos | Planned on Day 1, smooth on Day 2 |
| **Learning** | Surface-level | Deep (see full cycle) |
| **Output** | Demo-ware | Production-ready |
| **Team Size** | Max 6 people | 10-15 people possible |

**Recommendation:** Use 2-day format for client. More sustainable, better quality, real software at end.

---

**Files Location:**
- `team-preparation-two-day-workshop.md` - This comprehensive guide
- Use alongside `AI-DLC-PRESENTATION.md` (46 slides) for Day 1 presentation

**All versions ready to customize with:**
- Actual dates
- Location
- Project selection
- Install links

**Bangkok-proven format** 🇹🇭 → Ready for client 🚀
