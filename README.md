# shadcn-linter

Shared [`@shadcn/lint`](https://github.com/shadcn-ui/lint) policy for Tailwind v4
projects. Rem-first, fluid, and identical under ESLint and Oxlint.

`@shadcn/lint` supplies the rules. This repo supplies the **policy** -- what is
allowed, on which component, with what wording -- so the answer is decided once
and reused, instead of re-derived per project.

## Install

```bash
pnpm add -D @shadcn/lint github:kylebrodeur/shadcn-linter#v0.1.5
```

Git dependency, pinned by tag. No npm publish, no build step: the
package is plain ESM with JSDoc and is consumed exactly as it sits in the repo.

## Use

ESLint (`eslint.config.mjs`):

```js
import { defineConfig } from "eslint/config"
import { remFirst } from "shadcn-linter/eslint"

export default defineConfig([...remFirst])
```

Oxlint (`oxlint.config.ts`) -- note a module config, not `.oxlintrc.json`,
because JSON cannot import a preset:

```ts
import { defineConfig } from "oxlint";
import { jsPlugin, rules } from "shadcn-linter/oxlint";

export default defineConfig({
	jsPlugins: [
		// Any plugin the project already registers stays as it is.
		{ name: "my-plugin", specifier: "./path/to/plugin.js" },
		jsPlugin,
	],
	rules: { ...rules.remFirst },
});
```

Starters for both live in `templates/` as `*.template.*` files -- so Oxlint, which auto-discovers nested `oxlint.config.ts`, does not try to build them as live configs. Keep every plugin the project already
registers -- these presets sit alongside them, they do not replace them.

## Presets

| Export | Policy |
| --- | --- |
| `remFirst` | Strict. Arbitrary values banned, so sizing stays on the rem scale. Fluid arbitrary values (`clamp`, `min`, `max`, `calc`) and `1px` hairlines are allowed; `w-[320px]` is not. Includes the component contracts. |
| `remFirstPragmatic` | Adoption variant. Appearance stays strict; the `layout` category passes, so fixed widths and margins are legal. |
| `shadcnContracts` | Component ownership contracts only, no rem policy. |
| `rules.*` | The same three as raw rule objects, for merging into a config block you already own. |
| `asWarnings(rules.remFirst)` | Every rule at `warn`, for the documented adoption ratchet. |
| `withContracts([...])` | Append project contracts to the baseline. |
| `exemptWrappers(glob)` | Turn off `no-arbitrary-values` and `no-restyle` for the component directory. **Derive the glob from `components.json` `aliases.ui`** -- Vite puts wrappers at `src/components/ui`, Next at `components/ui`. A wrong glob matches nothing, fails silently, and the project's own stock Button gets reported for arbitrary values it legitimately needs. |

Tailwind v4's `--spacing` is rem-based, so banning arbitrary values is what
transitively enforces rem. The linter suggests the on-scale replacement rather
than only refusing: `p-[13px]` reports with `p-3.25`.

## Contracts library

`contracts/` holds one file per project. Rules get authored where the friction
is real, then extracted back here so the next project starts from them. See
`contracts/README.md` and the `shadcn-lint` skill.

## The skill

`skills/shadcn-lint/` has two procedures: set a project up (install and register
only, enabling no rule policy), and extract a project's settled contracts back
into `contracts/`. Install it for Claude Code by symlink:

```bash
ln -s "$PWD/skills/shadcn-lint" ~/.claude/skills/shadcn-lint
```

`~/.claude/skills/` hot-loads, so no restart is needed.

## Provenance and versions

| | |
| --- | --- |
| Rule engine | [`@shadcn/lint`](https://github.com/shadcn-ui/lint) `>=0.1.1`, tested on 0.1.1 and 0.1.5 |
| Upstream docs | https://github.com/shadcn-ui/lint/blob/main/docs/README.md |
| Node | >= 20.19 |
| ESLint | >= 9.30, with `@typescript-eslint/parser` >= 8.40 |
| Oxlint | `1.80.0` pinned -- its JS plugin API is **alpha** |
| Tailwind | v4 only. A v3 project has no theme for the linter to read. |
| Scope | A shared lint policy for Tailwind v4 + shadcn projects. |

`@shadcn/lint` releases roughly daily. pnpm's `minimumReleaseAge` policy will
hold you a day behind `latest`, which is the point of the policy; the peer range
is deliberately wide (`>=0.1.1`) so it never fights that and the Oxlint JS plugin API it rides
on is alpha. Pin both exactly and expect churn.

## Tests

```bash
pnpm test
```

Git hooks are installed with `pnpm hooks:install`, deliberately not from a
`prepare` script: `prepare` also runs when a **consumer** installs this as a git
dependency, where husky is not present, and pnpm blocks it -- which makes the
package fail to resolve.

`test/fixtures/project/` is a minimal Tailwind v4 shadcn project -- a theme,
`components.json`, and Button/Card wrappers -- with one file of deliberate
violations and one that is clean. Both linters run against it.

`test/arbitrary-patterns.test.js` pins behaviour the upstream docs do not
describe: wildcards **inside** brackets (`*-[clamp(*)]`) work in an `allow`
list. `remFirst` depends on that, so if upstream changes the matcher, that file
fails first.

## Family

This repo is a member of the AI Engineering Control Plane (AI ECP) family:
independent, single-purpose tools with their own histories and release cadences.

- [ecp-toolkit](https://github.com/kylebrodeur/ecp-toolkit) (the `ecp` control-plane CLI)
- [repo-guards](https://github.com/kylebrodeur/repo-guards) (the `guv` repo-discipline gates)
- [actions-runner](https://github.com/kylebrodeur/actions-runner) (the `arun` agent-pipeline runner)
- [agent-workspace](https://github.com/kylebrodeur/agent-workspace-kit) (the `teamctl` launcher)
- [docs-policy](https://github.com/kylebrodeur/docs-policy-kit) (the `docpol` documentation policy engine)
- [op-safe](https://github.com/kylebrodeur/op-safe) (secrets reference resolution)
- [anti-slop](https://github.com/kylebrodeur/anti-slop-kit) (neutral lint policy)
- [omp-rpc-cli](https://github.com/kylebrodeur/omp-rpc-cli) (persistent agent sessions over RPC)
- [jev-toolkit](https://github.com/kylebrodeur/jev-toolkit) (confidence-gated decision routing)

