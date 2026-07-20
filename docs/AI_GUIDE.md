# AI Guide

## Start A New Project

Give the AI agent this request after cloning or using the repository as a template:

```text
Read AGENTS.md, README.md, playwright.config.ts, and the existing smoke test.
Inspect the application before writing code.
Create the smallest reliable Playwright test for <feature> at <URL>.
Use semantic locators and web-first assertions. Do not use fixed sleeps.
Keep page objects UI-only and add abstractions only when reused.
Run npm run check and the focused test. Report commands, results, and blockers.
```

## Information To Provide

- Application URL and environment.
- Feature and expected user outcome.
- Test account strategy, without placing secrets in chat or source.
- Whether the scenario is read-only or mutating.
- Supported browsers and CI provider.
- Known test-data constraints.

## Review Checklist For AI Changes

- The test title names a user-visible outcome.
- The test fails when that outcome fails.
- Locators are semantic and scoped.
- No fixed sleep, hidden API mutation, or production dependency was introduced.
- Evidence contains no secret or personal data.
- Commands and documentation remain correct.
