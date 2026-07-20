# Security Policy

## Supported Version

The latest `main` branch is supported.

## Reporting A Vulnerability

Use GitHub private vulnerability reporting when available. Do not open a public issue containing credentials, tokens, private URLs, personal data, or exploitable details.

## Test Evidence

Playwright traces, videos, screenshots, request bodies, and storage state can contain sensitive data. Review and sanitize evidence before sharing it outside the intended CI audience.

Never run the example against production or a destructive workflow without an explicit data-isolation and approval strategy.
