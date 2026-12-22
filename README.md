# Self-Healing MCP Runner

[![CI](https://github.com/DecNet-Games/Self-Healing-MCP-Runner/actions/workflows/ci.yml/badge.svg)](https://github.com/DecNet-Games/Self-Healing-MCP-Runner/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Self-Healing MCP Runner is a Model Context Protocol server that helps coding
agents recover from common Node.js build failures. It runs a command, captures
structured output, classifies known failure patterns, applies a bounded fix
where one is available, and retries up to three times.

## Tools

| Tool | Purpose |
| --- | --- |
| `run_command` | Run a shell command with classification, bounded fixes and retries |
| `get_last_error` | Return the most recently classified error |
| `get_fix_attempts` | Return fixes attempted during the current session |
| `project_doctor` | Check for a missing `package.json`, lockfile, `node_modules`, or TypeScript config |
| `scan_and_fix` | Run project checks and apply the available setup fixes |

Currently recognised failure patterns include missing dependencies, TypeScript
compiler errors, ports already in use, and common JavaScript code errors. Code
errors are reported back to the agent with file and line information instead of
being edited automatically.

## Quick start

Add the server to an MCP client that supports stdio servers:

```json
{
  "mcpServers": {
    "self-healing-mcp": {
      "command": "npx",
      "args": ["-y", "self-healing-mcp-vibe"]
    }
  }
}
```

## Safety

This server executes shell commands requested by its MCP client. A fix attempt
can also run package-manager commands or create a placeholder `.env` entry.
Connect it only to clients and projects you trust, and use your client's
approval controls before running commands. See [SECURITY.md](SECURITY.md).

## Development

Requirements: Node.js 18 or newer.

```bash
npm ci
npm test
npm run build
```

The test suite covers the error classifier and project doctor. GitHub Actions
runs the same checks on Node.js 18, 20 and 22.

## Project layout

```text
src/
  server.ts    MCP server and tool definitions
  runner.ts    Shell command execution
  classify.ts  Failure-pattern classification
  fixes.ts     Bounded fix strategies
  loop.ts      Retry loop
  doctor.ts    Project setup checks
  memory.ts    Local session state
tests/         Automated tests and manual verification scripts
examples/      Example workflows
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). New failure patterns should include a
test and a fix strategy that is safe to run without deleting files or rewriting
source code automatically.

## License

MIT. See [LICENSE](LICENSE).
