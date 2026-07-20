# Architecture

## Goal

Keep the starter understandable in one sitting. The public API is the npm scripts; CI providers only orchestrate those commands.

## Boundaries

| Area | Responsibility |
| --- | --- |
| `tests` | Scenario intent and assertions |
| `src/pages` | UI locators, navigation, and interactions |
| `src/config` | Typed environment parsing and defaults |
| `playwright.config.ts` | Runner, projects, timeouts, retries, and evidence |
| `.github/workflows` | GitHub CI orchestration |
| `.github/prompts` | Reusable AI tasks that point to canonical instructions |
| `azure-pipelines.yml` | Azure DevOps CI orchestration |

Page objects do not call databases, APIs, or secret stores. Add API clients, authentication setup, fixtures, or test-data builders only when a real project needs them.

## Default Decisions

- Chromium only for fast feedback.
- HTML report always; JUnit in CI.
- Serial execution and no automatic retries until isolation/idempotency is proven.
- Trace, screenshot, and video retained on failure.
- No fixed sleeps.
- No global TLS bypass.
- External URL comes from `BASE_URL`.
- CI runs `npm ci`, installs Chromium, checks quality, and runs the smoke test.

## Scaling Safely

1. Add tests grouped by feature, not by technical layer.
2. Introduce a page object only when UI behavior is reused.
3. Add fixtures when setup is shared by multiple specs.
4. Add authentication as a dedicated Playwright setup project with per-environment storage state.
5. Separate read-only and mutating projects before testing shared environments.
6. Add additional browsers only when product risk requires them.
7. Keep mutation retries disabled unless data is isolated and idempotent.

## AI Contract

- `AGENTS.md` is the canonical instruction file.
- `docs/AI_GUIDE.md` defines discovery, planning, implementation, verification, and handoff.
- `docs/ADOPTING_THE_TEMPLATE.md` defines how to replace starter-specific content.
- `.github/prompts` provides reusable entry points without duplicating architecture rules.
- `CLAUDE.md` and `.github/copilot-instructions.md` are thin adapters that point back to the canonical files.

An AI agent must inspect before coding, ask when mutation or expected behavior is unclear, and never make CI green by weakening the expected outcome.
