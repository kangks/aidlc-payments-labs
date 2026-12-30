# Code Summary: Security Headers

## Files Created or Modified

| File | Change |
|------|--------|
| `server.cjs` | Modified: two lines added after `const app = express();`: `app.disable('x-powered-by');` and a middleware whose body is only `res.setHeader('X-Content-Type-Options', 'nosniff')` and `next()`. Routes, the `require.main === module` guard and `module.exports = app` unchanged. |
| `server.test.cjs` | Modified: test-only routes `GET /__test/ok` and `GET /__test/fail` registered in the `before` hook before `app.listen`; helper `assertHardened`; 5 new tests. The 2 existing tests are byte-identical to commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3`. |

Not changed: `package.json`, `package-lock.json` (no dependency change), `.gitignore`, `AGENTS.md`. AI-DLC's source-change check lists only `server.cjs` and `server.test.cjs` as modified.

## Key Implementation Decisions

- Express's own API only (`app.disable`, `app.use`, `res.setHeader`), as in `construction/nfr-requirements/tech-stack-decisions.md`.
- The middleware is registered before the routes, so it covers both routes, routes added later (proved by `/__test/ok`) and Express's default 404 and 500 responses.
- Test-only routes live only in `server.test.cjs` (Requirements Q1).
- New tests are separate from the two existing tests, which stay as they were.

## Test Coverage Summary

| Run | Result |
|-----|--------|
| Baseline, unchanged tree: `node --test server.test.cjs` | 2 tests, 2 pass, 0 fail, exit 0 |
| Unpatched `server.cjs`, new tests added: `node --test server.test.cjs` | 7 tests, 2 pass, 5 fail, exit 1 (details below) |
| Patched: `node --test server.test.cjs` | 7 tests, 7 pass, 0 fail, exit 0 |
| Patched: `npm test` | 7 tests, 7 pass, 0 fail, exit 0 |

The `Error: test-only failure` stack trace on stderr during these runs is expected (NFR4.5).

No line-coverage floor applies (security-patch scope, Minimal test strategy).

## Tests Written but Not Executed

None. Every test written was run. There is no CI configuration and the plan has no CI Pipeline stage.

## Deviations from the Plan

- The 404, `/__test/ok` and 500 tests read the response body (`await response.arrayBuffer()`) before the header checks. The plan did not name this. It frees the keep-alive socket so `server.close` in the `after` hook finishes. Nothing is asserted on those bodies, as the plan requires.
- On the unpatched run, `assertHardened` stopped at its first assertion (`x-powered-by`) in every new test, so that run did not show the `nosniff` check failing on its own. Express's default handler already sets `nosniff` on the 404 and 500, so those two tests catch a regression only through `X-Powered-By`; `/health`, `/about` and `/__test/ok` cover a missing `nosniff`.

## Test run on the unpatched app

Command: `node --test server.test.cjs`, with `server.cjs` unchanged from commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3` and the 5 new tests added to `server.test.cjs`. Exit code 1.

```
✔ health preserves status and JSON
✔ about preserves status and HTML
✖ health is hardened and preserved
✖ about is hardened and preserved
✖ unknown path 404 is hardened
✖ test-added route is hardened
✖ error 500 is hardened
Error: test-only failure
    at <lab>/server.test.cjs:12:11
    ... (stack trace trimmed; expected stderr from the test-only 500 route, NFR4.5)
ℹ tests 7
ℹ pass 2
ℹ fail 5
ℹ cancelled 0
ℹ skipped 0
```

Failing assertion messages (each new test, same first header assertion in `assertHardened`, `server.test.cjs:36`):

| Test | Message |
|------|---------|
| health is hardened and preserved | `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'Express' !== null` |
| about is hardened and preserved | `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'Express' !== null` |
| unknown path 404 is hardened | `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'Express' !== null` |
| test-added route is hardened | `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'Express' !== null` |
| error 500 is hardened | `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'Express' !== null` |

Every new test failed on the `X-Powered-By: Express` header. In the health and about tests the status, exact `Content-Type` and body assertions ran first and held; in the 404, 200 test route and 500 tests the status assertion ran first and held. Because `assertHardened` stops at its first failing assertion, this run does not show the `nosniff` check failing separately.
