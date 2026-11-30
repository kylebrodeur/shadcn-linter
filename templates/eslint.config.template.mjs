// Starter ESLint config for a Tailwind v4 + shadcn project.
// Merge into the project's existing config; do not replace it.
import { defineConfig } from "eslint/config"
import { exemptWrappers, remFirst } from "shadcn-linter/eslint"

export default defineConfig([
	...remFirst,
	// REQUIRED: derive this glob from components.json `aliases.ui` resolved
	// through the project's tsconfig paths. Vite puts wrappers at
	// src/components/ui; a Next app at components/ui. A wrong glob matches
	// nothing and the project's own Button gets reported for arbitrary values
	// it legitimately needs.
	...exemptWrappers("src/components/ui/**/*.{ts,tsx}"),
])
