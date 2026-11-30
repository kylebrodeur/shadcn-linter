// Starter Oxlint config for a Tailwind v4 + shadcn project. Keep every
// jsPlugin the project already registers.
import { defineConfig } from "oxlint";
import { exemptWrappers, jsPlugin, rules } from "shadcn-linter/oxlint";

export default defineConfig({
	jsPlugins: [
		// Any plugin the project already registers stays as it is.
		{ name: "my-plugin", specifier: "./path/to/plugin.js" },
		jsPlugin,
	],
	rules: {
		...rules.remFirst,
	},
	// REQUIRED: derive this glob from components.json `aliases.ui`. See the
	// ESLint template -- a wrong glob fails silently.
	overrides: [exemptWrappers("src/components/ui/**/*.{ts,tsx}")],
});
