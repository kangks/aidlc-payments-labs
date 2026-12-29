# Component Inventory

## Express App
- **Location**: `server.cjs:1-5`, `server.cjs:12`
- **Responsibility**: create the Express application, register routes, export the app.
- **Depends on**: express 5.2.1

## Health Route
- **Location**: `server.cjs:4`
- **Responsibility**: `GET /health` liveness response (contract in `api-documentation.md`).
- **Depends on**: Express App

## About Route
- **Location**: `server.cjs:5`
- **Responsibility**: `GET /about` identification page (contract in `api-documentation.md`).
- **Depends on**: Express App

## Server Entry Point
- **Location**: `server.cjs:7-10`
- **Responsibility**: when run directly (`npm start`), listen on `127.0.0.1` at `PORT` or `3100` and log the URL.
- **Depends on**: Express App, `process.env.PORT`

## Endpoint Test Suite
- **Location**: `server.test.cjs`
- **Responsibility**: start the app on an ephemeral loopback port and assert the `/health` and `/about` contracts.
- **Depends on**: Express App, `node:test`, `node:assert/strict`, `node:events`, global `fetch`
