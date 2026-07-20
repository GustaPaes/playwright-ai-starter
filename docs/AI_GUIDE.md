# AI Guide

## Purpose

This repository is AI-ready, not AI-dependent. `AGENTS.md` is the canonical rule set. This guide defines the exact workflow an AI agent should follow when adopting the template, creating a test, reviewing code, or debugging a failure.

## Information The Human Should Provide

- Application URL and environment.
- Feature and expected user-visible outcome.
- Test account strategy, without pasting secrets into chat or source.
- Whether the scenario is read-only or mutating.
- Supported browsers and CI provider.
- Known data, network, or environment constraints.

If information is missing, the agent should inspect what is available first and ask only the smallest blocking question.

## Seven-Step AI Workflow

### 1. Read

Read, in order:

1. `AGENTS.md`.
2. `README.md` or `README.pt-BR.md`.
3. `playwright.config.ts`.
4. Existing tests and page objects related to the feature.
5. `docs/ARCHITECTURE.md` and `docs/DEFINITION_OF_DONE.md`.

Do not create code before understanding existing commands and boundaries.

### 2. Discover

Inspect the real application and identify:

- visible user flow;
- accessible roles, labels, and stable attributes;
- authentication and data prerequisites;
- requests that represent important transitions;
- final business state that proves success.

Do not guess selectors from screenshots or invent API contracts.

### 3. Classify Risk

State whether the scenario is:

- static/local;
- read-only UI;
- authenticated read-only UI;
- mutating UI;
- privileged or destructive.

For mutation, identify data owner, setup, postcondition, cleanup/retention, and retry safety before implementation.

### 4. Plan

Provide a concise plan containing:

```text
Outcome: <what the user must be able to do>
Target: <URL and environment>
Preconditions: <auth and data>
Actions: <minimal user flow>
Assertions: <observable final state>
Evidence: <response, screenshot, trace, or state>
Risk: <read-only/mutating and cleanup>
```

For one small test, keep this plan in the conversation. Create a document only when multiple scenarios or teams need it.

### 5. Implement

- Implement one vertical scenario at a time.
- Keep assertions in the spec.
- Keep page objects limited to reusable UI behavior.
- Prefer semantic, scoped locators.
- Register response waits before triggering actions.
- Add no fixed sleeps.
- Add no abstraction without demonstrated reuse.

### 6. Verify

Run:

```bash
npm run check
npm run test:smoke
```

During development, run the narrowest relevant spec. Use headed/UI/debug modes only to investigate behavior. Do not change assertions merely because a real failure occurred.

### 7. Handoff

Report:

```text
Scope: <feature and scenario>
Target: <URL/environment>
Commands: <commands run>
Result: <passed/failed/blocked>
Evidence: <report/trace/request/status>
Files: <important changed files>
Blockers: <none or objective cause>
```

## Stop And Ask Before Coding When

- the target could be production;
- mutation permission is not explicit;
- the expected user outcome is ambiguous;
- required credentials or test-data ownership are unknown;
- the only available approach would expose secrets or personal data;
- a proposed retry could repeat a non-idempotent action;
- another active change conflicts with the same files or data.

## Ready-To-Use Prompts

### Adopt The Template

```text
Read AGENTS.md and docs/ADOPTING_THE_TEMPLATE.md.
Adapt this starter to <project> at <URL>.
The first outcome is <outcome>. The scenario is <read-only/mutating>.
Inspect the application before writing code, present a short plan, then implement the smallest reliable test.
Run npm run check and the focused test. Report evidence and blockers.
```

### Create A Test

```text
Read AGENTS.md and docs/AI_GUIDE.md.
Create a Playwright test for <outcome> at <URL/environment>.
Authentication: <strategy>. Test data: <strategy>. Mutation: <yes/no>.
Inspect first, use semantic locators and web-first assertions, and keep page objects UI-only.
Do not use fixed sleeps or hide HTTP failures.
Run npm run check and the focused test, then provide the standard handoff.
```

### Debug A Failure

```text
Read AGENTS.md and inspect the failing test, error context, trace, console, and relevant requests.
Reproduce the failure before editing. Classify it as test code, application, data, authentication, network, or environment.
Fix the smallest verified root cause. Do not increase timeouts or weaken assertions without evidence.
Run the focused test and provide before/after results.
```

### Review Automation

```text
Review this change as a senior Playwright engineer.
Prioritize false positives, unsafe mutation, flaky synchronization, weak locators, secret exposure, missing postconditions, and missing evidence.
List findings by severity with file and line references. If there are no findings, state residual risks and testing gaps.
```

The same prompts are available under `.github/prompts/` for tools that support reusable prompt files.

## Review Checklist For AI Changes

- The test title names a user-visible outcome.
- The test fails when that outcome fails.
- Target and environment are explicit.
- Mutation uses owned data and has a lifecycle.
- Locators are semantic and scoped.
- Synchronization uses observable state, not fixed time.
- Evidence contains no secret or personal data.
- Commands and documentation remain correct.
- The handoff reports commands, results, evidence, and blockers.
