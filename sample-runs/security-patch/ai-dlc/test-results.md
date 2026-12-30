# Test Results

Run: 2026-12-30, local, macOS, Node `>=24`. Sources: `construction/code-generation/unit-test-instructions.md` (the one test command), `construction/code-generation/code-summary.md`.

## Build Status

Success. No build step exists; `server.cjs` and `server.test.cjs` loaded without error in every run below.

## Test Results

| Command | Tests | Passed | Failed | Skipped | Exit |
|---------|-------|--------|--------|---------|------|
| `node --test server.test.cjs` (from `unit-test-instructions.md`, run once) | 7 | 7 | 0 | 0 | 0 |
| `npm test` (project-wide, runs `node --test`) | 7 | 7 | 0 | 0 | 0 |

The two commands select the same single test file, so the 7 tests are counted once.

Passing tests:

- health preserves status and JSON (existing)
- about preserves status and HTML (existing)
- health is hardened and preserved
- about is hardened and preserved
- unknown path 404 is hardened
- test-added route is hardened
- error 500 is hardened

Expected stderr in both runs: `Error: test-only failure` at `server.test.cjs:12:11`, with a stack through `node_modules/router` and `server.cjs:5:84` (the middleware calling `next()`). This is NFR4.5's expected output.

## Failure Details

None.

## Coverage Report

Not measured: no coverage floor applies (security-patch scope, Minimal strategy, no project coverage configuration).

## Footprint Check

`git diff --stat 5441f0770970f3446ebd7328a7ae98e1adf55cc3`:

```
 .gitignore      | 33 +++++++++++++++++++++++++++++++++
 server.cjs      |  2 ++
 server.test.cjs | 47 +++++++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 82 insertions(+)
```

- `package.json` and `package-lock.json` are not in the diff: unchanged (NFR2.1).
- `server.cjs` and `server.test.cjs` show only insertions, so the two existing tests are unchanged (NFR4.2).
- `.gitignore` differs from the baseline commit. AI-DLC's source-change check for this work's Code Generation build lists only `server.cjs` and `server.test.cjs`, so the build did not change `.gitignore`. This was accepted as risk R-02 at Code Generation.

## Target Verification Matrix

See `build-and-test-summary.md`, "Target Verification Matrix" (final verdicts).
