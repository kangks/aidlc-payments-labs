# API Documentation

Base URL (local only): `http://127.0.0.1:<PORT>` where `PORT` defaults to `3100`. No authentication, rate limiting, request parameters, or request bodies on any endpoint.

## External HTTP API

### GET /health
- **Source**: `server.cjs:4` (`res.json({ status: 'ok' })`)
- **Status**: `200` (measured, see "Observed Baseline Evidence")
- **Content-Type**: `application/json; charset=utf-8` (measured)
- **Body**: exactly `{"status":"ok"}` (measured)
- **Tested**: status and body (`server.test.cjs:17-21`); content type not asserted.

### GET /about
- **Source**: `server.cjs:5` (`res.type('html').send('<h1>client status lab</h1>')`)
- **Status**: `200` (measured, see "Observed Baseline Evidence")
- **Content-Type**: `text/html; charset=utf-8` (measured)
- **Body**: exactly `<h1>client status lab</h1>` (measured)
- **Tested**: status, content type prefix `text/html`, and body (`server.test.cjs:23-28`).

### Any other path or method
- Handled by Express's default final handler: `404` with an HTML error page. No custom contract. Read from code only; not measured.

## Response Headers (current)
- `X-Powered-By: Express` is present on the `/health` and `/about` responses (measured). The cause, Express's default `x-powered-by` setting never being disabled in `server.cjs`, is read from code, not measured.
- `X-Content-Type-Options` is absent on the `/health` and `/about` responses (measured; nothing in `server.cjs` sets it).
- Express also sets `Content-Length` and a weak `ETag` on these responses by default. Read from code only; the operator's report records just the two headers above.
- Headers on other paths (such as the 404 page) were not measured.

## Observed Baseline Evidence

Operator-run measurement: the person ran it manually and stopped the server afterwards. Recorded as reported; AI-DLC did not run Node or start a server.

- **Baseline commit**: `c84b849eaf7429bd320df40792dac6c2b8dd457b` (clean tracked source)
- **Source fingerprint**: `git:7ce87cf9dd53362a3dc68e3ac35f26dc6759d4c7`
- **Measured at**: 2026-12-06T22:56:42Z
- **Server**: `PORT=3198 node server.cjs` (loopback fixture, `127.0.0.1:3198`), stopped after the checks
- **Requests**: `curl -fsS -i http://127.0.0.1:3198/health` and `curl -fsS -i http://127.0.0.1:3198/about` (ordinary GET)

| Route | Status line | Content-Type | X-Powered-By | X-Content-Type-Options | Body |
|-------|-------------|--------------|--------------|------------------------|------|
| `GET /health` | `HTTP/1.1 200 OK` | `application/json; charset=utf-8` | `Express` | absent | `{"status":"ok"}` |
| `GET /about` | `HTTP/1.1 200 OK` | `text/html; charset=utf-8` | `Express` | absent | `<h1>client status lab</h1>` |

## Internal Module API
- `require('./server.cjs')` returns the Express `app` (not listening). Callers start it with `app.listen(port, host)`.
