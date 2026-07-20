# Contributing

## Setup

```bash
npm ci
npm run pw:install
npm run check
npm run test:smoke
```

## Pull Requests

- Keep one purpose per pull request.
- Add or update a test for behavior changes.
- Use semantic locators and web-first assertions.
- Do not add fixed sleeps or weaken failures.
- Update documentation when commands or architecture change.
- Never include credentials, auth state, reports, traces, or personal data.

## Before Submitting

```bash
npm run format
npm run verify
```

If the public target is unavailable, run `npm run check` and document the blocked smoke test instead of masking the failure.
