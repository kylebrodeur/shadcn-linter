# Quickstart: shadcn-linter

Add `shadcn-linter` as a development dependency:

```bash
pnpm add -D @shadcn/lint github:kylebrodeur/shadcn-linter#v0.1.5
```

## ESLint Setup
In `eslint.config.mjs`:
```js
import { defineConfig } from "eslint/config"
import { remFirst } from "shadcn-linter/eslint"

export default defineConfig([...remFirst])
```

## Oxlint Setup
In `oxlint.config.ts`:
```ts
import { defineConfig } from "oxlint"
import { jsPlugin, rules } from "shadcn-linter/oxlint"

export default defineConfig({
  jsPlugins: [jsPlugin],
  rules: { ...rules.remFirst },
})
```
