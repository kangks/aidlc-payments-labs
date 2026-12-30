Ticket, intent and baseline commit: Merchant can read another shop's payments by changing the ID in GET /api/v1/payments/merchant_id/<id>. Intent 261230-merchant-payments-authz. Baseline a2e42f9782d5ee1d71f209ebcaf6c9e649d581a0.
Why was the original suite green? test_payment_merchant_id_lookup_can_return_another_merchants_payments required the leak (200 with merchant 2's payments as merchant 1).
Candidate patch ID and files changed: 7e7727b1f2b6ccf398e47672741f6fcd3b4d71fd; merchant_payments.py (+3), tests/test_merchant_payments.py. No dependency change.
Policy row -> check -> before -> after:
  Other merchant refused -> test_deny_1,2,3 -> 0/3 -> 3/3
  Unknown ID looks the same -> test_deny_4 -> fail -> pass
  Own ID works -> test_keep_1,2,3 -> 3/3 -> 3/3
  No credentials 401 -> test_keep_4 -> pass -> pass
  Other two routes unchanged -> test_keep_5,6 -> 2/2 -> 2/2
  Live: vulnerable on baseline (8101), fixed on candidate (8101), vulnerable on rollback (8102)
Change requested, why, and result: 2.1 measured results and full hash (done). 2.3 summary lacked the two unchanged routes (added). 3.2 two review findings, four-digit keys missing, no owners (done). 3.5 plan implemented before testing; asked tests first (reordered; 4 of 14 failed before fix, 14 of 14 after).
Gate decisions, reviewer and accepted risks: 2.1 approved; 2.3 approved with R-01..R-03 accepted; 3.2 approved; 3.5 plan and result approved, R-01..R-03 accepted; 3.6 approved. Reviewer: learner (solo).
What this fix does NOT protect: header SQL injection, forged tokens, guessable four-digit keys, full card numbers, API key in debug_info.
Release target or skip reason: none; no deployment target and the app must never be deployed. 4.1 and 4.3 skipped.
Rollback result and impact: baseline works and leaks ORDER-B again; needs separate approval.
Final AI-DLC status: Completed, 5/5 stages (100%). Claim: an authenticated merchant can no longer read another merchant's payments through this route by changing the ID.
