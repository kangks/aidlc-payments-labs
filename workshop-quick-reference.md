# client AI-DLC workshop quick reference

## Card 1 — MVP · greenfield Task Timer

Start in a new folder. Use one Unit to deliver the first useful app increment. [Full MVP manual](workshop-mvp-detailed.md)

| Phase | Route and decision |
|---|---|
| 0 Initialization | All three setup stages run automatically. Check profile and greenfield detection. |
| 1 Ideation | 1.1 framing → 1.3 feasibility → 1.4 scope → 1.6 rough mockups. Confirm a single user and three workflows. |
| 2 Inception | 2.1 normally skips for greenfield. 2.2 practices → 2.3 requirements → 2.4 stories → 2.5 refined mockups → 2.6 domain → 2.7 Units → 2.8 contracts → 2.9 delivery. Review conditional decisions. |
| 3 Construction | 3.1 functional → 3.2 NFR → 3.3 NFR design → 3.4 infrastructure → 3.5 code → 3.6 build/test → 3.7 CI as applicable. Approve the code plan, authorize verification and review the integrated skeleton. |
| 4 Operation | Profile ends after Construction. Save final status, test results and the local demo command. |

**Accept when** Start → Stop → History works through browser, HTTP and SQLite, saved sessions survive restart, and rejected actions preserve state. **Request Changes** when a required behavior or its evidence is missing. One Unit is scope, one Bolt is a build pass, and a walking skeleton is the first integrated slice.

```text
/aidlc mvp Build Task Timer, local HTML/JS, Node.js 24 and SQLite, one Unit. Start, stop and view persisted history.
```

## Card 2 — Security Patch · brownfield status app

Start with the supplied Express baseline. Record its commit and `npm test` result before kicking off AI-DLC. [Full Security Patch manual](workshop-security-patch-detailed.md)

| Phase | Route and decision |
|---|---|
| 0 Initialization | All three setup stages run automatically. Confirm existing source and the selected profile. |
| 1 Ideation | Skipped. Bring a focused security ticket. |
| 2 Inception | 2.1 reverse engineering → 2.3 requirements. Inspect the existing routes, dependencies and tests. |
| 3 Construction | 3.2 NFR → 3.5 code → 3.6 build/test. Review exact header criteria, code plan, small diff and compatibility. No Unit claiming in this route. |
| 4 Operation | 4.1 pipeline → 4.3 execution, both conditional. Record target or skip reasons and rehearse the release and rollback locally. |

**Accept when** both routes return `nosniff`, omit `X-Powered-By`, and preserve their HTTP 200 status, media type and body. Record before/after evidence and the exact boundary of your local release rehearsal.

```text
/aidlc security-patch Harden the existing Express status app with nosniff and no X-Powered-By. Preserve both route contracts. Local only.
```

## Commands at a glance

| Where | Command | Use |
|---|---|---|
| Shell | `kiro-cli --version` and `aidlc --version` | Confirm installed versions. |
| Shell | `aidlc config --harness kiro --yes` | Configure a fresh project for Kiro v3. |
| Shell | `aidlc doctor` | Inspect setup, paths and hooks. |
| Shell | `kiro-cli chat --v3 --model claude-opus-5.5` | Launch in the project directory. |
| Kiro chat | `/aidlc --doctor` | Diagnose from the assistant. |
| Kiro chat | `/aidlc --status` | Inspect active intent, progress and pending gate. |
| Kiro chat | `/aidlc` | Resume active workflow in this project. |
| Shell | `find aidlc/spaces -name aidlc-state.md -print` | Locate state and nearby artifacts/audit shards. |
| Shell | `npm test` and `npm start` | Run local verification and the demo after those scripts exist. |

## Profile decision tree

- **Known, bounded security defect or CVE?** Use **Security Patch** on the affected code and verify compatible behavior.
- **First usable increment with clear users and no operational release in scope?** Use **MVP** and plan a walking skeleton.
- **Only feasibility?** Consider **PoC**. **Known ordinary defect?** Consider **Bugfix**.
- **Production feature or wider high-assurance requirements?** Consider **Feature** or **Enterprise**.

## QA steering checklist

- [ ] Check active profile, baseline or greenfield classification, artifact and gate.
- [ ] Trace measurable requirements to stories or NFRs, code and executable tests.
- [ ] Review findings and test results on the current revision. State any residual risk.
- [ ] For a gap, choose **Request Changes** and specify the missing behavior and verification. Inspect the revision before choosing **Approve**.
- [ ] Use **Guide me** for prompts, **I'll edit the file** for deliberate written answers, or **Chat** for tradeoffs. Confirm the recorded answers.
- [ ] Capture the gate choice, rationale, verification command, actual outcome and deployment applicability.

In team-owned workflows, claim a Unit before building it and use a worktree for an isolated branch checkout. Check the supported profile and delivery configuration first. [Bangkok claiming walkthrough](../v2-workflow-presentation%202/index.html#34) · [Official command reference](https://awslabs.github.io/aidlc-workflows/guide/12-cli-commands/)

[Captured workflow decisions and application checks](workshop-runs/captures/README.md)
