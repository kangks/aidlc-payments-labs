# Dependencies

## Direct External Dependencies
| Package | Spec | Locked | Type | Purpose |
|---------|------|--------|------|---------|
| express | `5.2.1` | 5.2.1 | runtime | HTTP routing and response helpers |

No devDependencies. No security-header package (such as helmet) is installed; the intent's header changes can be made with Express alone.

## Notable Transitive Dependencies (request path)
Locked in `package-lock.json`: router 2.3.0, finalhandler 2.1.1 (default 404/error responses), send 1.2.1, serve-static 2.2.1, body-parser 2.4.0. The full tree is pinned in the lockfile; `node_modules/` was not inspected.

## Node Built-ins
`node:test`, `node:assert/strict`, `node:events` (tests only); global `fetch` (tests only).

## Internal Dependencies
Single package. `server.test.cjs` requires `./server.cjs`; see `code-structure.md` for the graph.

## Constraints for This Intent
No dependency changes: `package.json` and `package-lock.json` stay unchanged.
