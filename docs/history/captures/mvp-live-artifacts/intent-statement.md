# Intent Statement — Task Timer

## Problem Statement

An individual engineer wants to measure their individual work sessions and keep a history of them. [Q1] [Q8]

Linking a session to a named task is deferred to a later version; this first version measures sessions only. [Q8] [Q7]

Task Timer lets that person start a timer, stop it, and view the history of saved sessions. [desc]

## Target Customer

One individual engineer timing their own work; the app is single-user. [Q2] [desc]

They benefit by seeing how long each work session took and by keeping those sessions available to look back on. [Q1] [Q8]

## Success Metrics

| Metric | Pass condition | Source |
|--------|----------------|--------|
| Start and stop | The user can start a timer and stop it, producing one completed session. | [Q3] |
| Persisted history | A completed session still appears in the history after the server is restarted. | [Q3] |
| Automated tests | The automated test suite passes and meets the mvp plan's 80% line-coverage floor. | [Q3] [Q9] |
| Demo with restart | The end-of-lab demo starts a timer, stops it, restarts the server using the same database, and shows the session still in history. | [Q6] [Q10] |

## Initiative Trigger

This is the hands-on exercise for an AI-DLC training lab. [Q4]

## Initial Scope Signal

- Workflow-selected scope: `mvp`, built as one thin end-to-end Unit for this lab. [scope] [desc]

User-confirmed product boundary, from the initial description and the boundary question: [desc] [Q7]

- In the first version: start a timer, stop a timer, view persisted session history. [desc]
- Runs only on this machine inside the lab directory, reachable only over loopback; no cloud, no external services, no secrets. [desc]
- Out of the first version: editing or deleting past sessions. [Q7]
- Out of the first version: task names, labels or categories, including linking sessions to named tasks. [Q7] [Q8]
- Out of the first version: reports, totals, charts or export. [Q7]
- Out of the first version: more than one timer running at once. [Q7]
- Out of the first version: authentication. [Q7]
- Out of the first version: remote hosting. [Q7]

## Carried to Requirements Analysis

- Active-state recovery: what happens to a timer still running when the server restarts or the browser closes. [Q11]
- Repeated Start: what happens when Start is pressed while a timer is already running. [Q11]

## Assumptions & Open Questions

None.
