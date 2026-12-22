# Contributing

Thanks for helping improve Self-Healing MCP Runner.

## Local setup

```bash
npm ci
npm test
```

## Pull requests

- Keep fixes small and explain the failure pattern they handle.
- Add or update a test for every new error classifier or fix strategy.
- Do not add automatic fixes that delete files, rewrite source code, or install
  untrusted packages without a clear safety check.
- Run `npm test` before opening a pull request.

## Reporting a failure pattern

Open an issue with the command you ran, the relevant error output with secrets
removed, your operating system, and your Node.js version.
