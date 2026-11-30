# Changelog

## v0.1.6

- The `package.json` `license` field is `Apache-2.0`, matching the `LICENSE`
  file. It had read `MIT`, which contradicted the license the repo ships. No
  code changed.

## v0.1.5

- Peer range widened to `>=0.1.1` and the dev pin moved to 0.1.1. The previous
  `>=0.1.3` excluded every version pnpm's `minimumReleaseAge` policy allows
  here, so a fresh install failed with
  `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`. Suite passes on both 0.1.1 and
  0.1.5.
- Corrects the v0.1.4 claim that `pnpm add` resolved a stale version from
  cached metadata. It was the release-age policy working as intended.
- `packageManager` corrected to the pnpm version actually in use.
- The clean-fixture Oxlint test no longer compares stdout to an empty string.
  Oxlint prints a `Found 0 warnings and 0 errors.` summary in some
  environments and nothing in others; the test now asserts the exit code and
  that no rule or non-zero count is reported.
## v0.1.4

- `exemptWrappers(glob)` added to both adapters. The wrapper exemption path is
  not guessable: it comes from `components.json` `aliases.ui` resolved through
  tsconfig paths. Verified on a fresh Vite project -- with the previously
  hardcoded `components/ui/**`, shadcn's own stock Button was reported twice
  for arbitrary values it legitimately needs.
- Skill records the non-interactive `shadcn init` invocation and the
  `@shadcn/lint` version-pinning trap.
- `templates/` files renamed to `*.template.*`. Oxlint auto-discovers nested
  `oxlint.config.ts` files and was trying to build the starter as a live
  config.
- Fixture Oxlint config renamed to `oxlint.fixture.ts` for the same reason.
- Root `oxlint.config.ts` added so `pnpm lint:self` is a real command rather
  than a script that fails for want of a config.

## v0.1.3

- Track `@shadcn/lint` 0.1.5. All tests pass unchanged, including the guard on
  undocumented bracket wildcards in `allow` patterns.

## v0.1.2

- Declare `@typescript-eslint/parser` as an optional peer. `eslint.js` imports
  it; without the declaration a consumer resolved it only through pnpm's hidden
  hoist.

## v0.1.1

- Stop running husky from `prepare`. `prepare` also runs when a consumer
  installs this as a git dependency, where husky is absent, and pnpm blocks the
  script -- which made the package fail to resolve. Use `pnpm hooks:install`.

## v0.1.0

- First release. `remFirst`, `remFirstPragmatic`, `shadcnContracts` for both
  ESLint and Oxlint; `contracts/` library; `shadcn-lint` skill; fixture project
  and 24 tests.
