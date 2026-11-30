# AGENTS.md: Agent Instructions for shadcn-linter

## Role Card
- Name: shadcn-linter
- Type: Design system and component lint policy package
- Stack: Node.js (>=24), pnpm, ESLint, Oxlint, Vitest, Tailwind CSS v4

## Operational Invariants
1. Verification: Always run `pnpm test` and `pnpm lint:self`.
2. Package Manager: Use `pnpm` exclusively. Never run `npm` or `yarn`.
3. Rule Strategy: `@shadcn/lint` provides the rules. This repository provides shared policy presets (`remFirst`, `remFirstPragmatic`, `shadcnContracts`).
4. Zero uncommitted changes when completing tasks.
