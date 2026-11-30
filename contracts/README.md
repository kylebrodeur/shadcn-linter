# contracts

One file per consuming project, holding the `no-restyle` contracts that project
has settled on. This is the library half of the workflow: rules are authored in
a project where the friction is real, then extracted back here so the next
project starts from them instead of from nothing.

## Shape

```js
// contracts/my-app.js
export const contracts = [
	{ pattern: "^Hero$", allow: ["layout", "typography"] },
	{ pattern: "^LinkCard$", allow: ["w-full"] },
]
```

## Use

```js
import { withContracts } from "shadcn-linter/eslint"
import { contracts } from "shadcn-linter/contracts/my-app"

export default defineConfig([...remFirst, { rules: withContracts(contracts) }])
```

`withContracts` appends to the baseline in `presets/shadcn-contracts.js`; later
entries win for an overlapping pattern, so a project can tighten or loosen one
component without restating the whole policy.

## Adding one

Use the `shadcn-lint` skill's extract-back procedure rather than copying by
hand -- it reads the project's local contracts, writes the file here, and bumps
the tag the project then pins.
