# Business Overview

## Purpose
`merchante-status-lab` is a small, private status service for client. It answers two questions for operators and tooling on the local machine: "is the service up?" (`/health`) and "what is this service?" (`/about`).

## Key Functionality
- **Health check**: `GET /health` returns a fixed JSON status for liveness probes and scripts.
- **About page**: `GET /about` returns a one-line HTML identification page.

Exact contracts: see `api-documentation.md`.

## Business Context
- Runs only on loopback (`127.0.0.1`), default port 3100, as a lab/rehearsal service.
- No users, accounts, persistence, or business data. The response contracts of the two endpoints are the whole public surface, so changes must keep them stable for any probe or consumer that reads them.

## Domain Terms
- **Status lab**: this service; the name shown on the about page ("client status lab").
