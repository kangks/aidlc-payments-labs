# Code Summary: Merchant Payments Ownership Check

## Files created/modified

| File | Change |
|---|---|
| `merchant_payments.py` | `list_payments_by_merchant_id` (line 552): ownership check added as the first statement, lines 553-554, before the `try` block and the payment query. Nothing else in the file changed. |
| `tests/test_merchant_payments.py` | `setUp` keeps the `execute_query` mock as `self.execute_query_mock` (line 58). The leak test is renamed and inverted, five tests are added (lines 222-321), and three helpers are added: `_assert_own_payments_response` (line 323), `_add_other_merchant_payment` (line 368), `_merchant_token` (line 383). `FakeMerchantStore` is unchanged. |

No file was created. `requirements.txt`, configuration, Docker files and `static/openapi.json` are unchanged.

## Key implementation decisions

- The check is `if merchant_id != current_merchant['id']: return jsonify({'status': 'error', 'message': 'Forbidden'}), 403`. It runs before the payment query is built, so a refused request runs no `FROM merchant_payments` query (NFR1.1).
- Both sides are integers: Flask's `<int:merchant_id>` converter gives an `int`, and `merchant_tuple_to_dict` (lines 44-52) sets `'id'` from `merchant[0]`, the `id` column of the `merchants` row (NFR1.5).
- The check reads only the `current_merchant` value that `merchant_required` passes in. It does not re-read the API key header or the token, so API key and token logins behave the same (NFR1.4).
- Another merchant's ID and an unknown ID get the same 403 and the same body (NFR1.3). The body holds only `status` and `message` (NFR1.2).
- The owner's 200 path is the existing code, unchanged, including `debug_info` (NFR1.7). No logging was added.
- `merchant_required`, `get_merchant_from_request`, `GET /api/v1/payments` and `GET /api/v1/payments/<int:payment_id>` are unchanged (FR1.5, FR2).

## Test runs

All runs use `python -m unittest tests.test_merchant_payments -v` from the repository root. The DeprecationWarnings come from Werkzeug and `datetime.utcnow()` on Python 3.12 and are the same in every run.

### Step 2: before the change (baseline)

Result: 9 tests, OK, none skipped. Matches the plan.

```
test_frozen_card_charge_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_frozen_card_charge_fails) ... ok
test_insufficient_card_balance_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_insufficient_card_balance_fails) ... ok
test_merchant_login_returns_jwt_and_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_login_returns_jwt_and_api_key) ... ok
test_merchant_registration_returns_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_registration_returns_api_key) ... ok
test_merchant_ui_pages_render (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_ui_pages_render) ... ok
test_payment_list_returns_only_current_merchants_payments (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_list_returns_only_current_merchants_payments) ... ok
test_payment_lookup_works_with_api_key_and_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_lookup_works_with_api_key_and_jwt) ... ok
test_payment_merchant_id_lookup_can_return_another_merchants_payments (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_can_return_another_merchants_payments) ... ok
test_successful_charge_debits_card_and_creates_records (tests.test_merchant_payments.MerchantPaymentApiTests.test_successful_charge_debits_card_and_creates_records) ... ok

----------------------------------------------------------------------
Ran 9 tests in 0.325s

OK
```

### Step 5: tests before the fix (new tests, `merchant_payments.py` unchanged)

Result: 14 tests, none skipped, 4 failures. The 4 failures are the refusal tests, each with `200 != 403`; the 2 own-ID tests and the 8 other existing tests pass. Matches the plan.

```
<evidence>/venv/lib/python3.12/site-packages/werkzeug/routing.py:1003: DeprecationWarning: ast.Str is deprecated and will be removed in Python 3.14; use ast.Constant instead
  parts = parts or [ast.Str("")]
<evidence>/venv/lib/python3.12/site-packages/werkzeug/routing.py:1000: DeprecationWarning: ast.Str is deprecated and will be removed in Python 3.14; use ast.Constant instead
  _convert(elem) if is_dynamic else ast.Str(s=elem)
/opt/homebrew/Cellar/python@3.12/3.12.11/Frameworks/Python.framework/Versions/3.12/lib/python3.12/ast.py:587: DeprecationWarning: Attribute s is deprecated and will be removed in Python 3.14; use value instead
  return Constant(*args, **kwargs)
<evidence>/venv/lib/python3.12/site-packages/werkzeug/routing.py:1007: DeprecationWarning: ast.Str is deprecated and will be removed in Python 3.14; use ast.Constant instead
  if isinstance(p, ast.Str) and isinstance(ret[-1], ast.Str):
<evidence>/venv/lib/python3.12/site-packages/werkzeug/routing.py:1008: DeprecationWarning: Attribute s is deprecated and will be removed in Python 3.14; use value instead
  ret[-1] = ast.Str(ret[-1].s + p.s)
<evidence>/venv/lib/python3.12/site-packages/werkzeug/routing.py:1008: DeprecationWarning: ast.Str is deprecated and will be removed in Python 3.14; use ast.Constant instead
  ret[-1] = ast.Str(ret[-1].s + p.s)
test_frozen_card_charge_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_frozen_card_charge_fails) ... ok
test_insufficient_card_balance_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_insufficient_card_balance_fails) ... ok
test_merchant_login_returns_jwt_and_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_login_returns_jwt_and_api_key) ... <lab>/merchant_payments.py:39: DeprecationWarning: datetime.datetime.utcnow() is deprecated and scheduled for removal in a future version. Use timezone-aware objects to represent datetimes in UTC: datetime.datetime.now(datetime.UTC).
  'iat': datetime.utcnow()
ok
test_merchant_registration_returns_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_registration_returns_api_key) ... ok
test_merchant_ui_pages_render (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_ui_pages_render) ... ok
test_payment_list_returns_only_current_merchants_payments (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_list_returns_only_current_merchants_payments) ... ok
test_payment_lookup_works_with_api_key_and_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_lookup_works_with_api_key_and_jwt) ... ok
test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key) ... FAIL
test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt) ... FAIL
test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key) ... FAIL
test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt) ... FAIL
test_payment_merchant_id_lookup_returns_own_payments_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_returns_own_payments_with_api_key) ... ok
test_payment_merchant_id_lookup_returns_own_payments_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_returns_own_payments_with_jwt) ... ok
test_successful_charge_debits_card_and_creates_records (tests.test_merchant_payments.MerchantPaymentApiTests.test_successful_charge_debits_card_and_creates_records) ... ok

======================================================================
FAIL: test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "<lab>/tests/test_merchant_payments.py", line 237, in test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key
    self.assertEqual(response.status_code, 403)
AssertionError: 200 != 403

======================================================================
FAIL: test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "<lab>/tests/test_merchant_payments.py", line 257, in test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt
    self.assertEqual(response.status_code, 403)
AssertionError: 200 != 403

======================================================================
FAIL: test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "<lab>/tests/test_merchant_payments.py", line 276, in test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key
    self.assertEqual(response.status_code, 403)
AssertionError: 200 != 403

======================================================================
FAIL: test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "<lab>/tests/test_merchant_payments.py", line 296, in test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt
    self.assertEqual(response.status_code, 403)
AssertionError: 200 != 403

----------------------------------------------------------------------
Ran 14 tests in 0.222s

FAILED (failures=4)
```

### Step 7: tests after the fix

Result: 14 tests, OK, none skipped. Matches the plan.

```
test_frozen_card_charge_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_frozen_card_charge_fails) ... ok
test_insufficient_card_balance_fails (tests.test_merchant_payments.MerchantPaymentApiTests.test_insufficient_card_balance_fails) ... ok
test_merchant_login_returns_jwt_and_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_login_returns_jwt_and_api_key) ... ok
test_merchant_registration_returns_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_registration_returns_api_key) ... ok
test_merchant_ui_pages_render (tests.test_merchant_payments.MerchantPaymentApiTests.test_merchant_ui_pages_render) ... ok
test_payment_list_returns_only_current_merchants_payments (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_list_returns_only_current_merchants_payments) ... ok
test_payment_lookup_works_with_api_key_and_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_lookup_works_with_api_key_and_jwt) ... ok
test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key) ... ok
test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt) ... ok
test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key) ... ok
test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt) ... ok
test_payment_merchant_id_lookup_returns_own_payments_with_api_key (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_returns_own_payments_with_api_key) ... ok
test_payment_merchant_id_lookup_returns_own_payments_with_jwt (tests.test_merchant_payments.MerchantPaymentApiTests.test_payment_merchant_id_lookup_returns_own_payments_with_jwt) ... ok
test_successful_charge_debits_card_and_creates_records (tests.test_merchant_payments.MerchantPaymentApiTests.test_successful_charge_debits_card_and_creates_records) ... ok

----------------------------------------------------------------------
Ran 14 tests in 0.219s

OK
```

## Test coverage summary

| Requirement | Test(s) |
|---|---|
| FR3.1, FR3.3, FR1.2, NFR1.1, NFR1.2 | `test_payment_merchant_id_lookup_rejects_another_merchants_id_with_api_key` |
| FR3.3, FR1.4 | `test_payment_merchant_id_lookup_rejects_another_merchants_id_with_jwt` |
| FR3.4, FR1.3, NFR1.3 | `test_payment_merchant_id_lookup_rejects_unknown_id_with_api_key` |
| FR3.4, FR1.4 | `test_payment_merchant_id_lookup_rejects_unknown_id_with_jwt` |
| FR3.2, FR1.1, NFR1.5, NFR1.7 | `test_payment_merchant_id_lookup_returns_own_payments_with_api_key` |
| FR3.2, FR1.4, NFR1.5 | `test_payment_merchant_id_lookup_returns_own_payments_with_jwt` |
| FR2, NFR2.1 | existing `test_payment_list_returns_only_current_merchants_payments` and `test_payment_lookup_works_with_api_key_and_jwt`, both still passing |

Each refusal test compares the whole JSON body with `{"status": "error", "message": "Forbidden"}` and asserts that no `execute_query` call recorded after `reset_mock()` has a query containing `FROM merchant_payments`. Each own-ID test checks the top-level keys, the 12 payment keys, that only merchant 1's payment is returned while merchant 2's is in the store, and that `debug_info.looked_up_by_merchant` is present. No line-coverage floor applies to this scope, and no coverage tool is configured.

## Tests written but not executed

None. The full project suite (21 baseline tests, 26 expected after this change) is run by Build and Test, as `unit-test-instructions.md` says.

## Deviations from the plan

- One extra private test helper, `_assert_own_payments_response` (`tests/test_merchant_payments.py:323`), holds the shared assertions of the two own-ID tests. It only groups assertions the plan lists; it adds no behavior and no test data.
- The refusal tests compare each query after collapsing whitespace, because the app's SQL strings span several lines. This matches how `FakeMerchantStore.execute_query` reads queries.

## Open risks left unfixed

From `aidlc/spaces/default/intents/261230-merchant-payments-authz/construction/nfr-requirements/security-requirements.md`. This change closes one route for a merchant who changes the ID in the path; it does not give full merchant isolation.

| Risk | Why it matters for this check | Code KB ref |
|---|---|---|
| SQL injection through the `X-Merchant-Api-Key` header | A crafted key can select another merchant, which the handler then sees as `current_merchant`, bypassing this check. | R3 |
| Tokens with a wrong signature are accepted | `auth.verify_token` falls back to an unverified decode (and accepts `none`), so a forged token can name another merchant. | R2 |
| API keys derived from a four-digit code | Keys can be guessed, and a guessed key logs in as that merchant. | R5 |
| Full card numbers in the own-ID response | The owner's 200 response carries each payment's full `card_number`. | R6 |
| API key in the own-ID response's `debug_info` | The owner's 200 response echoes the current merchant record with its API key. | R6 |

Also outside this change: `static/openapi.json` does not document the new 403, because it is outside the two allowed files. Review findings R-01 and R-02 of Requirements Analysis (no 401 test, fake store resolves every merchant lookup to merchant 1) were accepted as risks by the person.
