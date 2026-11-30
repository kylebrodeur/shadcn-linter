# How-To Guides: shadcn-linter

## Adopting Pragmatic Rules for Legacy Projects
Use `remFirstPragmatic` when migrating an existing codebase where fixed dimensions are still being refactored:

```js
import { remFirstPragmatic } from "shadcn-linter/eslint"
```

## Exempting Component Wrappers
When customizing base UI wrappers, exempt them from arbitrary value checks:

```js
import { exemptWrappers } from "shadcn-linter/eslint"

export default [...exemptWrappers("src/components/ui/*.tsx")]
```
