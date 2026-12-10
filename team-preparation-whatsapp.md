# AI-DLC Workshop Preparation - WhatsApp Message

**For:** team lead to send to client engineering team  
**Purpose:** Prepare team for upcoming in-person AI-DLC workshop  
**Format:** WhatsApp-friendly (concise, scannable, action-oriented)

---

## Version 1: Short Format (WhatsApp)

```
👋 Team — Quick heads-up on our upcoming AI-DLC workshop

📅 [DATE/TIME]
📍 [LOCATION]
⏱ 3-5 hours (bring your laptop + charger)

🤔 What is AI-DLC?
A workflow framework that structures AI-assisted development with human approval gates. Think "TDD for AI" - you stay in control, AI does the mechanical work.

🎯 What we'll do:
• Morning: Learn the 5-phase workflow (Initialization → Operation)
• Hands-on: Build a small feature using AI assistance
• Practice: Make quality decisions at approval gates
• Apply: Map to real client work

💡 What to bring:
Pick ONE small task you're working on this sprint:
- New API endpoint? (greenfield)
- Fix a CVE? (brownfield) 
- Internal tool feature?
- Payment flow improvement?

✅ Good examples for client:
• "Add webhook retry logic to payment notifications"
• "Fix CVE-2024-XXXX in Express.js dependencies"
• "Build merchant onboarding status API"
• "Add idempotency keys to transaction endpoints"

❌ Too big for workshop:
• Complete payment gateway integration
• Rewrite authentication system
• Multi-week features

🔧 Prerequisites (install before workshop):
- Node.js 24+
- Git 2.28+
- Kiro CLI (I'll share install link)
- AI-DLC runtime (I'll share install link)

Questions? Drop them here 👇

Looking forward to building with AI-assisted quality! 🚀
```

---

## Version 2: Detailed Format (Email/Slack)

```
# AI-DLC Workshop Preparation

Hi team 👋

We're running an **AI-DLC (AI-Driven Life Cycle)** workshop to level up how we build features with AI assistance while maintaining quality.

## Workshop Details

**When:** [DATE], [TIME]  
**Where:** [LOCATION]  
**Duration:** 3-5 hours (plan for half-day, includes breaks)  
**Format:** Hands-on, bring your laptop  

## What is AI-DLC?

AI-DLC is a workflow framework from AWS Labs that structures AI-assisted development with **human approval gates**. Instead of copying code from ChatGPT and hoping it works, you:

1. Define clear requirements upfront
2. Review AI-generated plans BEFORE code is written
3. Verify working code with tests BEFORE approving
4. Make quality decisions at every checkpoint

**Think of it as:** TDD for AI-assisted development. You stay in control, AI does mechanical work.

## Workshop Agenda

### Morning Session (90 minutes)
- **Presentation:** 5 AI-DLC phases and when to use them
- **Demo:** Live walkthrough of greenfield vs brownfield workflows
- **Discussion:** How this applies to the team's stack

### Hands-on Lab (2-3 hours)
- **Pick a profile:** MVP (greenfield) or Security-Patch (brownfield)
- **Bring your task:** Work on real client feature
- **Guided practice:** Execute workflow with approval gates
- **Review:** Share learnings as team

### Wrap-up (30 minutes)
- **Retrospective:** What worked, what didn't
- **Next steps:** How to integrate into sprint process
- **Q&A:** Open discussion

## What to Bring

### 1. Your Laptop (Required)
- Fully charged + bring charger
- Admin access (need to install tools)
- Connected to wifi/internet

### 2. A Real Task (Strongly Recommended)

Pick **ONE small task** you're working on (or will work on) this sprint:

**✅ Perfect for workshop (1-2 days scope):**

**Greenfield (MVP Profile) - New code from scratch:**
- Build new API endpoint (e.g., GET /merchants/:id/transactions)
- Add webhook handler (e.g., payment.succeeded event)
- Create internal tool feature (e.g., merchant search dashboard)
- Implement data export (e.g., CSV export for reconciliation)

**Brownfield (Security-Patch Profile) - Fix existing code:**
- Patch security vulnerability (e.g., upgrade Express.js, add headers)
- Fix production bug (e.g., race condition in payment flow)
- Add compliance requirement (e.g., GDPR logging)
- Performance optimization (e.g., slow database query)

**✅ client-specific examples that work well:**

**Payment Flow:**
- "Add idempotency key validation to POST /payments"
- "Implement webhook retry logic with exponential backoff"
- "Add transaction timeout handling for pending payments"

**API Development:**
- "Create merchant onboarding status endpoint"
- "Add pagination to transaction history API"
- "Build payment method management endpoints"

**Security & Compliance:**
- "Add security headers to all API responses (CVE fix)"
- "Implement rate limiting on authentication endpoints"
- "Add audit logging for sensitive operations"

**Internal Tools:**
- "Build merchant support dashboard (view transactions)"
- "Create reconciliation report generator"
- "Add dispute management UI"

**❌ Too large for workshop (avoid these):**
- Complete payment gateway integration (multi-week)
- Rewrite authentication system (too risky)
- Migrate database schema (too many dependencies)
- Features requiring extensive design discussions

### 3. Prerequisites (Install Before Workshop)

**Required tools:**
```bash
# Check if you have these
node --version        # Need: v24.0.0+
git --version         # Need: 2.28+
npm --version         # Any recent version
```

**Install these (I'll share links 1 week before):**
- **Kiro CLI** - AI assistant interface (15 min install)
- **AI-DLC runtime** - Workflow framework (10 min install)

**We'll test everything together at start of workshop, but installing beforehand saves time.**

## Why This Matters for client

**Current challenges:**
- AI-generated code often lacks tests
- Unclear when to trust AI suggestions vs review carefully
- Features break in production despite passing initial review
- Security vulnerabilities slip through

**After AI-DLC:**
- Structured approval gates catch issues before merge
- Testability built in from start (80% coverage standard)
- Clear criteria for Approve vs Request Changes
- Deployment rehearsal prevents production surprises

**Real impact:**
- Faster feature delivery (AI handles boilerplate)
- Higher quality (human decisions at critical points)
- Better onboarding (consistent workflow across team)
- Regulatory compliance (audit trail of decisions)

## Example Workshop Flow

Here's what a 3-hour session looks like:

**0:00-0:30** - Setup & Intro
- Install any missing tools
- Overview of 5 phases
- Pick your profile (MVP or Security-Patch)

**0:30-2:30** - Hands-on Lab
- Phase 0: Initialize workspace (10 min)
- Phase 1: Define requirements (30 min)
- Phase 2: Plan architecture (30 min)
- Phase 3: Generate and verify code (60 min)
- Phase 4: Deployment rehearsal (20 min)

**2:30-3:00** - Review & Wrap-up
- Share what you built
- Discuss approval decisions made
- Plan integration into sprints

## FAQs

**Q: I've never used AI coding assistants before. Is this workshop for me?**  
A: Yes! We start from basics. If you can read code and run terminal commands, you're ready.

**Q: Do I need to be an expert in Node.js/payments?**  
A: No. The workflow applies to any language/domain. Examples use our stack (Node.js, payments) but principles transfer.

**Q: What if I don't have a task to bring?**  
A: We provide lab exercises (Task Timer app, Express.js security hardening). Real tasks are better for learning but not required.

**Q: Can I pair with someone?**  
A: Absolutely! Pairing is encouraged. One person drives, other reviews. Great for learning approval gate decisions.

**Q: Will this change how we work in sprints?**  
A: Only if you want it to. Workshop teaches the workflow. Team decides adoption pace after experiencing it.

**Q: How is this different from just using ChatGPT?**  
A: Structure. ChatGPT gives code. AI-DLC gives you a **process** with approval gates, test verification, and deployment rehearsal. You make quality decisions, AI does mechanical work.

## Pre-Workshop Checklist

**1 week before:**
- [ ] Install Node.js 24+ (if not already installed)
- [ ] Install Git 2.28+ (if not already installed)
- [ ] Install Kiro CLI (link will be shared)
- [ ] Install AI-DLC runtime (link will be shared)
- [ ] Sign in to Kiro CLI (`kiro-cli login`)
- [ ] Pick a task to bring (1-2 days scope)

**1 day before:**
- [ ] Verify installations: `kiro-cli --version`, `aidlc --version`
- [ ] Charge laptop fully
- [ ] Review task description (if bringing real work)

**Morning of workshop:**
- [ ] Bring laptop + charger
- [ ] Bring task notes (requirements, acceptance criteria)
- [ ] Bring questions!

## Resources

**Shared after workshop:**
- Workshop recordings
- Lab materials (GitHub repo)
- Quick reference guide
- Presentation slides

**Official AI-DLC:**
- Docs: https://awslabs.github.io/aidlc-workflows/
- GitHub: https://github.com/awslabs/aidlc-workflows

## Questions?

Drop questions in this thread or ping me directly.

Looking forward to building quality features together! 🚀

— team lead
```

---

## Version 3: Ultra-Short (Slack Announcement)

```
📢 Heads up team: AI-DLC Workshop

📅 [DATE], [TIME]
📍 [LOCATION]
⏱ 3-5 hours

Learn structured AI-assisted development with approval gates (think "TDD for AI").

**Bring:**
✅ Laptop + charger
✅ One small task from this sprint (API endpoint, bug fix, CVE patch)

**Install before:**
- Node.js 24+
- Kiro CLI (link coming)
- AI-DLC runtime (link coming)

**Perfect tasks for client:**
• Add webhook retry logic
• Fix Express.js CVE
• Build merchant status API
• Add idempotency keys

Thread with questions 👇
```

---

## Version 4: Calendar Invite Description

```
AI-DLC Workshop: Structured AI-Assisted Development

Learn to build features with AI assistance while maintaining quality through human approval gates.

WHAT WE'LL DO:
• Learn 5-phase AI-DLC workflow
• Hands-on: Build real feature with AI
• Practice approval decisions
• Apply to client work

BRING:
• Laptop (charged + charger)
• One small task from sprint (1-2 days scope)

GOOD EXAMPLES:
• Add webhook retry logic to payments
• Fix CVE in Express.js dependencies
• Build merchant onboarding API
• Add idempotency key validation

INSTALL BEFORE WORKSHOP:
• Node.js 24+
• Git 2.28+
• Kiro CLI (link: TBD)
• AI-DLC runtime (link: TBD)

FORMAT:
• Morning: Presentation + demo (90 min)
• Hands-on: Lab with real task (2-3 hours)
• Wrap-up: Review + Q&A (30 min)

Questions? Contact team lead
```

---

## Suggested Timeline for team lead

**2 weeks before workshop:**
- [ ] Send Version 2 (Detailed Format) to team
- [ ] Share Kiro CLI install link
- [ ] Share AI-DLC install link
- [ ] Create Slack/Teams channel for questions

**1 week before workshop:**
- [ ] Send reminder with prerequisites checklist
- [ ] Ask team to confirm they've installed tools
- [ ] Collect list of tasks people are bringing

**3 days before workshop:**
- [ ] Send Version 1 (Short Format) as reminder
- [ ] Send calendar invite with Version 4 description
- [ ] Share any pre-read materials

**1 day before workshop:**
- [ ] Final reminder in team chat
- [ ] Verify room setup (projector, wifi, power outlets)
- [ ] Test own installation of tools

**Morning of workshop:**
- [ ] Arrive early to test setup
- [ ] Have backup tasks ready for those who forgot to bring one
- [ ] Welcome team as they arrive

---

## client-Specific Use Case Examples

### Category 1: Payment Processing

**Greenfield (MVP Profile):**
1. "Add support for partial refunds on transactions"
2. "Implement webhook signature verification"
3. "Build payment method tokenization endpoint"
4. "Add currency conversion service"
5. "Create payment link generation API"

**Brownfield (Security-Patch Profile):**
1. "Fix race condition in concurrent payment processing"
2. "Add timeout handling for stuck pending payments"
3. "Patch SQL injection in transaction search"
4. "Fix duplicate payment prevention"

### Category 2: Merchant Management

**Greenfield:**
1. "Build merchant onboarding status tracker"
2. "Add merchant fee schedule management"
3. "Create merchant settlement reporting"
4. "Implement merchant API key rotation"

**Brownfield:**
1. "Fix slow merchant search query"
2. "Add validation to merchant KYC fields"
3. "Patch authorization bypass in merchant portal"

### Category 3: Compliance & Security

**Greenfield:**
1. "Add PCI-DSS audit logging for card operations"
2. "Implement GDPR data export endpoint"
3. "Build fraud detection scoring service"
4. "Create compliance report generator"

**Brownfield:**
1. "Fix CVE-2024-XXXX in authentication middleware"
2. "Add rate limiting to public API endpoints"
3. "Remove PII from application logs"
4. "Patch session fixation vulnerability"

### Category 4: Internal Tools

**Greenfield:**
1. "Build customer support transaction lookup"
2. "Create reconciliation dashboard"
3. "Add dispute management UI"
4. "Build payment analytics reporting"

**Brownfield:**
1. "Fix export timeout for large datasets"
2. "Add pagination to admin transaction list"
3. "Optimize slow dashboard queries"

### Category 5: Integration & APIs

**Greenfield:**
1. "Add webhook endpoint for payment.succeeded"
2. "Build OAuth integration with partner"
3. "Create GraphQL endpoint for transaction history"
4. "Add batch payment processing API"

**Brownfield:**
1. "Fix webhook retry logic for failed deliveries"
2. "Add idempotency to payment creation"
3. "Patch API versioning breaking change"

---

## Task Selection Guidance for Attendees

**✅ GOOD task characteristics:**
- 1-2 days effort (can complete in sprint)
- Clear acceptance criteria
- Testable outcome
- Low external dependencies
- You understand the domain

**❌ AVOID these:**
- Multi-week epics
- Requires extensive design discussion
- Many team dependencies
- Unclear requirements
- High risk / production critical

**🤔 Not sure? Ask yourself:**
1. Can I explain the requirement in 3 sentences?
2. Can I write 3-5 acceptance criteria?
3. Can I test this locally without production access?
4. Would I normally finish this in 1-2 days?

**If YES to all 4 → Bring it to workshop!**

---

## Post-Workshop Follow-up (Draft for team lead)

```
🎉 Thanks for the AI-DLC workshop today!

**What we covered:**
✅ 5-phase workflow (Initialization → Operation)
✅ Approval gates (Approve vs Request Changes)
✅ Hands-on building with AI assistance
✅ [X] features built by team

**Next steps:**

1️⃣ **Try it this sprint**
Pick one small task and run it through AI-DLC. Report back in retro.

2️⃣ **Share your workshop materials**
GitHub repo: [LINK]
Presentation: [LINK]
Quick reference: [LINK]

3️⃣ **Team decision: Adoption**
Let's discuss in next team meeting:
- Use for all new features?
- Use for specific types (MVPs, CVE fixes)?
- Pilot with 2-3 engineers first?

**Questions or feedback?**
Drop in #ai-dlc channel or ping me

Great work today! 🚀
```

---

## Files to Share with Team

**Before workshop:**
1. Installation guides (Kiro CLI, AI-DLC)
2. Prerequisites checklist
3. Task selection guidelines

**During workshop:**
4. Presentation slides (AI-DLC-PRESENTATION.md)
5. Workshop materials (GitHub repo)

**After workshop:**
6. Quick reference guide (workshop-quick-reference.md)
7. Completed examples (workshop-runs/)
8. Next steps & adoption plan

---

**Recommendation:** 
- Send **Version 2 (Detailed)** via email 2 weeks before
- Send **Version 1 (Short)** via WhatsApp 3 days before
- Use **Version 4** for calendar invite
- Use **Version 3** for Slack announcement

All versions ready to customize with actual date/time/location.
