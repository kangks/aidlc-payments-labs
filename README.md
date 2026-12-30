# AI-DLC payments labs

Hands-on labs that teach software and QA engineers to use AI-DLC. You work alone, at your own pace, on your own machine. Each lab gives you the commands to run, the replies to type and the checks that tell you whether it worked.

[What is AI-DLC?](#what-is-ai-dlc) · [Pick a lab](#pick-a-lab) · [Set up](#set-up) · [Do the lab](#do-the-lab) · [Get help](#get-help) · [What has been tested](#what-has-been-tested)

## What is AI-DLC?

AI-DLC (AI-Driven Development Life Cycle) is an [open-source workflow from AWS Labs](https://github.com/awslabs/aidlc-workflows). It runs inside an AI coding assistant. Instead of one prompt and a pile of code, the work moves through stages. At each important point the assistant stops, shows you a document or a result, and waits for your decision. That stop is called a **gate**.

| Phase | Question it answers |
|---|---|
| 0. Initialization | Is this a new project or existing code? |
| 1. Ideation | What are we building, and why? |
| 2. Inception | What exactly is required, and how will we split the work? |
| 3. Construction | Does the code do what we agreed, and can we prove it? |
| 4. Operation | How do we release it, and how do we go back? |

A **profile** decides which stages run. A small security fix skips Ideation. A new app goes through it. These labs use two profiles, `security-patch` and `mvp`, with [Kiro CLI](https://kiro.dev/docs/cli/) as the assistant.

Your job in every lab is to decide: approve, or request changes and say why. You also run your own checks, because the assistant's summary is not evidence.

## Pick a lab

We suggest this order. Each lab also works by itself.

| Order | Lab | You will | Time | Kiro credits | Estimated cost |
|---:|---|---|---:|---:|---:|
| 1 | [**Security Patch**](workshop-security-patch-detailed.md) | Fix the security headers of a small Express app without breaking it, then rehearse a rollback | about 3 h | 185 to 245 | about $7 to $10 |
| 2 | [**MVP**](workshop-mvp-detailed.md) | Build a small timer app from an empty folder, with tests, a database and a local CI check | about 5 h | 750 to 1,050 | about $30 to $42 |
| 3 | [**Payments Security**](workshop-payments-security-detailed.md) | Stop one merchant reading another merchant's payments in a vulnerable API | about 3 h | 248 to 275 | about $10 to $11 |

- **Only have time for one?** Do Security Patch. It is the shortest and cheapest, and it covers gates, testing and rollback.
- **Want to see the most stages?** Do MVP. You can split it over two sittings.

The times are estimates for a person, and installing tools is extra. The credits are what our test runs used, so keep some in reserve for retries.

**Estimated cost** is per engineer, per run, at $0.04 a credit, Kiro's price for extra credits ([pricing page](https://kiro.dev/pricing/), checked 30 December 2026). All three labs come to about $47 to $63. Credits included in your plan cost nothing extra: Pro is $20 a month for 1,000. Team and Enterprise plans pool 500 credits per seat, so the MVP lab uses more than one seat's share. Tax and extra retries are not included. See [sample runs](sample-runs/README.md) for what a finished lab looks like.

> **Check your Kiro plan first.** The labs were tested with the `claude-opus-5.5` model. In December 2026 the free Kiro plan had 50 credits a month and did not include that model, and the Pro plan had 1,000 credits, which the MVP lab alone can use up. See [current Kiro pricing](https://kiro.dev/pricing/), or ask whoever manages Kiro in your organization.

## Set up

You need macOS or Linux, a terminal, and basic knowledge of Git and HTTP. The test runs used macOS. Linux has not been tested, and neither has Windows with WSL.

### 1. Install the tools

| Tool | Version | Needed for |
|---|---|---|
| [Git](https://git-scm.com/downloads) | 2.28 or later | All labs |
| [Kiro CLI](https://kiro.dev/docs/cli/installation/), signed in | 3.5.0 or later. Tested on 3.14.0. | All labs |
| [AI-DLC](https://github.com/awslabs/aidlc-workflows#quick-start) | 2.11.4 or later. Tested on 2.11.4. | All labs |
| [Node.js](https://nodejs.org/en/download) with npm | 24 or later | Security Patch and MVP |
| [uv](https://docs.astral.sh/uv/getting-started/installation/), or Python 3.12 | Any recent uv | Payments Security |
| `python3` | Any version 3 | Payments Security |
| Docker with Compose | Optional | The live checks in Payments Security |

Sign in to Kiro with `kiro-cli login`, and check with `kiro-cli whoami`.

The AI-DLC installer gives you the newest release, which may be later than the one we tested. The prompts may then look different. To match our runs exactly, run `aidlc use 2.11.4`. That changes the version for your whole machine, so check with your team if you already use AI-DLC.

### 2. Get the labs

```bash
git clone --recurse-submodules https://github.com/kangks/aidlc-payments-labs.git
cd aidlc-payments-labs
```

`--recurse-submodules` also downloads the app for the Payments Security lab. If you cloned without it, run `git submodule update --init labs/vuln-bank`.

### 3. Run the check for your lab

Run it from the `aidlc-payments-labs` folder. It installs nothing and does not start a workflow.

| Lab | Command |
|---|---|
| Security Patch | `sh workshop-runs/fixtures/security-patch/preflight.sh` |
| MVP | `sh workshop-runs/fixtures/mvp-preflight.sh` |
| Payments Security | `sh workshop-runs/fixtures/vuln-bank/preflight.sh` |

The last line must start with `GO`. If you see `STOP`, fix the lines it names and run it again. A `WARN` line does not block you.

## Do the lab

1. Open the lab page and follow it from the top. It has you create a separate working folder, so this repository stays clean.
2. Keep the [quick reference](workshop-quick-reference.md) open for commands, gates and terms.
3. Read before you approve. Each gate in the lab says what to check and when to block.
4. Fill in the worksheet. It is your record of what you decided and what you proved.
5. Finish when `/aidlc --status` shows `Completed`, then do the self-check at the end.

You can stop at any time. Your work is saved in the lab folder. Start Kiro in that folder again and type `/aidlc` to continue. The labs create their folders under your system's temporary directory, which your computer may clear, so copy anything you want to keep.

Your wording will differ from the examples, because a model writes the prompts and documents. The decisions stay the same.

### Stay safe

- The Payments Security app is **vulnerable on purpose**. Run it on your own machine only, never deploy it, and never enter real data.
- Use only synthetic data in every lab. No lab needs a cloud account, so refuse any request for cloud credentials.
- Read each tool permission before you allow it. We have not tested the permission prompts that Kiro shows on a first-time setup, so you may see more of them than the lab describes.

## Get help

1. Look in the lab's troubleshooting section: [Security Patch](workshop-security-patch-detailed.md#5-when-something-goes-wrong) · [MVP](workshop-mvp-detailed.md#7-when-something-goes-wrong) · [Payments Security](workshop-payments-security-detailed.md#5-when-something-goes-wrong).
2. Compare your run with the [sample runs](sample-runs/README.md).
3. Read the [AI-DLC documentation](https://awslabs.github.io/aidlc-workflows/).
4. Open a [GitHub issue](https://github.com/kangks/aidlc-payments-labs/issues) with the lab, the stage, the exact error and your tool versions. Issues are public, so remove names, home-folder paths, account details and tokens first.

## What has been tested

Last updated 30 December 2026.

| Lab | Status |
|---|---|
| Security Patch | A full run by an AI agent followed the published page to `Status: Completed` (5 of 5 stages, 7 of 7 tests, 244 credits) and passed independent review. Text fixes were made afterwards. No command or reply changed. |
| MVP | An AI agent followed the published page to `Status: Completed` (18 of 18 stages, 30 of 30 tests, 2 h 16 min, 748.5 credits), and a second agent rechecked it. The commit block in section 6.5 failed in that run. It was fixed and tested on copies of that lab. The new 6.5 gate reply has not been typed in Kiro, and other text changed too. |
| Payments Security | Completed in Kiro by an AI agent following the published page (5 of 5 stages, 26 of 26 tests, 68 min, 248 credits), and rechecked by a second agent. Small text fixes were made afterwards. No command or reply changed. |

What this does not cover: no human learner has been timed, every run was on macOS with one model, and first-time Kiro permission prompts were not tested.

## What is in this repository

| Path | Contents |
|---|---|
| `workshop-*-detailed.md` | The three labs |
| [`workshop-quick-reference.md`](workshop-quick-reference.md) | Commands, gates and terms on one page |
| [`workshop-runs/fixtures/`](workshop-runs/fixtures/) | Starting apps and check scripts that the labs use |
| [`workshop-runs/reference/`](workshop-runs/reference/) | A finished Security Patch, for comparison |
| [`sample-runs/`](sample-runs/README.md) | Results from one complete run of each lab, with their cost |
| [`workshop-runs/captures/`](workshop-runs/captures/README.md) | Gate records and transcripts from earlier test runs |
| `labs/vuln-bank` | The vulnerable payments app, as a [Git submodule](https://github.com/kangks/vuln-bank) |
| [`docs/history/`](docs/history/README.md) | Records of earlier versions. Not needed for the labs. |

## Licence

This repository's own material is under [MIT-0](LICENSE) (MIT No Attribution). You can use, change, share and sell it, and you do not have to credit us.

MIT-0 covers only our own material. Third-party material keeps its own terms:

- **Payments app:** `labs/vuln-bank` is a fork of [Commando-X/vuln-bank](https://github.com/Commando-X/vuln-bank) under the [MIT licence](https://github.com/kangks/vuln-bank/blob/lab/LICENSE.md), which requires you to keep its copyright and licence notice. The same terms apply to the app code quoted in [`vuln-bank-live-patch.diff`](workshop-runs/captures/vuln-bank-live-patch.diff) and anywhere else in this repository.
- **AI-DLC:** a project of AWS Labs, also under [MIT-0](https://github.com/awslabs/aidlc-workflows/blob/main/LICENSE). Our captures contain text from its templates and output.
- **npm and Python packages:** the labs download these, including Express. Each package has its own licence.

This repository is not an official AWS or Kiro product.
