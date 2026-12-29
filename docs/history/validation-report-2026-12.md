# AI-DLC workshop validation report (early versions)

> **History, not guidance.** This report reviews the first versions of the MVP and Security Patch labs, from early December 2026. Both have been rewritten since. The verdicts below are unchanged and apply to those versions only. See [Revalidation, 29 December 2026](#6-revalidation-29-december-2026) for what was run afterwards. To do a lab, start from the [main README](../../README.md).

## 1. Executive summary

| Workshop | Self-service verdict | Release blocker |
|---|---|---|
| MVP · Task Timer | **FAIL** | The stock MVP testing posture requires unit and integration tests, an 80% line-coverage floor and CI before merge. The lab leaves the coverage scope and the CI decision open, so a learner lacks a tested way through the final Construction gates. |
| Security Patch · Express status app | **FAIL** | The local app, patch and rollback work. The manual leaves the final Operation route dependent on an unspecified runtime capability and supplies no tested completion path for the targetless lab if the skip fails. |

Both manuals explain what to build, cover every phase, and demonstrate a genuine Request Changes cycle. Fresh setup, initial Kiro routing and the reference implementations passed. The present evidence supports component checks and early approval cycles. The maintained end-to-end records use scripted actors, and neither live Kiro record reaches Construction. I reviewed the manuals as written and ran checks in disposable folders on macOS using AI-DLC 2.11.4, Kiro 3.8.2, Node 26.13.1, npm 12.1.0 and Git 2.50.1. Validation used a signed-in Kiro profile with Claude Opus 5.5 access. Both reference suites also passed on Node 24.23.0 from the official distribution. [Evidence index](captures/README.md)

## 2. Detailed findings

### Critical issues

**C1 · MVP · Make the test and CI contract executable.** Inception tells the learner to retain Standard testing. Construction suggests `npm test` for the checkpoint, presents coverage as conditional, and leaves CI to “if applicable.” In the fresh MVP workspace, `aidlc engine testing-posture render` returned unit and integration tests for key boundaries, an 80% line floor and selected tests in CI before merge. The reference coverage command passed at 88.24% for `server.js`. The browser JavaScript was outside that measurement, and the reference contains no CI configuration. Define the coverage target and testable files, give exact commands and expected results, and show how the solo lab resolves 3.7 without a remote merge. Teach Code Plan Approval, verification-command authorization and the skeleton completion decision as distinct prompts. Include the recovery path if the checkpoint fails. [MVP Construction](https://github.com/kangks/aidlc-payments-labs/blob/e48340b8a832f29f5c179fc667ec6c5a5981c209/workshop-mvp-detailed.md#phase-3--construction--75-minutes) · [Captured testing posture](captures/mvp-engine-artifacts/construction/task-timer/code-generation/code-generation-plan.md) · [Reference coverage](captures/mvp-reference-coverage.txt)

**C2 · Security Patch · Give the targetless lab a verified finish.** Operation gives a conditional instruction to use `/aidlc --skip deployment-pipeline,deployment-execution`, but the learner has to determine when the runtime supports it and how to proceed if it refuses. The exact chat command succeeded on 2.11.4 at the early Reverse Engineering gate. Kiro reported both Operation stages skipped, and the plan dropped from seven to five stages. The pending review stayed in place. The evidence through 4.1 and 4.3 comes from a scripted fixture that executes both stages. The reference rehearsal verifies local recovery. It still leaves the participant's final Kiro state unresolved. Publish the exact supported sequence at the post-test gate, including the expected plan change and `/aidlc --status` output. Provide a tested local-only recovery for unsupported or refused skips, including the exact terminal outcome the learner is allowed to record. [Security Patch Operation](https://github.com/kangks/aidlc-payments-labs/blob/e48340b8a832f29f5c179fc667ec6c5a5981c209/workshop-security-patch-detailed.md#phase-4--operation--20-minutes) · [Engine milestones](captures/security-patch-engine-milestones.txt) · [Command reference](https://awslabs.github.io/aidlc-workflows/guide/12-cli-commands/)

### Major issues

| Area | Finding and impact | Required improvement |
|---|---|---|
| Both · installation and access | MVP links installation guides. Security Patch puts its alternate-harness link in troubleshooting and starts with Git and npm work. Neither defines a stop/go preflight for missing binaries, PATH, organization-approved sign-in, model entitlement or CLI/runtime mismatch. Existing signed-in access was verified. Fresh login, corporate access and entitlement setup remain untested. | Put preflight first in both manuals. Include `node --version`, `npm --version`, `git --version`, `curl --version` where used, `kiro-cli --version`, `aidlc --version`, `kiro-cli whoami` and `kiro-cli chat --v3 --list-models --format plain`. Document approved Builder ID or Identity Center paths, browser/device flow if required, supported versions, and who can enable access. Verify version pinning separately from harness configuration. |
| Both · recovery | MVP covers intent dates and gate stalls. Security Patch covers headless tool permissions, registry errors and the local-only target. Neither gives a clear recovery sequence for API errors, quota/rate limits, unavailable models, a denied workspace trust prompt or an interrupted write followed by retry. Neither identifies a confirmed workshop support channel. | Add short symptom → check → retry/resume → escalate rows. For an unavailable model or sign-in failure, verify the account and model availability. For a transient or rate-limit error, wait for the advised interval and retry once from the same intent. Inspect `/aidlc --status`, the pending gate and diff before retrying a write. Tell learners when to stop retrying, what redacted diagnostics to collect and which named internal route to use. |
| Both · terminal sequence | The setup blocks assume every line succeeds. An interactive paste continues after commands such as `cp`, `npm ci` or `npm test` fail. The verification blocks can launch a server after a failing suite. MVP leaves the agent responsible for putting `package.json` and both npm scripts at the current working directory. | Split setup into checkpoints with expected success markers. Use `npm test && npm start` where the pass is a prerequisite. For MVP, explicitly check the current directory and `npm run` before the checkpoint, and return to the code plan if a script is absent. |
| Security Patch · reproducible patch evidence | The running scenario has an “app-wide” requirement, but the test scope and approval text cover only two success routes. The live Requirements Analysis explicitly asks whether 404 and error responses are included. The original `/health` test also leaves media type unchecked. A fresh Kiro scan inferred that `nosniff` was absent even on a 404. An ordinary loopback GET showed Express already sent `nosniff` on the baseline 404, alongside `X-Powered-By: Express`. The candidate retained `nosniff` and omitted the framework header. Also, the highlighted baseline measurement and failing-before run appear as historical evidence without dedicated learner commands at the point they are needed. | Settle header scope and exclusions in the brief. Capture the baseline with both `curl` checks during Inception. Give a reproducible way to run the same defensive assertions before and after the change. Add a 404 assertion if it is in scope. |
| Security Patch · candidate and rollback | `git diff -- …` produced empty output for staged and committed patches during validation. It gives an incomplete audit trail when Kiro stages or commits work. Rollback rediscovering the root commit works with this single-root fixture, but a participant applying the pattern to another repository could select the wrong revision. Port 3101 serves twice as an alternative candidate port and as the rollback default. | Save the pre-patch hash in the worksheet and use `git diff "$baseline" -- …`. Record candidate revision separately, stop the candidate, use distinct free ports and give explicit rollback `curl` commands. Keep the rollback commands and cleanup in the same terminal or restate the worktree path. |
| Both · role handoffs | Phase tables are effective on evidence. MVP's Inception and Construction have stage-by-stage QA columns, but the SE step is usually framed as an example or agent output. Security Patch separates release and QA ownership well, though it leaves who records the live skips and how to relate organization steering to the current gate implicit. | Label the SE action and QA acceptance check at each key gate. State who enters the approval when paired. Include a sample approved requirement-to-test record and a blocked gate with the exact steering, required evidence and recheck. Expand NFR and CD on first use. |

### Minor issues

- Both headline time estimates add up. The overview tables total **210 minutes** for MVP and **145 minutes** for Security Patch. Each table omits the same **20 minutes** for Overview, Roles and Troubleshooting, so a learner summing only the table gets a lower number. Show those rows and mark the five-minute troubleshooting allowance as a reserve.
- All five phases appear in both manuals. The explanations for MVP persistence, one Unit and a walking skeleton are useful. Add a short reason for separate planning and verification approvals and for the Security Patch release skip. The worksheet templates are actionable. Both filled examples cover early gates, so learners have no filled checkpoint or release worksheet to copy.
- The captures index leaves `security-patch-engine-old-bun.txt` unlinked. It directly links 10 of 328 nested files. Most of the remaining files are raw engine records or generated phase artifacts. Link the useful stage outputs and group raw files behind directory links. Keep the old Bun failure clearly marked as an optional maintainer reproduction issue. [Evidence index](captures/README.md)
- The quick reference is consistent on profile routes, stage order and Kiro command spelling. Its brief kickoffs omit manual guardrails for the MVP local scope and the exact Security Patch header and verification boundary. Point to the full kickoff prompts. Add QA ticks for separate code plan and checkpoint approvals, a baseline-to-current diff, and the final Operation decision. The profile tree made the expected selections for a local first increment, a known security issue, a feasibility experiment and a production feature. [Quick reference](https://github.com/kangks/aidlc-payments-labs/blob/e48340b8a832f29f5c179fc667ec6c5a5981c209/workshop-quick-reference.md)

### Suggestions

- Add two filled worksheets beyond Inception. Use one MVP restart checkpoint and one Security Patch release and rollback decision. Include a small artifact map and a local log directory so learners can locate evidence at resume.
- Put a handoff exercise at the end of each lab. Ask the learner to map a scoped client issue to a profile, name the QA gate and evidence owner, and show the links they would put in an issue or pull request. The current next-steps sections already provide the right starting point.

## 3. Command testing results

| Command or check | Result | Notes |
|---|---|---|
| All eight fenced Bash blocks | **PASS syntax** | Parsed under Bash. Reviewed inline shell commands, Kiro slash commands, current-directory assumptions and variable lifetimes separately. |
| Both fresh setup blocks through `aidlc doctor` | **PASS** | Empty MVP commit and four-file Express fixture copy succeeded. Security `npm ci` and baseline suite passed. `aidlc doctor` returned zero problems and five warnings per lab. Expected warnings included hooks before first message and uncommitted AI-DLC records. Clarify that the solo exercise uses no push when doctor suggests one. |
| Both documented `/aidlc <profile> …` prompts | **PASS startup** | Replayed with Kiro v3, Claude Opus 5.5 and trusted disposable workspaces using headless output. Engine state confirmed greenfield `mvp` at 1.1 and brownfield `security-patch` at 2.1. This verified the entry prompts and model access. Interactive trust, fresh SSO and later implementation gates were outside this replay. |
| Kiro `/aidlc --doctor` and `/aidlc --status` | **PASS** | After the first live MVP turn, in-chat doctor returned zero problems and three advisory warnings. In-chat status displayed the active intent, current stage, next stage and phase progress. |
| MVP `find`, `npm test`, `npm start` and coverage | **PASS reference checks** | The state lookup found the fresh intent. The reference suite passed two tests on Node 24 and 26, served on `127.0.0.1:3000`, and returned the same SQLite history after restart. Browser Start → reload active → Stop → reload history passed. Coverage was 88.24% for server lines. |
| Security `npm ci`, `npm test`, `npm start` and `curl -fsS -i` | **PASS reference checks** | Baseline passed two tests and the candidate passed four. The candidate also passed on Node 24. Both candidate routes returned 200, their original media types and bodies, `nosniff` and no framework header on 3100. The baseline ran on 3101 and preserved both contracts with its original headers. Replaying the candidate assertions on baseline produced two expected failures. An additional loopback GET confirmed the default 404 behavior on both versions. |
| Security detached `git worktree` add and remove | **PASS** | Verified against the actual root commit in the fresh fixture. The cleanup worked after restoring the test file changed for the baseline replay. Keep the candidate and rollback terminals clear in the instructions. |
| Security `git diff -- …` | **FAIL as evidence for staged or committed work** | Reproduced an empty diff in each case. A diff against the recorded baseline showed the five-line change in both cases. |
| `/aidlc --skip deployment-pipeline,deployment-execution` | **PASS command, post-test finish unverified** | Fresh 2.11.4 Kiro run marked both future stages skipped and retained the pending Reverse Engineering gate. Verify the exact supported terminal path at Build and Test before release. |
| Version recovery | **Documentation gap** | `aidlc config --pin 2.11.4 --dry-run` worked from a configured scratch project. Combining pin with `--harness` or `--download` was rejected by 2.11.4, so a generic command assembled from the help flags is unreliable. |
| Local and external references | **PASS in checkout** | 50 unique local targets exist. Nine external destinations returned HTTP 200. Verified the pinned AI-DLC pages and heading anchors against the checkout. The linked PNG decodes as 1728 × 955. |

The documented lab commands need no `sudo` on this host. They do need a writable temp directory, loopback port access, npm registry access for Express, a working local Kiro/AI-DLC installation, and account/model access. Make workspace trust, individual tool approval and workflow approval separate instructions. Keep files synthetic, use only loopback for rehearsals, and reject real deployment or cloud-credential prompts in the lab. Keep the review evidence local and redact login/device details in support requests.

## 4. Usability assessment

| Workshop | Can a software engineer complete alone? | Can a QA engineer use it to steer? | Time assessment |
|---|---|---|---|
| MVP | **No for release.** A learner can get through setup and framing and can run the reference app. Reliable completion depends on resolving the Standard-policy coverage, skeleton verification and CI finish. | **Yes, with a gate checklist.** Restart, ordering, invalid transitions and traceability have clear acceptance checks. QA needs the precise coverage scope, evidence paths and final completion criteria to sign off. | **3½–5 hours** with accounts and tools ready, versus **3 h 50 min** stated. The upper end reflects review and rework across the 19-stage greenfield route. |
| Security Patch | **No for release.** A learner can run the app, test the change and rehearse rollback. The documented skip works on 2.11.4. The terminal result and recovery from a refused or unsupported skip still need a release-ready walkthrough. | **Yes.** Header policy, compatibility evidence, rationale for Request Changes and rollback impact are concrete. Settle the 404/error boundary and release disposition before sign-off. | **2¼–3½ hours** with accounts and tools ready, versus **2 h 45 min** stated. The range allows a baseline revision and recovery at Operation. |

These are planning estimates from the walkthrough, observed setup and the number of decisions. They need confirmation by timed first-time participants. Account provisioning, managed-laptop installs and upstream outages are separate preflight work.

## 5. Recommendations

**Must fix before release**

1. Publish and verify the precise MVP coverage, checkpoint and CI route and the targetless Security Patch Operation finish. Capture the key decisions and final Kiro status on the versions client will use.
2. Put a tested installation, identity, model and version preflight before either lab. Add recovery for denied tools, API/rate-limit pauses, session interruption and unsupported controls. Name the workshop support owner and channel.
3. Separate test pass/fail from starting a server. Repair the Security Patch diff and give learner commands for baseline evidence, the failing regression and both rollback smoke requests. Make the app-wide response policy explicit.
4. Ask a first-time SE and QA reviewer to complete each workshop from the distribution bundle. Record total time, commands and prompts that required intervention, the test evidence and final workflow state.

**Nice to have**

- Print the phase totals including setup and role review. Publish a glossary and complete phase map. Make capture directories browsable, and trim the quick cards to the same tested kickoff and gate wording as the main manuals.

**Additional materials needed**

- A supported-environment checklist, a shared login and model-access guide, a recovery card with the support route, and complete attendee-facing transcripts or screenshots for the two late-stage finishes. Include a filled MVP checkpoint and Security Patch rollback worksheet in the release bundle.

## 6. Revalidation, 29 December 2026

This section was added later. It does not change the verdicts above. It records what was run on the rewritten labs.

| Lab | Result | Changed after that run |
|---|---|---|
| MVP | An AI agent followed the page as a learner and reached `Completed`: 18 of 18 stages, 41 of 41 tests, 2 h 23 min, 840 credits. A second agent rechecked the result. | Four text fixes, not rerun |
| Security Patch | An AI agent followed the page as a learner and reached `Completed` with about 185 credits. A second agent rechecked the result. | Two wording fixes. No command or reply changed. |

How the two critical issues were handled:

- **C1, MVP test and CI contract:** the lab now defines `npm run verify`, an 80% line floor over `src/`, and `npm run ci:local` for a project with no remote. [MVP lab, section 6.1](../../workshop-mvp-detailed.md#61-the-test-and-ci-contract)
- **C2, Security Patch finish without a deployment target:** the lab now gives the skip command, the expected status before and after it, and what to do if the skip does not go as planned. A refused skip on an unsupported version is still untested. [Security Patch lab, Phase 4](../../workshop-security-patch-detailed.md#phase-4--operation--20-minutes)

Still open from section 5: no first-time human engineer or QA reviewer has completed or timed either lab. First-time Kiro permission prompts are also untested.

The Payments Security lab did not exist when this report was written and is not covered here.
