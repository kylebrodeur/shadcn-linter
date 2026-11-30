---
name: shadcn-lint
description: Sets up @shadcn/lint in a Tailwind v4 project using the shared shadcn-linter policy library, and extracts a project's settled no-restyle contracts back into that library. Use when asked to add design-system linting, enforce rem-first or fluid sizing, wire up shadcn lint rules, or save a project's lint contracts for reuse.
---

# shadcn-linter

Two procedures over one shared library. The library is consumed as a git dependency: `pnpm add -D github:kylebrodeur/shadcn-linter#v<tag>`.

Read the upstream docs before changing rule policy. They are the source of
truth for rule options; this skill only covers wiring and the extract-back
convention.

- Rules and shared options: https://github.com/shadcn-ui/lint/blob/main/docs/rules.md
- Discovery and settings: https://github.com/shadcn-ui/lint/blob/main/docs/how-it-works.md
- Adoption ratchet: https://github.com/shadcn-ui/lint/blob/main/docs/adoption.md

## Procedure 1: set up a project

Follow the upstream setup contract: **install and register only. Enable no new
rules.** Choosing what is allowed is the user's call, not yours.

0. **If the project does not exist yet**, scaffold it non-interactively.
   `shadcn init` prompts for a preset and will hang an agent otherwise:
   `npx shadcn@latest init --template vite --base base --preset nova -y --no-monorepo`.
   Preset names are bare (`nova`, `vega`, `lyra`, ...), never `base-nova`; the
   library comes from `--base`. The default is Base UI.
1. **Preflight.** Confirm Tailwind v4 (`grep tailwindcss package.json`) and
   Node >= 20.19. If the project is on Tailwind v3, stop and say so -- the
   linter reads a v4 theme and there is nothing to check without one.
2. **Read the project.** Use `components.json` for the component directory,
   aliases and style. Detect the package manager from the lockfile and use it
   for every install. Detect whether the project lints with ESLint, Oxlint, or
   both.
3. **Install, and let the supply-chain policy pick the version.**
   `pnpm add -D @shadcn/lint github:kylebrodeur/shadcn-linter#v<latest tag>`.
   pnpm here enforces a `minimumReleaseAge` policy: packages published inside
   the cutoff are rejected, so `pnpm add` resolves the newest version old
   enough to pass rather than the newest that exists. That is correct and
   deliberate -- do not pin past it. `@shadcn/lint` releases roughly daily, so
   the resolved version will often trail `latest` by a day.
   If an install fails with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`, the
   lockfile holds a too-new entry: run `pnpm clean --lockfile` then
   `pnpm install`. Never relax the policy to get past it.
   For ESLint also ensure `eslint >= 9.30` and `@typescript-eslint/parser`.
   For Oxlint ensure `oxlint >= 1.80`, pinned exactly.
4. **Register, do not replace.** Add the plugin to the existing config.
   Preserve every existing plugin, parser, ignore and script -- in particular
   any other plugin group, whose `jsPlugins` entry stays untouched.
   Start from `templates/eslint.config.template.mjs` or `templates/oxlint.config.template.ts`,
   but merge them in; never overwrite a config that already has content.
5. **Exempt the component directory, with a glob you derived.** Use
   `exemptWrappers(glob)` from either adapter. Read `components.json`
   `aliases.ui` and resolve it through the project's tsconfig paths -- a Vite
   project puts wrappers at `src/components/ui`, a Next app at
   `components/ui`. Never hardcode it. A wrong glob matches nothing, fails
   silently, and the project's own stock Button is reported for the arbitrary
   values it legitimately needs (`color-mix(...)`, `text-[0.8rem]`).
6. **Verify and hand off.** Run the project's lint command. Separate
   configuration errors from findings. Report what was installed, which files
   changed, how to run lint, and that no rule policy was chosen for them --
   point at `presets/` and the upstream rules doc.

If the project is mid-adoption and the strict preset floods, use
`asWarnings(rules.remFirst)` rather than weakening the preset. Warnings first,
promote to errors once the backlog clears.

## Procedure 2: extract contracts back into the library

Run this when a project has settled on contracts worth reusing. Rules get
authored where the friction is real; the library is where they go to be
reused.

1. Read the project's `no-restyle` contracts out of its lint config.
2. Drop anything already covered by the baseline in
   `presets/shadcn-contracts.js` -- only genuinely new or divergent entries
   move.
3. Write `contracts/<project>.js` in the library, exporting a `contracts`
   array. Keep the project's own wording in any `message` override; that text
   is the point of the rule.
4. Add a test fixture under `test/fixtures/` covering one class the new
   contract allows and one it reports, and run `pnpm test`.
5. Commit, bump the version, tag it, push the tag.
6. Repoint the project at the new tag and re-run its lint to confirm nothing
   moved.

Never edit a contract in the library to make one project pass. If two projects
disagree, they get two files.

## Constraints

- pnpm, explicitly. No bare npm in a project that has a pnpm lockfile.
- The library is plain ESM JavaScript with JSDoc and no build step. A git
  dependency is installed as-is; anything needing compilation will not work.
- No emoji anywhere in config, messages or docs.
- Contracts match the project's shadcn wrapper names, resolved through
  `components.json`. The linter has no view of whether Base UI or Radix is
  underneath, so a contract is identical either way.
