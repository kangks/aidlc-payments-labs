# AI-DLC Workshop - Delivery Guide

## Overview

**Goal:** Familiarize engineering team with AI-DLC workflow  
**Primary audience:** 10-15 engineers + product/QA (distributed team)  
**Engagement format:** Flexible based on team needs

---

## Approach: Learn First, Then Apply

**Core Intent:** Familiarize the team with AI-DLC workflow - how to structure AI-assisted development with quality gates.

**Engagement format is secondary** - DoiT adapts to what works best for the team's distributed team and schedules.

### Recommended Starting Point: Online Self-Paced Learning

**Why start online:**
- Fast to start (no scheduling coordination needed)
- Works for distributed teams
- Everyone learns at their own pace
- Builds consistent foundation

**Once the team is familiar with AI-DLC, DoiT supports application in flexible formats:**
- Async support (Slack/email) for bring-your-own-topic projects
- Online deep-dive sessions with specific squads
- In-person workshops for substantial team projects
- Whatever fits the team's working style

---

## Phase 1: Foundation (Online Self-Paced) - Recommended Start

**Goal:** Familiarize team with AI-DLC workflow through guided exercises

**Format:** Self-paced, asynchronous  
**Duration:** 2-3 weeks at own pace  
**Investment:** 8-12 hours per person  
**Works for:** Distributed teams, fragmented schedules

**What DoiT has prepared (bespoke for client payments domain):**
- GitHub repo with complete guided materials tailored to payments/fintech context:
  - AI-DLC concept guides (5 phases, approval gates, all 4 scopes)
  - Scripted hands-on exercises (step-by-step)
  - 4 mini-projects with walkthroughs using payments examples:
    - **MVP mini-project:** Build webhook receiver endpoint for payment notifications (greenfield)
    - **Security Patch mini-project:** Upgrade Express.js to patch CVEs (brownfield patching)
    - **Bug Fix mini-project:** Fix webhook retry logic infinite loop bug (brownfield debugging)
    - **PoC mini-project:** Prove WebSocket can handle 10K concurrent payment status connections (exploration)
  - Templates and checklists adapted for payments use cases
- Slack/email support (async Q&A)

**Open for discussion:** Mini-project topics and examples can be adjusted based on the team's specific interests

**What client attendees do:**
- Read AI-DLC concept guides
- Follow scripted exercises at own pace
- Complete mini-projects (2-4 hours each)
- Share learnings with team

**Outcome:**
✅ the team familiar with AI-DLC workflow  
✅ Consistent foundation across team  
✅ Ready to apply to real work

---

## Phase 2: Application (Flexible Format) - Bring Your Own Topics

**Goal:** Apply AI-DLC to real client work

**Format adapts to the team's needs - DoiT supports application in whatever way fits the team:**

### Option A: Async Support (Lowest Commitment)
**Format:** Ongoing Slack/email support  
**Investment:** As needed  
**What DoiT provides:**
- Async Q&A as team applies AI-DLC
- Review of work and feedback

**Best for:**
- Teams working on different projects
- Need flexibility and independence
- Want guidance without scheduled sessions

---

### Option B: Online Deep-Dive Sessions (Targeted)
**Format:** 2-4 hour online sessions with specific squads  
**Investment:** Per session  
**What DoiT provides:**
- Real-time coaching for specific project/challenge
- Live troubleshooting
- Squad-specific guidance

**Best for:**
- Specific squad needs help with their project
- Want live guidance without travel
- Targeted support for specific challenges

---

### Option C: In-Person Workshop (High Touch)
**Format:** 2 full days at client office  
**Investment:** 2 full days  
**What DoiT provides:**
- On-site facilitators
- Day 1: Plan ONE project together
- Day 2: Build in parallel with AI assistance
- Real-time coaching

**Best for:**
- Substantial project (5-6 Units)
- Full team collaboration and alignment
- Maximum learning impact

---

**All options above:**
- Bring own topics (real client projects)
- Apply AI-DLC workflow learned in Phase 1
- DoiT supports the team's application to real work
- Format is secondary to the goal: familiarizing team with AI-DLC

---

## DoiT Role

### In Online Workshop (Phase 1):
- Provide GitHub repo with complete guided materials:
  - AI-DLC concept guides
  - Scripted hands-on exercises
  - 4 mini-project walkthroughs
  - Templates and checklists
- Async support via Slack/email
- Review submitted work and provide feedback

### In In-Person Workshop (Phase 2):
- Kick off first 15 minutes with AI-DLC overview
- Touch on all 4 scopes: MVP, PoC, Bug Fix, Security Patch
- Frame workshop as compressed 2-week sprint
- Circulate during Day 2 to coach individuals/pairs
- Review demos and facilitate retrospective

---

## Example Use Cases for client

The workshop works best with ONE project of each squad builds together. The project should:
- Take 2-4 days effort (perfect for 2-day workshop scope)
- Split into 5-6 independent Units of Work
- Be testable locally without production access
- Deliver real business value
- Each squad to consists of at least one product, engineer, QA, security

---

### Understanding AI-DLC Scopes

Each use case maps to a specific **AI-DLC Scope** that determines the workflow:

| Scope | Type | When to Use | Workshop Focus |
|-------|------|-------------|----------------|
| 🟢 **MVP** | Greenfield | Building new features/services from scratch | Full 5-phase cycle: requirements → design → code → deploy |
| 🔵 **PoC** | Greenfield | Proving technical feasibility before full build | Experiment → measure → decide (approve or pivot) |
| 🟡 **Bug Fix** | Brownfield | Fixing defects in existing code | Understand existing code → surgical fix → regression tests |
| 🔴 **Security Patch** | Brownfield | Patching vulnerabilities in existing dependencies | Upgrade → verify → test for breaking changes |

**How to choose:**
- **New feature for client?** → Choose MVP (Options 1-4)
- **Need to validate approach first?** → Choose PoC (Option 7)
- **Customer-impacting bug?** → Choose Bug Fix (Option 6)
- **Security vulnerability to patch?** → Choose Security Patch (Option 5)

**Can we mix scopes?** Yes! Different squads can work on different scopes:
- Squad A builds new Payment Webhook System (MVP)
- Squad B patches Express.js CVE (Security Patch)
- Squad C fixes webhook retry bug (Bug Fix)

Each squad follows their scope's AI-DLC workflow, learning different aspects of the framework.

---

### Option 1: Payment Webhook System

**AI-DLC Scope:** 🟢 **MVP Profile (Greenfield)** - Building a new feature from scratch

**What we'll build:**
- Unit 1: Webhook receiver endpoint (POST /webhooks/payment)
- Unit 2: Event validation & signature verification (HMAC, timestamp checks)
- Unit 3: Retry logic with exponential backoff (failed deliveries)
- Unit 4: Status dashboard (track success/failure rates)
- Unit 5: Alert system (Slack/email for failed deliveries)
- Unit 6: Event log for debugging (searchable webhook history)

**Business value:** Reliable payment notifications to merchants. Reduces manual investigation of failed webhooks.

**Why recommended:**
- Clear industry-standard requirements (webhook patterns are well-known)
- Units are truly independent (easy to build in parallel)
- Everyone on a payments team understands webhooks
- High business impact with low risk

**Tech stack:** Node.js, Express.js, PostgreSQL, Redis (queue), REST API

**Squad composition:** 2 backend engineers, 1 frontend engineer, 1 QA, 1 product, 1 security reviewer

---

### Option 2: Merchant Onboarding API

**AI-DLC Scope:** 🟢 **MVP Profile (Greenfield)** - Building a new API service from scratch

**What we'll build:**
- Unit 1: Onboarding status endpoint (GET /merchants/:id/status - returns current stage)
- Unit 2: KYC document upload (POST /merchants/:id/kyc - S3 upload, metadata storage)
- Unit 3: Fee schedule management (PUT /merchants/:id/fees - pricing tiers)
- Unit 4: Compliance checklist tracker (risk scores, verification states)
- Unit 5: Admin dashboard (support team view of onboarding pipeline)
- Unit 6: Notification system (email/SMS for status updates)

**Business value:** Faster merchant onboarding, reduced support load, better visibility into onboarding funnel.

**Why good fit:**
- Real operational pain point for payments companies
- Clear user stories (merchant, admin, compliance roles)
- Testable workflows with mocked KYC
- Multiple integration points (good for learning)

**Tech stack:** Node.js, Express.js, PostgreSQL, S3, React (simple dashboard), REST API

**Squad composition:** 2 backend engineers, 1 frontend engineer, 1 QA, 1 product, 1 compliance reviewer

---

### Option 3: Transaction Reconciliation Tool

**AI-DLC Scope:** 🟢 **MVP Profile (Greenfield)** - Building a new internal tool from scratch

**What we'll build:**
- Unit 1: Transaction export API (GET /transactions?date_range - with filters)
- Unit 2: Mismatch detection algorithm (compare internal vs partner data)
- Unit 3: Manual review UI (flag discrepancies, add notes)
- Unit 4: Automated report generation (daily/weekly summaries, PDF export)
- Unit 5: Slack/email notification integration (alert on threshold)
- Unit 6: Audit log (track all reconciliation actions, who resolved what)

**Business value:** Reduce manual reconciliation work. How many hours does team spend reconciling now?

**Why good fit:**
- Clear success criteria (mismatches detected = success)
- Involves multiple data sources (good for integration practice)
- Real operational pain that saves time immediately
- Mix of automation + human review (realistic workflow)

**Tech stack:** Node.js, Express.js, PostgreSQL, React, Slack API, PDF generation

**Squad composition:** 2 backend engineers, 1 frontend engineer, 1 QA, 1 product, 1 finance/operations stakeholder

---

### Option 4: Fraud Detection Scoring Service

**AI-DLC Scope:** 🟢 **MVP Profile (Greenfield)** - Building a new service from scratch

**What we'll build:**
- Unit 1: Scoring API (POST /fraud/score - returns risk score 0-100)
- Unit 2: Rule engine (velocity checks, amount thresholds, location patterns)
- Unit 3: ML model integration (existing model or simple heuristics)
- Unit 4: Admin UI for rule management (enable/disable rules, adjust thresholds)
- Unit 5: Reporting dashboard (fraud patterns, false positive rates)
- Unit 6: Real-time alerting (high-risk transaction notifications)

**Business value:** Reduce fraud losses, faster detection, data-driven risk management.

**Why good fit:**
- High business impact (fraud prevention)
- Mix of rules and ML (technically interesting)
- Real-time requirements (good learning scenario)
- Clear metrics (precision, recall, detection rate)

**Tech stack:** Node.js, Express.js, PostgreSQL, Python (ML), REST API, React (dashboard)

**Squad composition:** 2 backend engineers, 1 ML engineer, 1 frontend engineer, 1 QA, 1 product, 1 fraud analyst

---

### Option 5: Security Patch - Express.js CVE Remediation

**AI-DLC Scope:** 🔴 **Security-Patch Profile (Brownfield)** - Patching security vulnerabilities in existing code

**What we'll patch:**
- Unit 1: Upgrade Express.js from 4.17.x to 4.21.x (addresses CVE-2024-29041, CVE-2024-43796)
- Unit 2: Update helmet middleware configuration (new security headers)
- Unit 3: Migrate deprecated body-parser usage (now built into Express)
- Unit 4: Update rate-limiting middleware (new API surface)
- Unit 5: Fix affected route handlers (breaking changes in req/res)
- Unit 6: Update integration tests (verify no regressions)

**Business value:** Eliminate critical security vulnerabilities. Maintain compliance with security standards. Reduce attack surface.

**Why good fit:**
- Real-world security patching scenario (every team faces this)
- Tests AI-DLC brownfield workflow (existing codebase, not greenfield)
- Clear success criteria (tests pass, vulnerabilities resolved, no regressions)
- Demonstrates Request Changes cycle when tests fail
- Lower complexity than greenfield (focus on AI-DLC workflow, not design)

**Tech stack:** Existing Node.js/Express.js application, npm, existing test suite

**Squad composition:** 2 backend engineers, 1 security engineer, 1 QA, 1 DevOps (deployment verification)

---

### Option 6: Bug Fix - Webhook Retry Logic Failure

**AI-DLC Scope:** 🟡 **Bug Fix Profile (Brownfield)** - Fixing bugs in existing code

**What we'll fix:**
- Unit 1: Fix webhook retry logic not respecting max retries (infinite loop bug)
- Unit 2: Fix exponential backoff calculation (incorrect delay values)
- Unit 3: Add missing error logging (silent failures not tracked)
- Unit 4: Fix webhook signature validation race condition (intermittent failures)
- Unit 5: Update retry queue management (memory leak on failed deliveries)
- Unit 6: Add regression tests (prevent future recurrence)

**Business value:** Stop webhook delivery failures. Reduce merchant support tickets. Fix customer-impacting bug.

**Why good fit:**
- Real bug scenario (not hypothetical)
- Tests AI-DLC bug fix workflow (understand existing code, make surgical changes)
- Clear reproduction steps (failing test cases)
- Demonstrates iterative debugging with AI assistance
- Shows how to verify fix without breaking other features

**Tech stack:** Existing Node.js application with webhook system, existing test suite

**Squad composition:** 2 backend engineers, 1 QA (reproduction and verification), 1 product (impact assessment)

---

### Option 7: PoC - Realtime Payment Status Updates via WebSocket

**AI-DLC Scope:** 🔵 **PoC Profile (Greenfield exploration)** - Proving a technical approach before full build

**What we'll prove:**
- Unit 1: WebSocket server setup (can it handle 10K concurrent connections?)
- Unit 2: Redis pub/sub integration (message broadcast performance)
- Unit 3: Client reconnection logic (graceful degradation on network issues)
- Unit 4: Load test harness (stress test with realistic traffic)
- Unit 5: Metrics dashboard (connection count, message latency, errors)
- Unit 6: Proof-of-concept demo (working prototype for stakeholder review)

**Business value:** Validate WebSocket approach before committing to full implementation. Answer "can we scale this?" before building.

**Why good fit:**
- Exploration before commitment (PoC mindset)
- Tests AI-DLC PoC workflow (experiment, measure, decide)
- Clear success criteria (hit performance targets or pivot)
- Faster than full build (2 days vs 2 weeks)
- Demonstrates decision gate: "Approve to build fully" or "Request Changes to pivot"

**Tech stack:** Node.js, WebSocket (ws library), Redis, Artillery (load testing), Grafana (metrics)

**Squad composition:** 2 backend engineers, 1 DevOps (infrastructure), 1 product (requirements), 1 architect (review scalability)

---

### Have a Different Idea?

If none of these fit, brainstorm alternatives! Check against these criteria:

**Good workshop projects:**
- ✅ 2-4 days total effort (not weeks/months)
- ✅ Splits into 5-6 independent pieces (vertical slices)
- ✅ Each piece: UI + API + Database
- ✅ Testable locally (no production dependencies)
- ✅ Clear acceptance criteria
- ✅ Real business value
- ✅ Team knows the domain

**Too big for workshop:**
- ❌ Complete payment gateway integration (multi-week)
- ❌ Authentication system rewrite (too risky, complex)
- ❌ Database migration (too many dependencies)
- ❌ Multi-system integration requiring 10+ services

**Questions to validate a custom idea:**
1. **What's the AI-DLC Scope?** Building new (MVP/PoC) or fixing existing (Bug Fix/Security Patch)?
2. Can we split this into 5-6 independent Units?
3. Can each Unit be built in 3-4 hours by one person/pair?
4. Can we test this without production access?
5. Will the team understand the requirements on Day 1?
6. Can we demo working software on Day 2 afternoon?

If YES to all 6 → Good workshop project!

**Mapping your custom idea to AI-DLC Scope:**
- Building something that doesn't exist yet? → **MVP or PoC**
- Fixing broken functionality in existing code? → **Bug Fix**
- Upgrading dependencies to patch CVEs? → **Security Patch**

---

### Project Selection Process

**Before workshop (3 weeks):**
1. team lead picks Option 1-4 OR proposes alternative
2. DoiT validates against criteria
3. team lead confirms with team
4. DoiT prepares project-specific materials

**Day 1 of workshop:**
- Project is announced (already selected)
- Teams break it into Units together
- Each person claims their Unit for Day 2

**Note:** We select ONE project for all attendees. Everyone works on same project but different Units.

