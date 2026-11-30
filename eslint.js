/**
 * ESLint flat-config presets for @shadcn/lint.
 *
 * Requires ESLint >= 9.30 and @typescript-eslint/parser >= 8.40, per
 * @shadcn/lint's own peer requirements.
 *
 * Two ways to consume:
 *
 *   // Standalone -- brings its own parser block.
 *   import { remFirst } from "shadcn-linter/eslint"
 *   export default defineConfig([...remFirst])
 *
 *   // Merge into a block your framework already configured.
 *   import { rules, shadcnPlugin } from "shadcn-linter/eslint"
 *   export default defineConfig([
 *     { files: ["**\/*.tsx"], plugins: { shadcn: shadcnPlugin }, rules: rules.remFirst },
 *   ])
 *
 * @see https://github.com/shadcn-ui/lint/blob/main/README.md#eslint
 */
import { plugin as shadcnPlugin } from "@shadcn/lint"
import tsParser from "@typescript-eslint/parser"

import { remFirstPragmaticRules, remFirstRules } from "./presets/rem-first.js"
import { asWarnings } from "./presets/severity.js"
import { shadcnContractsRules, withContracts } from "./presets/shadcn-contracts.js"

export { asWarnings, shadcnPlugin, withContracts }

const DEFAULT_FILES = ["**/*.{js,jsx,ts,tsx}"]

/**
 * Raw rule objects, for merging into a config block you already own.
 * @type {{ remFirst: Record<string, unknown>, remFirstPragmatic: Record<string, unknown>, shadcnContracts: Record<string, unknown> }}
 */
export const rules = {
	remFirst: { ...remFirstRules, ...shadcnContractsRules },
	remFirstPragmatic: { ...remFirstPragmaticRules, ...shadcnContractsRules },
	shadcnContracts: shadcnContractsRules,
}

/**
 * Wrap a rules object in a self-contained flat-config block.
 *
 * @param {Record<string, unknown>} ruleSet rules to apply
 * @param {{ files?: string[], settings?: Record<string, unknown> }} [options]
 * @returns {Array<Record<string, unknown>>} flat config array
 */
export function block(ruleSet, options = {}) {
	const { files = DEFAULT_FILES, settings } = options
	const entry = {
		files,
		languageOptions: {
			parser: tsParser,
			parserOptions: { ecmaFeatures: { jsx: true } },
		},
		plugins: { shadcn: shadcnPlugin },
		rules: ruleSet,
	}
	// Add settings only when given, so an absent option never reaches the config.
	if (settings) entry.settings = settings
	return [entry]
}

/**
 * Turn off the rules a component wrapper must be allowed to break. Wrappers
 * define the scale everyone else consumes, so they are exempt from it.
 *
 * The glob is NOT guessable. Derive it from the project's `components.json`
 * `aliases.ui` resolved through its tsconfig paths: a Vite project puts
 * wrappers at `src/components/ui`, a Next app at `components/ui`. Getting this
 * wrong fails silently -- the exemption matches nothing and the project's own
 * Button is reported for arbitrary values it legitimately needs.
 *
 * @param {string} glob directory glob for the wrappers, e.g. "src/components/ui/**\/*.{ts,tsx}"
 * @returns {Array<Record<string, unknown>>} a flat config block
 */
export function exemptWrappers(glob) {
	return [
		{
			files: [glob],
			rules: {
				"shadcn/no-arbitrary-values": "off",
				"shadcn/no-restyle": "off",
			},
		},
	]
}

/** Strict rem-first policy plus component ownership contracts. */
export const remFirst = block(rules.remFirst)

/** Adoption variant: appearance strict, layout values allowed. */
export const remFirstPragmatic = block(rules.remFirstPragmatic)

/** Component ownership contracts only, no rem policy. */
export const shadcnContracts = block(rules.shadcnContracts)
