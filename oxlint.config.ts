import { defineConfig } from "oxlint";

// This repo is not a Tailwind project, so it does not lint itself with
// @shadcn/lint -- there is no theme to check against. This config exists so
// `pnpm lint:self` checks the library's own JavaScript for correctness.
export default defineConfig({
	ignorePatterns: [
		// A deliberate collection of policy violations. Linting it is noise.
		"test/fixtures/**",
		"node_modules/**",
		// Starters, not live configs. oxlint would otherwise try to build them.
		"templates/**",
	],
	categories: {
		correctness: "error",
		suspicious: "warn",
	},
});
