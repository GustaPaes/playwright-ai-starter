# AGENTS.md

## Purpose

This repository is a minimal Playwright and TypeScript starter for humans and AI coding agents.

## Read First

1. `README.md`
2. `playwright.config.ts`
3. Existing tests under `tests/`
4. `docs/ARCHITECTURE.md`
5. `docs/AI_GUIDE.md`
6. `docs/DEFINITION_OF_DONE.md`

## Architecture Rules

- Specs describe business intent and own assertions.
- Page objects contain only UI locators, navigation, and interactions.
- Configuration belongs in `src/config` and comes from environment variables.
- Add abstractions only after real repetition; do not create a framework for one test.
- Keep tests independent, deterministic, and safe to retry.

## Playwright Rules

- Prefer `getByRole`, `getByLabel`, and other semantic locators.
- Scope locators to the active page region, form, dialog, or row.
- Use web-first assertions such as `toBeVisible` and `toHaveURL`.
- Never use fixed sleeps for synchronization.
- Register network waits before the action that triggers them.
- Never accept an HTTP error, timeout, or missing precondition as success.
- Do not weaken assertions or add unconditional retries to make CI green.

## Security

- Never commit `.env`, credentials, auth state, reports, traces, screenshots, or videos.
- Sanitize evidence before sharing it publicly.
- Do not point example tests at production or destructive actions.

## Required Verification

- Run `npm run check` after code or documentation changes.
- Run the focused test after changing test behavior.
- Run `npm run verify` before a pull request when the configured target is available.
- Update README and docs when commands, architecture, or behavior changes.
