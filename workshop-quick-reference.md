# AI-DLC quick reference

Keep this open while you work. It is a reminder, not a replacement for the lab pages: copy the kickoff message and replies from the lab itself.

## The three labs

| | [Security Patch](workshop-security-patch-detailed.md) | [MVP](workshop-mvp-detailed.md) | [Payments Security](workshop-payments-security-detailed.md) (preview) |
|---|---|---|---|
| Starting point | Existing Express app | Empty folder | Existing Python payments API |
| Profile | `security-patch` | `mvp` | `security-patch` |
| Phase 1, Ideation | Skipped | 1.1 Intent, 1.3 Feasibility, 1.4 Scope, 1.6 Rough Mockups | Skipped |
| Phase 2, Inception | 2.1 Reverse Engineering, 2.3 Requirements | 2.2 to 2.9. 2.1 and 2.8 are skipped. | 2.1 Reverse Engineering, 2.3 Requirements |
| Phase 3, Construction | 3.2 NFR, 3.5 Code, 3.6 Build and Test | 3.1 to 3.7 | 3.2 NFR, 3.5 Code, 3.6 Build and Test |
| Phase 4, Operation | 4.1 and 4.3 skipped with a recorded reason. Release and rollback rehearsed locally. | Not in this profile | 4.1 and 4.3 skipped with a recorded reason. Rollback rehearsed locally. |
| Your own check | `header-policy.check.cjs`: 6 of 10 fail before, 10 of 10 pass after | `npm run verify`, `npm run ci:local` and the browser list | `ownership.check.py`: 4 of 10 fail before, 10 of 10 pass after |
| Finished when `/aidlc --status` shows | `Completed`, 5/5 stages | `Completed`, 18/18 stages | `Completed`, 5/5 stages |

Phase 0, Initialization, runs by itself in every lab.

## Commands

| Where | Command | Use |
|---|---|---|
| Shell | `kiro-cli --version` and `aidlc --version` | Show installed versions |
| Shell | `kiro-cli whoami` | Check that you are signed in |
| Shell | `aidlc config --harness kiro --yes` | Set up AI-DLC in a project folder |
| Shell | `aidlc doctor` | Check the setup |
| Shell | `kiro-cli chat --v3 --model claude-opus-5.5` | Start Kiro in the project folder |
| Kiro chat | `/aidlc --doctor` | Check the setup from inside Kiro |
| Kiro chat | `/aidlc --status` | Show the current stage and open gate |
| Kiro chat | `/aidlc` | Resume the work in this folder |
| Kiro chat | `/quit` | Close Kiro. Your work stays on disk. |

[All AI-DLC commands](https://awslabs.github.io/aidlc-workflows/guide/12-cli-commands/)

## At every gate

1. Open the document Kiro names. Do not judge it from the summary.
2. Check it against the requirement or policy, and check that each claim can be tested.
3. Run your own check on the current code. An earlier pass does not count for changed code.
4. If something is missing, reply `Request Changes:` and say what is wrong and how you will check it. Review the new version before you approve.
5. Write down the decision, the reason, the evidence and what is still open.

A tool permission is different from a gate. It lets Kiro run something on your machine. Read the command and allow it once.

## Which profile fits your own work?

| Your work | Profile to consider |
|---|---|
| A known, limited security problem | Security Patch |
| An ordinary bug | Bugfix |
| A first usable version of something new | MVP |
| "Is this even possible?" | PoC |
| A production feature, or stricter assurance rules | Feature or Enterprise |

[Profile guide](https://github.com/awslabs/aidlc-workflows/blob/00b1e0643dc0941570426d33b13ff68abfce81fb/docs/guide/workflow-profiles.md)

## Words you will meet

| Word | Meaning |
|---|---|
| Greenfield, brownfield | A new project, or a change to existing code |
| Gate | A point where Kiro stops for your decision |
| Baseline, candidate | The app before your change, and after it |
| NFR | Non-functional requirement, such as a security or reliability rule |
| Unit | One piece of scope |
| Bolt | One build pass over a Unit |
| Walking skeleton | The first version that works end to end |
