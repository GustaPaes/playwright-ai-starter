# Definition Of Done

A change is ready when:

1. The scope is small and the diff contains only intentional files.
2. `npm run check` passes, including documentation links.
3. The focused Playwright test passes against the declared target.
4. Failures are explicit; no assertion or error was hidden to make the build green.
5. Generated reports, auth state, environment files, and secrets are not committed.
6. README or architecture docs are updated when commands or behavior change.
7. CI publishes JUnit and Playwright evidence on failure.
8. AI-assisted changes include the plan and handoff required by `docs/AI_GUIDE.md`.

For a test change, include this handoff:

```text
Scope: <feature>
Target: <URL/environment>
Commands: <commands run>
Result: <passed/failed/blocked>
Evidence: <report/trace if applicable>
Blockers: <none or concise explanation>
```
