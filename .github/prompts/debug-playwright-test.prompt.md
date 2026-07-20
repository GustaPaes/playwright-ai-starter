---
description: Diagnose and fix a failing or flaky Playwright test
mode: agent
---

Read `AGENTS.md`. Reproduce the failure before editing. Inspect the error context, Playwright trace, screenshot/video, console, and relevant requests.

Classify the root cause as test code, application, data, authentication, network, or environment. Fix the smallest verified cause. Do not add fixed sleeps, broad catches, arbitrary retries, or weaker assertions. Run the focused test and `npm run check`, then report before/after evidence and residual risk.
