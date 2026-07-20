---
description: Create a reliable Playwright test for a user outcome
mode: agent
---

Read `AGENTS.md` and `docs/AI_GUIDE.md`. Inspect the application before editing.

Create the smallest Playwright test that proves the user-visible outcome supplied by the user. Confirm target environment, authentication, test data, and whether the scenario mutates data. Keep assertions in the spec and reusable UI behavior in page objects. Use semantic scoped locators, observable synchronization, and explicit HTTP/postcondition failures.

Run `npm run check` and the focused test. Report scope, target, commands, result, evidence, files, and blockers.
