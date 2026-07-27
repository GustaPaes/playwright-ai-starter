# Playwright AI Starter

**English** | [Portugues (Brasil)](README.pt-BR.md)

[![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33)](https://playwright.dev/)
[![CI](https://github.com/GustaPaes/playwright-ai-starter/actions/workflows/playwright.yml/badge.svg)](https://github.com/GustaPaes/playwright-ai-starter/actions/workflows/playwright.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A minimal, maintainable Playwright and TypeScript starter for humans and AI coding agents. It includes one real public smoke test, strict quality checks, useful failure evidence, GitHub Actions, and Azure DevOps support without application-specific complexity.

## Why This Repository

- Starts in minutes with one browser and one clear example.
- Uses semantic locators and web-first assertions.
- Keeps tests, page objects, and configuration separated.
- Gives AI agents a required seven-step workflow and reusable prompt pack.
- Runs the same npm commands locally, on GitHub, and on Azure DevOps.
- Avoids credentials, mocks, databases, and company-specific assumptions.

The sample opens this public repository and verifies its HTTP response, URL, visible repository heading, title, and main content. Forks automatically test their own repository URL in GitHub Actions.

## Requirements

- Node.js 20 or newer.
- npm.
- Chromium installed through Playwright.

## Quick Start

```bash
git clone https://github.com/GustaPaes/playwright-ai-starter.git
cd playwright-ai-starter
npm ci
npm run pw:install
npm run verify
```

For a new application, follow [Adopting The Template](docs/ADOPTING_THE_TEMPLATE.md). For AI-assisted setup, start with [AI Guide](docs/AI_GUIDE.md) or `.github/prompts/adopt-template.prompt.md`.

Open the HTML report after a run:

```bash
npm run report
```

## Use It For Your Project

### 1. Create Your Repository

Use this repository as a GitHub template, or clone it and replace the Git history:

```powershell
git clone https://github.com/GustaPaes/playwright-ai-starter.git my-e2e-tests
Set-Location my-e2e-tests
Remove-Item -Recurse -Force .git
git init
```

### 2. Configure The Application URL

Copy `.env.example` to `.env` and set your application URL:

```dotenv
BASE_URL=https://example.com
IGNORE_HTTPS_ERRORS=false
```

`.env` is ignored by Git. Store CI credentials in the provider's secret store, never in source files.

### 3. Replace The Example

- Rename `src/pages/github-repository.page.ts` for your screen.
- Replace `tests/smoke/github-repository.spec.ts` with your first user outcome.
- Keep assertions visible in the spec.
- Keep page objects limited to UI behavior.

Example:

```ts
import { expect, test } from '@playwright/test';

test('shows the application home page', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole('main')).toBeVisible();
});
```

### 4. Run The Feedback Loop

```bash
npm run check
npm run test:smoke
```

For interactive development:

```bash
npm run test:ui
npm run test:headed
npm run test:debug
```

### 5. Ask An AI Agent To Continue

The repository includes canonical instructions in `AGENTS.md`, a complete process in `docs/AI_GUIDE.md`, and reusable prompts under `.github/prompts/`. A good first prompt is:

```text
Read AGENTS.md and docs/ADOPTING_THE_TEMPLATE.md.
Adapt this starter to <project> at <URL>.
The first user outcome is <outcome>. The scenario is <read-only/mutating>.
Inspect the application before writing code, present a short plan, and implement the smallest reliable test.
Run npm run check and the focused test. Report evidence and blockers using the standard handoff.
```

The AI must follow this sequence:

1. Read repository instructions and existing tests.
2. Discover the real application behavior.
3. Classify risk, authentication, and data mutation.
4. Present a concise test plan.
5. Implement one vertical scenario.
6. Run static checks and the focused test.
7. Report target, commands, result, evidence, and blockers.

It must stop and ask before coding when the target might be production, mutation permission is unclear, the expected outcome is ambiguous, or test-data ownership is unknown.

See [AI Guide](docs/AI_GUIDE.md) for prompts to adopt the template, create a test, debug a failure, and review automation.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run check` | Format check, lint, typecheck, and test discovery |
| `npm run docs:check` | Validate portable local Markdown links |
| `npm run verify` | Complete local gate, including the smoke test |
| `npm run test:smoke` | Run the example smoke suite |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Open the Playwright inspector |
| `npm run codegen -- <URL>` | Open Playwright codegen for exploration |
| `npm run format` | Format the repository with Biome |
| `npm run report` | Open the latest HTML report |

## Project Structure

```text
src/config/          Environment parsing
src/pages/           UI-only page objects
tests/smoke/         Executable examples
.github/prompts/     Reusable AI tasks
.github/workflows/   GitHub Actions
azure-pipelines.yml  Azure DevOps pipeline
docs/                Adoption, architecture, AI workflow, and Definition of Done
```

## CI Evidence

Both pipelines run quality checks and Chromium tests. They publish:

- Playwright HTML report.
- JUnit results.
- Trace retained on failure.
- Screenshot on failure.
- Video retained on failure.

GitHub Actions derives `BASE_URL` from the current repository, so a public fork validates itself. Azure DevOps exposes `targetUrl` as a queue-time parameter.

## Azure DevOps

1. Create a pipeline from the repository.
2. Select the existing `azure-pipelines.yml` file.
3. Set `targetUrl` to the public application under test.
4. Run the pipeline.
5. Review the Tests tab and the `playwright-evidence` artifact.

The YAML uses `ubuntu-latest`. Self-hosted or Azure DevOps Server users can replace the pool and `PublishPipelineArtifact@1` with the artifact task supported by their installation.

When adopting the starter, replace the GitHub workflow's repository-derived `BASE_URL` with the URL variable for your test environment.

## Adding Authentication

When a real project needs login:

1. Create a dedicated Playwright setup project.
2. Save storage state under `playwright/.auth/`.
3. Keep that directory ignored.
4. Use one storage state per environment and role.
5. Never attach credentials or storage state to public artifacts.

Do not add authentication infrastructure until a real scenario requires it.

## Deliberately Not Included

- Database or API framework.
- Authentication assumptions.
- Docker or cloud test services.
- Multi-browser CI matrix.
- Visual regression or accessibility dependencies.
- Custom reporters and dashboards.
- Hooks, base classes, or fixture frameworks without demonstrated reuse.

These can be added safely when product risk justifies them. See `docs/ARCHITECTURE.md`.

## Troubleshooting

### Browser executable is missing

```bash
npm run pw:install
```

### Target URL is wrong

Update `BASE_URL` in `.env`, or run with an explicit environment variable:

```powershell
$env:BASE_URL = "https://example.com"
npm run test:smoke
```

### External target is unavailable

Keep the test failing and record the outage. Do not convert an HTTP error or timeout into success.

## Maintainer

Created by [GustaPaes](https://github.com/GustaPaes) as a reusable starter for developers and teams. This project is community-maintained and is not affiliated with Microsoft or the Playwright team.

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [MIT License](LICENSE).
