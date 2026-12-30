# Requirements: Security Headers for the Status App

## Intent Analysis

- **Request type**: security patch to an existing app (brownfield), single component.
- **Goal**: every HTTP response the Express app in `server.cjs` sends, whether from a route, the 404 handler or the error handler, carries `X-Content-Type-Options: nosniff` and does not carry `X-Powered-By`. The two existing endpoints keep behaving exactly as they do now, and regression tests prove both.
- **Context**: the app is a local workshop status service with two read-only routes and no middleware (`business-overview.md`, `architecture.md`). It is a single module, `server.cjs`, that exports the Express app without listening; `server.test.cjs` imports it and listens on port 0 (`code-structure.md`).
- **Baseline, measured by the person** on loopback against commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3` (recorded in `api-documentation.md`, "Measured Response Headers"):

| Request | Status | Content-Type | X-Powered-By | X-Content-Type-Options |
|---------|--------|--------------|--------------|------------------------|
| `GET /health` | 200 | `application/json; charset=utf-8` | `Express` | absent |
| `GET /about` | 200 | `text/html; charset=utf-8` | `Express` | absent |
| `GET /missing` | 404 | `text/html; charset=utf-8` | `Express` | `nosniff` |

The 500 response has not been measured.

## Functional Requirements

### FR1: Header hardening on every response

- **FR1.1**: No response from the app carries an `X-Powered-By` header. This applies to `GET /health`, `GET /about`, a request to an unknown path (404), a request whose handler throws (500) and a request to a test-added route that succeeds (200).
  - Pass: `response.headers.get('x-powered-by')` is `null` for each of the five requests.
- **FR1.2**: Every response from the app carries `X-Content-Type-Options` with the exact value `nosniff`. This applies to the same five requests.
  - Pass: `response.headers.get('x-content-type-options')` equals `nosniff` for each of the five requests.
- **FR1.3**: The header behaviour is applied at app level in `server.cjs`, not per route, so a route added later gets it too.
  - Pass: a route that the test file adds to the imported app, and that succeeds with status 200, returns `X-Content-Type-Options: nosniff` and no `X-Powered-By` (FR3.6). Express's default 404 and 500 handler already sets `nosniff` by itself, so the 404 and 500 tests alone cannot prove this.

### FR2: Preserved endpoint behaviour

- **FR2.1**: `GET /health` still returns status `200`, `Content-Type: application/json; charset=utf-8` and the JSON body `{"status":"ok"}`.
  - Pass: status equals 200, content type equals the full measured string, parsed body deep-equals `{ status: 'ok' }`.
- **FR2.2**: `GET /about` still returns status `200`, `Content-Type: text/html; charset=utf-8` and the body `<h1>Workshop status lab</h1>`.
  - Pass: status equals 200, content type equals the full measured string, body text equals the exact string.
- **FR2.3**: A request to an unknown path still returns status `404` with media type `text/html` (as measured), produced by Express's default handler.
  - Pass: status equals 404 for `GET /missing`.
- **FR2.4**: A request whose handler throws returns status `500`. The response body stays as Express's default error handler writes it; only the headers change (Q2).
  - Pass: status equals 500 for the test-only failing route.

### FR3: Regression tests

- **FR3.1**: `server.test.cjs` asserts FR1.1, FR1.2 and FR2.1 for `GET /health`.
- **FR3.2**: `server.test.cjs` asserts FR1.1, FR1.2 and FR2.2 for `GET /about`.
- **FR3.3**: `server.test.cjs` asserts FR1.1, FR1.2 and FR2.3 for an unknown path.
- **FR3.4**: `server.test.cjs` asserts FR1.1, FR1.2 and FR2.4 for a test-only failing route. The test file registers a route that throws on the imported app before the server starts listening; `server.cjs` defines no failing route (Q1).
- **FR3.5**: Content-type assertions compare the full measured value, charset included (Q3).
- **FR3.6**: `server.test.cjs` asserts FR1.1, FR1.2 and FR1.3 for a test-added route that succeeds. The test file registers, on the imported app before the server starts listening, a route that returns status 200 (for example a plain-text `ok`); `server.cjs` defines no such route. The test asserts status 200, `X-Content-Type-Options: nosniff` and no `X-Powered-By`. The 500 test (FR3.4) stays for FR2.4.
  - Pass for FR3: `npm test` runs every new and existing test and all pass.

## Non-Functional Requirements

- **NFR1 (Security)**: The app discloses no framework identity through `X-Powered-By`, and browsers are told not to sniff content types on any response (FR1).
- **NFR2 (Compatibility)**: No change to dependencies: `package.json` and `package-lock.json` are byte-identical before and after. Express stays at 5.2.1; no `helmet` or other header package.
  - Pass: neither file differs from commit `5441f0770970f3446ebd7328a7ae98e1adf55cc3`.
- **NFR3 (Change footprint)**: Only `server.cjs` and `server.test.cjs` change in the project's code.
  - Pass: the changed project files are exactly those two.
- **NFR4 (Regression safety)**: The two existing tests keep passing, and the app is still exported without listening when imported (`require.main` guard kept).
  - Pass: `npm test` exits 0.

## Constraints

- Local rehearsal only: there is no deployment target and no CD.
- Do not commit, push or use cloud credentials.
- Wait at each human decision.
- Node `>=24` and the built-in `node:test` runner, as the project already uses (`technology-stack.md`).

## Assumptions

- A header middleware registered in `server.cjs` before the routes, together with turning off Express's `x-powered-by` setting, reaches the 404 and 500 responses written by Express's default handler. Reason: the 404 already keeps headers set earlier in the request, and the default handler does not remove `X-Powered-By` or `X-Content-Type-Options`. This is unconfirmed for the 500 response and is settled by FR3.4.
- Tests run without `NODE_ENV=production`, so the default 500 body includes a stack trace. The body is not asserted (Q2), so this does not affect the tests.

## Out of Scope

- Changing the 500 response body or hiding its stack trace (Q2).
- Other security headers (for example `Content-Security-Policy`, `Strict-Transport-Security`).
- Handling `listen` errors in the direct-run path (noted in `code-quality-assessment.md`).
- Any change to files other than `server.cjs` and `server.test.cjs`, dependency changes, commits, pushes or deployment.

## Open Questions

- None. The 500 response headers are confirmed by the FR3.4 test in Construction.
