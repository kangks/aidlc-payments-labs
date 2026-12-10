# Technology Stack

| Layer | Technology | Version | Source |
|-------|-----------|---------|--------|
| Language | JavaScript (CommonJS, `.cjs`) | n/a | `server.cjs`, `server.test.cjs` |
| Runtime | Node.js | `>=24` (engines) | `package.json` |
| Web framework | Express | 5.2.1 (exact pin) | `package.json`, `package-lock.json` |
| Package manager | npm | lockfileVersion 3 | `package-lock.json` |
| Test runner | Node built-in `node:test` + `node:assert/strict` | bundled with Node | `server.test.cjs`, `npm test` = `node --test` |
| HTTP client in tests | global `fetch` | bundled with Node | `server.test.cjs` |

Not present: TypeScript, bundler or build step, linter, formatter, coverage tool, container files, IaC, CI. Dependency details: see `dependencies.md`.
