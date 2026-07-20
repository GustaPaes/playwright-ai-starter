# Adopting The Template

Use this checklist after creating a repository from the template.

## 1. Define The Target

Record:

- application URL and environment;
- first user-visible outcome to automate;
- read-only or mutating classification;
- authentication and test-account strategy;
- test-data ownership and cleanup;
- required browsers and CI provider.

Do not start with framework design. Start with one valuable, deterministic scenario.

## 2. Rename The Project

Update:

- `name`, `description`, and `author` in `package.json`;
- repository links and maintainer section in both README files;
- `BASE_URL` in `.env.example`;
- GitHub Actions badge URLs;
- Azure DevOps `targetUrl` default.

## 3. Configure The Environment

Create `.env` locally:

```dotenv
BASE_URL=https://your-test-environment.example.com
IGNORE_HTTPS_ERRORS=false
```

Keep secrets in the CI provider's secret store. Do not add passwords, tokens, OTPs, cookies, or storage state to source control.

## 4. Replace The Public Example

1. Inspect the application in a browser.
2. Rename or remove `GithubRepositoryPage`.
3. Replace the sample spec with one user outcome.
4. Prefer semantic locators and visible state.
5. Assert the final business outcome, not only that a click happened.
6. Remove repository-specific assertions that no longer apply.

## 5. Add Authentication Only If Needed

When the first authenticated scenario exists:

1. Add a dedicated Playwright setup project.
2. Save state under `playwright/.auth/`.
3. Use a different state per environment and role.
4. Keep login credentials in local/CI secrets.
5. Exclude auth state from artifacts and commits.

## 6. Choose A Data Strategy

- Read-only tests can use stable shared reference data.
- Mutating tests must create or reserve test-owned data.
- Never modify a discovered reference record merely because it exists.
- Record cleanup, retention, and idempotency before enabling retries.

## 7. Configure CI

- GitHub: replace the starter's repository-derived `BASE_URL` with your test environment variable, then configure variables/secrets.
- Azure DevOps: create a pipeline from `azure-pipelines.yml` and set `targetUrl`.
- Keep mutation suites opt-in until data isolation is proven.
- Publish JUnit, report, trace, screenshot, and video according to data sensitivity.

## 8. Run The Baseline

```bash
npm ci
npm run pw:install
npm run check
npm run test:smoke
```

## 9. Remove Starter-Only Content

After the first project test passes:

- remove the GitHub repository page object and sample spec if no longer useful;
- remove starter topics or badges that do not describe the new project;
- keep `AGENTS.md`, AI guidance, quality commands, CI evidence, and Definition of Done.

## Completion Criteria

The adoption is complete when a fresh clone can install, run quality checks, execute one project-specific test, and publish useful evidence without local-only knowledge.
