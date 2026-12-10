# AI-DLC Workshops Restructuring Plan

**Date:** 2026-12-07  
**Objective:** Restructure both AI-DLC workshops following EDD workshop format with clear WHY/WHAT/HOW structure for better learning outcomes

---

## Current State Analysis

### Current Workshops
1. **workshop-mvp-detailed.md** (22KB)
   - 22 stages across 4 phases
   - Command-driven format
   - Some approval gates documented
   - Prerequisites check added (Iteration 4)

2. **workshop-security-patch-detailed.md** (20KB)
   - 10 stages across 3 phases
   - Command-driven format
   - 7 approval gates
   - Prerequisites check added (Iteration 4)

### Current Strengths
✅ Comprehensive stage-by-stage coverage
✅ Real commands to execute
✅ Expected outputs documented
✅ Approval gates identified
✅ Prerequisites check upfront
✅ Common issues sections

### Current Gaps (Based on EDD Workshop Analysis)
❌ No explicit WHY for each stage
❌ No clear WHAT (outcome) statements
❌ Limited use of alert boxes for key concepts
❌ No "What Just Happened" reflection points
❌ Learning objectives not stage-specific
❌ No visual checkpoints/progress tracking
❌ Limited troubleshooting per stage
❌ No optional deep-dive sections
❌ Presentation materials missing

---

## EDD Workshop Format Analysis

### Module Structure (from EDD)
```
Module N: [Title]
├── index.md - Overview + objectives + checklist
├── 01-step-name/
│   └── index.md - WHY + WHAT + HOW + troubleshooting
├── 02-step-name/
│   └── index.md - WHY + WHAT + HOW + troubleshooting
└── 03-summary/
    └── index.md - What you learned + next steps
```

### Step Structure (per stage)
1. **Title with action verb** (e.g., "3.2 Swap the model & catch regressions")
2. **Scenario/Context** - Why this matters
3. **Steps** with:
   - WHY: Purpose of this step
   - WHAT: Expected outcome
   - HOW: Procedural commands
   - Expected result
4. **Alert boxes**:
   - `:::alert{type="info"}` - Optional reading, background
   - `:::alert{type="warning"}` - Critical gotchas
   - `:::alert{type="success"}` - What just happened, key insights
5. **Code blocks**: `:::code{language=bash showCopyAction=true}`
6. **Troubleshooting section**
7. **Transition**: "When ready: [next step]"

### Learning Patterns
- **Predict-then-verify**: Ask learner to predict outcome before running
- **Read-the-code**: "Open file X, find line Y, understand Z"
- **Compare-results**: "Open results/before.md vs results/after.md"
- **Stability checks**: Re-run to confirm results aren't flukes
- **Decision points**: Clear "if X then Y" guidance

---

## Restructuring Strategy

### Keep Single-Document Format
- Both workshops remain single markdown files (not split into modules)
- Easier for self-paced learners to navigate
- Can be printed/saved as one artifact
- Searchable within one file

### Add WHY/WHAT/HOW Structure

#### Before (Current Format)
```markdown
### Stage 1.1: Artifact Gate

Review and approve artifact scope.

**Commands:**
```bash
/aidlc mvp initialize
```

**Expected:**
7 questions about product requirements.
```

#### After (New Format)
```markdown
### Stage 1.1: Artifact Gate

**⏱ Estimated time:** 5-10 minutes  
**🎯 Gate type:** Approve vs Request Changes

#### 🤔 WHY: Purpose of This Stage

The Artifact Gate ensures you have clear, complete requirements before 
any code is written. This prevents scope creep and ensures the AI understands 
what "done" means. Without this gate, you might build the wrong thing.

#### 🎯 WHAT: What You'll Achieve

By the end of this stage, you will:
- ✅ Have 7 product-trade questions answered
- ✅ Understand the scope of your walking skeleton
- ✅ Know exactly what acceptance criteria to verify
- ✅ Make your first approval decision

#### 🛠 HOW: Step-by-Step Execution

**Step 1: Initialize the workflow**

:::code{language=bash showCopyAction=true}
/aidlc mvp initialize
:::

**Expected output:**
```
AI-DLC MVP Profile - Initialization Phase
Generating product-trade questions...

1. [Testability] Should task completion persist across browser reloads?
2. [Testability] Should the backend use an in-memory store or SQLite?
...
```

**Step 2: Review the questions**

Read each of the 7 questions carefully. These define the edges of your 
walking skeleton. Notice:
- Questions 1-3: About data persistence
- Questions 4-5: About UI complexity
- Questions 6-7: About deployment scope

**Step 3: Answer based on the scenario**

:::alert{type="info" header="Decision guidance"}
For this lab, answer to create a testable walking skeleton:
- Persistence: YES (SQLite, not in-memory)
- Reloads: YES (data survives restart)
- UI: Simple (plain HTML, no frameworks)
- Deployment: Local only (no cloud)
:::

**Step 4: Approve or Request Changes**

After answering all 7 questions, Kiro will show you the artifact scope.

**Decision point:**
- ✅ **Approve** if scope matches the Task Timer requirements
- 🔄 **Request Changes** if something seems too broad/narrow

#### ✅ What Just Happened

You completed the first approval gate! You have:
- Defined what "minimal" means for this MVP
- Set boundaries on scope (no cloud deployment)
- Created a contract the AI will verify against
- Learned how to make Approve vs Request Changes decisions

**Progress:** 1/22 stages complete (5%)

#### 🔧 Troubleshooting

:::alert{type="warning" header="Kiro doesn't generate questions"}
Likely causes:
1. AI-DLC not initialized - run `/aidlc --doctor` first
2. Wrong profile - make sure you ran `/aidlc mvp`, not `/aidlc security-patch`
3. Model access issue - check Kiro CLI is signed in with `kiro-cli whoami`
:::

#### 📚 Optional Deep Dive

**Why 7 questions?** The MVP profile uses a fixed set of product-trade questions
to scope the walking skeleton. These questions force you to think about:
- Testability (can you verify it works?)
- Boundaries (what's in vs out of scope?)
- Risk (what could fail in production?)

**What if I want different questions?** You can customize the question set by
editing the AI-DLC profile configuration. See the [AI-DLC docs on custom profiles](https://awslabs.github.io/aidlc-workflows/).

---

**When ready, continue to → [Stage 1.3: Inception Kick-off](#stage-13-inception-kick-off)**
```

### Visual Structure Improvements

1. **Progress indicators**: "Progress: 3/22 stages (14%)"
2. **Time estimates**: "⏱ 10-15 minutes"
3. **Gate types**: Clear icons for decision points
4. **Checklists**: Checkbox lists for verification
5. **Alert boxes**: Info/Warning/Success for key concepts
6. **Navigation links**: Clear "continue to →" links
7. **Collapsible sections**: "Optional reading" in details tags

### New Sections to Add

1. **Workshop Overview** (top of file)
   - Learning objectives by stage
   - Time budget breakdown
   - Prerequisites checklist
   - What you'll build/fix
   - Key concepts introduced per phase

2. **Phase Overviews** (before each phase)
   - WHY this phase matters
   - WHAT you'll achieve
   - HOW many stages (time estimate)
   - Key decision points in this phase

3. **Stage-Level WHY/WHAT/HOW** (every stage)
   - See template above

4. **What Just Happened** (after each stage)
   - Reflection on what was learned
   - Progress indicator
   - Concept recap

5. **Phase Completion Checklists** (end of each phase)
   - Verification checklist
   - Self-assessment questions
   - Common mistakes to check for

6. **Final Reflection** (end of workshop)
   - What you learned
   - How to apply to real work
   - Next steps (other profiles, production usage)

---

## Presentation Materials Plan

### Slide Deck: "AI-DLC for Payments Engineers"

**Part 1: Introduction (10 slides)**
1. Title: What is AI-DLC?
2. The Problem: AI-generated code without discipline
3. The Solution: 5-phase lifecycle with approval gates
4. Learning Outcomes
5. Workshop Structure Overview
6. Greenfield vs Brownfield Workflows
7. Prerequisites Checklist
8. Lab Environment Setup
9. How to Use Kiro CLI
10. Navigation & Support

**Part 2: Phase Deep-Dive (25 slides, 5 per phase)**

For each phase (0-4):
- Phase Overview (WHY/WHAT/HOW)
- Key Stages Breakdown
- Approval Gates in This Phase
- Common Pitfalls
- Phase Completion Checklist

**Part 3: Concepts (15 slides)**
1. Approval Gates: Approve vs Request Changes
2. QA Compliance Checkpoints
3. Walking Skeleton Pattern
4. Request Changes Feedback Cycles
5. Testing Postures (Standard = 80%)
6. Defensive Regression Testing
7. Deployment Rehearsal
8. Rollback Procedures
9. Baseline Measurements
10. Code Verification vs Code Generation
11. NFR Requirements
12. API Contract Preservation
13. Security Headers (brownfield-specific)
14. Task Timer Architecture (greenfield-specific)
15. Applying AI-DLC to Real Work

**Part 4: Workshop Execution (5 slides)**
1. MVP Lab Walkthrough
2. Security-Patch Lab Walkthrough
3. Time Management Tips
4. Troubleshooting Guide
5. What to Do After the Workshop

**Format:** Markdown slides (can convert to PDF, PowerPoint, or use Marp/reveal.js)

---

## Validation Strategy

### Validation Approach
Following user requirement: "execute the worksheets, while another subagent supervises to ensure true results reported, and loop until all contents have been validated"

### Agent Roles

1. **Executor Agent** (learner role)
   - Works through workshop step-by-step
   - Executes commands as documented
   - Reports understanding at each stage
   - Identifies confusion points
   - Attempts to complete all stages

2. **Supervisor Agent** (reviewer role)
   - Monitors executor's comprehension
   - Verifies commands were executed correctly
   - Checks if WHY/WHAT/HOW is clear
   - Identifies gaps in explanation
   - Reports blocking issues
   - Validates learning outcomes

### Validation Loop

```
ITERATION N:
1. Launch Executor Agent on workshop
2. Launch Supervisor Agent to monitor
3. Executor works through stages, Supervisor observes
4. Both agents report:
   - Executor: "I got stuck at Stage X because..."
   - Supervisor: "WHY section at Stage Y needs more clarity"
5. Collect feedback from both agents
6. Apply fixes to workshop
7. REPEAT until:
   - Executor completes 100% of stages
   - Supervisor confirms 100% clarity
   - No blocking issues remain
```

### Success Criteria (per workshop)

✅ **Executor Agent:**
- Completes all stages without getting stuck
- Demonstrates understanding of WHY at each stage
- Successfully executes all commands
- Makes correct Approve/Request Changes decisions
- Answers self-assessment questions correctly

✅ **Supervisor Agent:**
- Confirms all WHY sections are clear
- Verifies all WHAT outcomes are achieved
- Validates all HOW steps work as documented
- No ambiguous instructions found
- Troubleshooting sections cover real issues

✅ **Overall:**
- 100% stage completion rate
- Zero blocking issues
- All learning objectives met
- Ready to ship to customers

---

## Implementation Order

### Phase 1: Restructure (Tasks 14-16)
1. ✅ **Task 14**: Restructure MVP workshop
   - Add WHY/WHAT/HOW to all 22 stages
   - Add phase overviews
   - Add progress indicators
   - Add alert boxes
   - Add "What Just Happened" sections
   - Add troubleshooting per stage
   
2. ✅ **Task 15**: Restructure Security-Patch workshop
   - Add WHY/WHAT/HOW to all 10 stages
   - Add phase overviews
   - Add progress indicators
   - Add alert boxes
   - Add "What Just Happened" sections
   - Add troubleshooting per stage

3. ✅ **Task 16**: Create presentation slides
   - 55-slide deck covering all concepts
   - Instructor-led format
   - Printable handout version

### Phase 2: Validate (Tasks 17-18)
4. ✅ **Task 17**: Validate MVP workshop
   - Executor agent: Work through 22 stages
   - Supervisor agent: Monitor and report
   - Collect feedback from both

5. ✅ **Task 18**: Validate Security-Patch workshop
   - Executor agent: Work through 10 stages
   - Supervisor agent: Monitor and report
   - Collect feedback from both

### Phase 3: Loop (Task 19)
6. ✅ **Task 19**: Iteration loop
   - Apply fixes based on agent feedback
   - Re-run validation
   - Repeat until 100% confidence
   - Ship to customer

---

## Success Metrics

### Completion Criteria
- ✅ Both workshops restructured with WHY/WHAT/HOW
- ✅ Presentation slides created
- ✅ Executor agent completes 100% of MVP stages
- ✅ Executor agent completes 100% of Security-Patch stages
- ✅ Supervisor agent reports 100% clarity
- ✅ Zero blocking issues remain
- ✅ All validation reports document success
- ✅ Workshops ready to ship to client

### Evidence Required
- Restructured workshop files pushed to GitHub
- Presentation slides pushed to repository
- Executor agent execution logs (100% completion)
- Supervisor agent review reports (100% clarity)
- Updated VALIDATION-COMPLETE.md with restructuring validation
- Final commit message: "Workshops restructured and validated - ready to ship"

---

**Next Step:** Begin Task 14 - Restructure MVP workshop
