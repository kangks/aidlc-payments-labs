# Architecture

## Architecture Analysis

### System Overview
A single-process Node.js (>=24) HTTP service built on Express 5.2.1. One module, `server.cjs`, creates the Express app, registers two GET routes, exports the app, and listens on `127.0.0.1` only when run directly. A Node built-in test file imports the app and exercises it over loopback.

### Architectural Style
Monolithic, single-module web app. Evidence: one source file (`server.cjs`), no layers, no persistence, no external service calls.

### Component Relationships

```mermaid
flowchart LR
    Client["HTTP client - curl, probe, test fetch"] -->|GET over 127.0.0.1| App["Express app - server.cjs"]
    App --> Health["Route GET /health"]
    App --> About["Route GET /about"]
    App --> Final["Express default final handler - 404 and errors"]
    Tests["server.test.cjs - node:test"] -->|require| App
    Entry["npm start - node server.cjs"] -->|app.listen 127.0.0.1 PORT or 3100| App
```

<!-- Text fallback: An HTTP client (curl, a probe, or the test's fetch) sends GET requests over 127.0.0.1 to the Express app in server.cjs. The app dispatches to the GET /health route, the GET /about route, or the Express default final handler for anything else (404 or errors). server.test.cjs requires the app directly; npm start runs node server.cjs, which calls app.listen on 127.0.0.1 with PORT or 3100. -->

### Data Flow
Request arrives at the Express app, Express sets its default headers (including `X-Powered-By: Express`), the matching route writes a fixed body via `res.json` or `res.type('html').send`, and the response returns. No data is read from or written to any store. Unmatched requests go to the default final handler.

### Key Design Decisions
- **App/listener split** (`server.cjs:7-12`): the app is exported and only listens under `require.main === module`, so tests can bind it to an ephemeral port.
- **Loopback binding**: both the start path and the tests bind `127.0.0.1`, never all interfaces.
- **Framework defaults left in place**: no middleware and no app settings are changed, so Express defaults apply as-is, including `x-powered-by` enabled and no `X-Content-Type-Options` on route responses.

### Improvement Opportunities
- Add an app-wide header step right after `express()` to disable `x-powered-by` and set `X-Content-Type-Options: nosniff` (the active intent), using only Express itself.
- Optionally add an explicit 404/error handler so unknown routes have a defined contract.

## Interaction Diagrams

### GET /health (current behavior)

```mermaid
sequenceDiagram
    participant C as Client
    participant E as Express app
    participant R as GET /health handler
    C->>E: GET /health
    E->>E: set default headers incl. X-Powered-By Express
    E->>R: dispatch
    R-->>C: 200 application/json charset utf-8, body status ok
```

<!-- Text fallback: Client sends GET /health. Express sets its default headers, including X-Powered-By: Express, dispatches to the /health handler, which replies 200 with Content-Type application/json; charset=utf-8 and body {"status":"ok"}. -->

### GET /about (current behavior)

```mermaid
sequenceDiagram
    participant C as Client
    participant E as Express app
    participant R as GET /about handler
    C->>E: GET /about
    E->>E: set default headers incl. X-Powered-By Express
    E->>R: dispatch
    R-->>C: 200 text/html charset utf-8, body h1 client status lab
```

<!-- Text fallback: Client sends GET /about. Express sets its default headers, including X-Powered-By: Express, dispatches to the /about handler, which replies 200 with Content-Type text/html; charset=utf-8 and body <h1>client status lab</h1>. -->

### Unknown path

```mermaid
sequenceDiagram
    participant C as Client
    participant E as Express app
    participant F as Default final handler
    C->>E: GET /anything-else
    E->>F: no route matched
    F-->>C: 404 HTML error page
```

<!-- Text fallback: A request for any other path matches no route, so Express's default final handler replies 404 with its HTML error page. -->
