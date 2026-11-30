# Runbook: shadcn-linter

## Common Checks
Run tests:
```bash
pnpm test
```

Self-lint:
```bash
pnpm lint:self
```

## Troubleshooting
- **Peer dependency mismatch**: Ensure `@shadcn/lint >= 0.1.1` and `@typescript-eslint/parser >= 8.40.0`.
- **Node runtime**: Requires Node.js >= 24.
