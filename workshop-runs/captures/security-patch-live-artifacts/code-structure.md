# Code Structure

## Layout

```
./
  package.json        Configuration (npm manifest, scripts, engines)
  package-lock.json   Configuration (lockfile v3)
  server.cjs          Controller/Handler + Configuration (app setup, routes, listener)
  server.test.cjs     Test (node:test integration tests over loopback)
  .gitignore          Configuration (ignores node_modules/)
```

No `src/`, `lib/`, or `test/` directories. All code is CommonJS (`.cjs`).

## File Classification

| File | Category | Notes |
|------|----------|-------|
| `server.cjs` | Controller/Handler, Configuration | Lines 3-5 create the app and routes; 7-10 listener; 12 export |
| `server.test.cjs` | Test | Two tests, `before`/`after` lifecycle on port 0 |
| `package.json` | Configuration | `start`, `test` scripts |
| `package-lock.json` | Configuration | Pins Express 5.2.1 and its transitive tree |

## Code Patterns
- **Inline arrow handlers** on `app.get` with unused request named `_req`.
- **Express response helpers** (`res.json`, `res.type().send`) produce status, content type and body; no manual `res.setHeader` calls anywhere.
- **Testable entry point**: `require.main === module` guard around `app.listen`.

## Dependency Graph (internal)
- `server.test.cjs -> [server.cjs, node:assert/strict, node:events, node:test]`
- `server.cjs -> [express]`

No circular references.
