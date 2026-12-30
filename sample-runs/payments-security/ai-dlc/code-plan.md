# Code Generation Plan: Merchant Payments Ownership Check

## Summary

- Builds: an ownership check on GET /api/v1/payments/merchant_id/<id> that returns 403 Forbidden for any ID but the caller's own
- Touches: merchant_payments.py (list_payments_by_merchant_id only) and tests/test_merchant_payments.py
- Tests: 6 unit tests through the Flask test client (1 renamed and inverted, 5 new), API key and token login, written and run on the unpatched app before the fix

## Inputs

- Requirements: `aidlc/spaces/default/intents/261230-merchant-payments-authz/inception/requirements-analysis/requirements.md` (FR1 to FR3, NFR1 to NFR3).
- NFR Requirements: `aidlc/spaces/default/intents/261230-merchant-payments-authz/construction/nfr-requirements/` (NFR1.1 to NFR1.8, NFR2.1, NFR2.2, NFR3.1).
- Code knowledge base: `aidlc/spaces/default/codekb/workshop-payments-security.XXXXXX/`.
- No Units Generation or Functional Design: this security patch is scoped from the requirements and the code knowledge base. There are no user stories, so each step maps to the requirement IDs it implements.
- Testing Contract: test-after, Minimal strategy, plus the security-patch floor (a targeted regression for the flaw, and the existing suite stays green). At the person's request, the endpoint tests are written and run on the unpatched app before `merchant_payments.py` is edited (Steps 4 and 5), so the refusal tests are seen failing first.

## Steps

- [x] Step 1: Project structure. There is nothing to create: the change goes into the existing `merchant_payments.py` and `tests/test_merchant_payments.py`. No new file, and no change to `requirements.txt` or any other file. (NFR2.1, NFR2.2)
- [x] Step 2: Verify the existing test runner. Run `python -m unittest tests.test_merchant_payments -v` from the repository root on the unchanged code. It must report 9 tests, OK, with none skipped. Record that output in `code-summary.md` as the before-change baseline. If the class is skipped (`App dependencies are not installed locally`), stop and report it; do not install anything. (NFR3.1, NFR1.6)
- [x] Step 3: Test support. In `tests/test_merchant_payments.py` `setUp`, keep the mock that `self.execute_query_patch.start()` returns as `self.execute_query_mock`, so a test can read the calls it recorded. Add two helpers to `MerchantPaymentApiTests`:
  - `_add_other_merchant_payment()` puts the existing "Other Shop" payment for merchant 2 into `self.store.payments[2]`; the current leak test builds this record inline.
  - `_merchant_token()` logs in through `POST /api/v1/merchants/login` and returns the token.
  `FakeMerchantStore` is not changed. (FR3, NFR1.1)
- [x] Step 4: API endpoint tests, write them first. All tests act as merchant 1, because the fake store resolves every login to merchant 1.
  - Rename `test_payment_merchant_id_lookup_can_return_another_merchants_payments` to `test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key` and invert it. Requesting `/api/v1/payments/merchant_id/2` by API key returns 403, and `get_json()` equals `{"status": "error", "message": "Forbidden"}` exactly. Between the request and the assertions, no call recorded on `self.execute_query_mock` has a query containing `FROM merchant_payments`; reset the mock right before the request. (FR3.1, FR3.3, FR1.2, NFR1.1, NFR1.2)
  - New: `test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt`. The same request by Bearer token gets the same 403, the same exact body and no payment query. (FR3.3, FR1.4)
  - New: `test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key`. `/api/v1/payments/merchant_id/999` by API key gets the same 403, the same exact body and no payment query. (FR3.4, FR1.3, NFR1.3)
  - New: `test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt`. The same request by token gets the same result. (FR3.4, FR1.4)
  - New: `test_payment_merchant_id_lookup_returns_own_payments_with_api_key`. `/api/v1/payments/merchant_id/1` by API key, with merchant 2's payment also in the store, returns 200. The body has `status` `success`, `merchant_id` 1, `payments` holding only merchant 1's payment with the same keys as today, and `debug_info.looked_up_by_merchant` present. (FR3.2, FR1.1, NFR1.7)
  - New: `test_payment_merchant_id_lookup_returns_own_payments_with_jwt`. The same request by token gets the same result. (FR3.2, FR1.4)
- [x] Step 5: Run the new tests on the unpatched app (the person's request), before `merchant_payments.py` is edited. Run `python -m unittest tests.test_merchant_payments -v` with `merchant_payments.py` still unchanged. Expected: 14 tests, none skipped. The 4 refusal tests fail, because the route returns 200 with payment data. The 2 own-ID tests and the 8 other existing tests pass. Record the full output in `code-summary.md` as the "tests before the fix" run. If the result differs from this (a refusal test passes, an own-ID or existing test fails, or anything is skipped), stop and report it before editing `merchant_payments.py`. (FR3, NFR3.1)
- [x] Step 6: Business logic and API endpoint, implement. In `merchant_payments.py`, inside `list_payments_by_merchant_id(current_merchant, merchant_id)` (line 552), add an ownership check as the first statement, before the `try` block and before the payment query is built:
  - if `merchant_id != current_merchant['id']`, return `jsonify({'status': 'error', 'message': 'Forbidden'}), 403`;
  - otherwise the existing code runs unchanged, including its query, its 200 body and its `debug_info`.
  - Confirm from `merchant_tuple_to_dict` that `current_merchant['id']` is the integer merchant ID, so the comparison is integer to integer.
  - Change nothing else in the file: not `merchant_required`, not `get_merchant_from_request`, not `GET /api/v1/payments`, not `GET /api/v1/payments/<int:payment_id>`.
  - Add no logging.
  (FR1.1, FR1.2, FR1.3, FR1.4, FR1.5, FR1.6, FR2.1, FR2.2, NFR1.1, NFR1.2, NFR1.3, NFR1.4, NFR1.5, NFR1.6, NFR1.7, NFR1.8)
- [x] Step 7: Run the tests on the patched app. Run `python -m unittest tests.test_merchant_payments -v`. It must report 14 tests, OK, with none skipped. Record the output in `code-summary.md` as the "tests after the fix" run. (FR3, NFR1.6, NFR3.1)
- [x] Step 8: Environment and build configuration. Nothing to change: no config, dependency or Docker file. (NFR2.1)
- [x] Step 9: Documentation and traceability. Record in `code-summary.md` the files changed, the three test runs (Step 2, Step 5, Step 7), and the risks this change leaves open, as listed in `security-requirements.md`. `static/openapi.json` stays unchanged, because it is outside the two allowed files. (NFR2.1, NFR3.1)

## Not Done Here

- No test for 401 without credentials, and no change to the fake store's merchant lookup: the person accepted review findings R-01 and R-02 of Requirements Analysis as risks, and their own ownership checks cover those cases.
- No fix for any other risk (R2 to R12), no commit, no push, no app start.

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
