# Requirements Analysis Questions

Context: the baseline measurement at commit `c84b849` shows `X-Powered-By: Express` present and `X-Content-Type-Options` absent on `GET /health` and `GET /about`. The 404 page and error responses were not measured. You asked for the header changes to apply app-wide and for `/health` and `/about` to keep their contracts. These questions settle what "app-wide" covers and how tightly the tests pin the contracts.

## Q1. [Security engineer] Which responses must carry the hardened headers?

"App-wide" could mean only the two routes, or every response the app sends, including Express's built-in 404 page and its error responses. The change point found in the code (right after `express()` in `server.cjs`) covers all of them if the headers are set there.

A. Every response the app sends: `/health`, `/about`, the default 404 page and error responses (no `X-Powered-By`, `X-Content-Type-Options: nosniff` on all of them)
B. Only `/health` and `/about`; leave the 404 and error responses as Express makes them
X. Other (please specify)

[Answer]:

## Q2. [Quality engineer] Which responses should the new header regression tests check?

Today no test checks any header. The new tests assert that `X-Powered-By` is absent and `X-Content-Type-Options` is `nosniff`.

A. `/health`, `/about`, and one unknown path (for example `GET /does-not-exist`, expecting the 404 status plus both header conditions)
B. `/health` and `/about` only
X. Other (please specify)

[Answer]:

## Q3. [Quality engineer] How tightly should the tests pin the `/health` and `/about` contracts?

The baseline measured: `/health` is `200`, `application/json; charset=utf-8`, body `{"status":"ok"}`; `/about` is `200`, `text/html; charset=utf-8`, body `<h1>client status lab</h1>`. Today's tests check `/health` status and body only, and `/about` status, a `text/html` prefix and body.

A. Exact status, exact `Content-Type` including charset, and exact body for both routes, matching the measured baseline
B. As A, and also pin `Content-Length`
C. Keep today's checks as they are; add only the header assertions
X. Other (please specify)

[Answer]:
