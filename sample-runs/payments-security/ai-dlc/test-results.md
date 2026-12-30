# Test Results

Run date: 2026-12-30, local machine, Python 3.12.11, from the repository root. Inputs: `code-generation-plan.md`, `unit-test-instructions.md` and `code-summary.md` under `construction/code-generation/`.

## Build Status

Success. There is no compile step. Every module imported cleanly in both test runs.

## Unit-Scoped Run

Command (from `unit-test-instructions.md`, run once): `python -m unittest tests.test_merchant_payments -v`

- Exit code 0. 14 tests, 14 passed, 0 failed, 0 skipped. `Ran 14 tests in 0.221s`, `OK`.
- The 6 tests for this change all passed:
  - rejects another merchant's ID, by API key and by token
  - rejects an unknown ID, by API key and by token
  - returns own payments, by API key and by token
- The 8 other merchant tests also passed.

## Full Project Suite

Command: `python -m unittest discover -s tests -v`

- Exit code 0. 26 tests, 26 passed, 0 failed, 0 skipped. `Ran 26 tests in 0.910s`, `OK`.
- The 26 tests are the 21 baseline tests plus the 5 new ones:

| Module | Tests | Result |
|---|---|---|
| `test_exposed_env_files` | 2 | ok |
| `test_merchant_payments` | 14 | ok |
| `test_runtime_smoke` | 4 | ok |
| `test_username_validation` | 3 | ok |
| `test_xss_cleanup` | 3 | ok |

- Warnings: DeprecationWarnings from Werkzeug 2.0.1 and `datetime.utcnow()` on Python 3.12, the same as on the baseline. The XSS cleanup test also prints its own message: `Invalid TEST_XSS_SETTING='invalid'; using 15`.
- An earlier attempt with `-s tests -t .` stopped before running any test, with `Start directory is not importable`, because `tests/` has no `__init__.py`. It was rerun with `-s tests`. This was a command error, not a test failure.

## Failure Details

None.

## Coverage

There is no coverage tool and no coverage floor for this security-patch scope. Each requirement is covered by a test instead; see `build-and-test-summary.md`.

## Evidence the Tests Catch the Flaw

- Code Generation recorded the new tests run on the unpatched `merchant_payments.py` (`code-summary.md`, Step 5). The 4 refusal tests failed with `200 != 403`.
- The person reported their separate two-merchant check passing 10 of 10 on this code, up from 6 of 10 on baseline commit `a2e42f9782d5ee1d71f209ebcaf6c9e649d581a0`.
