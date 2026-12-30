# Code Generation Plan: Security Headers

## Summary

- Builds: app-wide `X-Content-Type-Options: nosniff` and no `X-Powered-By` on every Express response
- Touches: `server.test.cjs` first (test-only routes and 5 new tests, run against the unpatched app), then `server.cjs` (2 lines added)
- Tests: 5 new integration tests over real HTTP (health, about, unknown path, test-added 200 route, test-only 500 route); 2 existing tests kept unchanged

## Context

Zero-Unit work: the security-patch plan has no Units Generation, so this plan is scoped from `inception/requirements-analysis/requirements.md` (FR1 to FR3, NFR1 to NFR4), the NFR documents in `construction/nfr-requirements/`, and the code knowledge base `aidlc/spaces/default/codekb/workshop-security-patch.XXXXXX/`. Baseline commit: `5441f0770970f3446ebd7328a7ae98e1adf55cc3`.

Files changed: only `server.cjs` and `server.test.cjs` (NFR3.1). No dependency change: `package.json` and `package-lock.json` are not touched (NFR2.1). The person's files `.gitignore` and `AGENTS.md` are not touched.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "security-patch",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Include a targeted regression for the bug or vulnerability.",
      "Keep the existing test suite green."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:3851cb5a2b42910d61a33091340da3cc792a51c786dbccca92f9c10caeabb1bd",
  "contract_sha256": "sha256:dcbe4f5f5af43a4d9267a3e11099c2bdb738b94453dab21f2e3d340a9377d472"
}
```

Applicable layers: only API / endpoint (the Express app). There is no data model, repository, business logic or frontend layer in this app, so those steps are omitted. Project structure, build configuration and test configuration need no change: the existing `node:test` runner and `package.json` scripts are used as they are.

## Steps

- [x] Step 1: Verify the existing test runner. Run `node --test server.test.cjs` on the unchanged tree and record the result (2 tests, both passing) as the baseline. No test configuration file is added; `node:test` needs none. (NFR4.2, test-runner readiness)
- [x] Step 2: API / endpoint, write the tests first, before any change to `server.cjs` (the person's request at Plan Approval). In `server.test.cjs`, leave the two existing tests exactly as they are (NFR4.2) and add:
  - a small helper `assertHardened(response)` that asserts `response.headers.get('x-powered-by')` is `null` and `response.headers.get('x-content-type-options')` equals exactly `nosniff` (exact equality also fails on a duplicate `nosniff, nosniff`; NFR Q2)
  - two test-only routes registered on the imported `app` in the existing `before` hook, before `app.listen` (Q1: they live only in the test file):
    - `GET /__test/ok` returning status 200 with the plain-text body `ok` (FR3.6)
    - `GET /__test/fail` that throws `new Error('test-only failure')` (FR3.4, NFR4.5)
  - test "health is hardened and preserved": status 200, `content-type` equals `application/json; charset=utf-8`, body deep-equals `{ status: 'ok' }`, `assertHardened` (FR3.1, FR2.1, FR3.5)
  - test "about is hardened and preserved": status 200, `content-type` equals `text/html; charset=utf-8`, body equals `<h1>Workshop status lab</h1>`, `assertHardened` (FR3.2, FR2.2, FR3.5)
  - test "unknown path 404 is hardened": `GET /missing` gives status 404, `assertHardened` (FR3.3, FR2.3)
  - test "test-added route is hardened": `GET /__test/ok` gives status 200, `assertHardened` (FR3.6, FR1.3)
  - test "error 500 is hardened": `GET /__test/fail` gives status 500, `assertHardened`; the body is not asserted (FR3.4, FR2.4, Q2)
- [x] Step 3: Run the new tests on the unpatched app, with `server.cjs` still as in commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3` (the person's request at Plan Approval). Run `node --test server.test.cjs` and record its output in `code-summary.md`. Expected: 7 tests; the 2 existing tests pass; all 5 new tests fail on the header assertions (every response still carries `X-Powered-By: Express`, and `/health`, `/about` and `/__test/ok` have no `nosniff`), while their status, `Content-Type` and body assertions hold. A new test that passes here is a finding to stop and report, not to ignore.
- [x] Step 4: API / endpoint, implement. In `server.cjs`, directly after `const app = express();` and before the two `app.get` routes:
  - add `app.disable('x-powered-by');` (FR1.1, NFR1.1)
  - add `app.use((_req, res, next) => { res.setHeader('X-Content-Type-Options', 'nosniff'); next(); });` whose body is only those two statements (FR1.2, FR1.3, NFR1.2, NFR1.3, NFR4.1, NFR4.4)
  - leave the routes, the `require.main === module` guard and `module.exports = app` exactly as they are (FR2.1, FR2.2, NFR1.5, NFR4.3)
- [x] Step 5: Run the tests on the patched app. Run `node --test server.test.cjs` and confirm all 7 tests pass. The `test-only failure` stack trace printed to stderr is expected (NFR4.5). Then run `npm test` once to confirm the project-wide command is green too.
- [x] Step 6: Confirm the footprint. Check that the only changed project files are `server.cjs` and `server.test.cjs`, that `package.json` and `package-lock.json` are unchanged (NFR2.1, NFR3.1), and that the two existing tests in `server.test.cjs` are unchanged from commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3`.

Ordering note: the Testing Contract's default is test-after. At the person's request, the tests are written and run against the unpatched app (Steps 2 and 3) before `server.cjs` changes (Step 4), so the failing run shows each new test catches the missing hardening.

## Requirement-to-Step Traceability

| Requirement | Step |
|-------------|------|
| FR1.1, FR1.2, FR1.3 | Step 2 (tests), Step 3 (fail before), Step 4 (implementation), Step 5 (pass after) |
| FR2.1, FR2.2, FR2.3, FR2.4 | Step 2 (tests), Step 4 (routes unchanged) |
| FR3.1 to FR3.6 | Steps 2, 3 and 5 |
| NFR1.1 to NFR1.5 | Steps 2 and 4 |
| NFR2.1, NFR3.1 | Step 6 |
| NFR4.1 to NFR4.5 | Steps 1 to 6 |

There are no user stories (the security-patch plan has no User Stories stage), so steps trace to requirements.
