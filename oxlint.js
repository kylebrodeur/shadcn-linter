/**
 * Oxlint presets for @shadcn/lint.
 *
 * Requires Oxlint >= 1.80. Oxlint's JS plugin API is alpha upstream -- pin the
 * oxlint version exactly and expect churn.
 *
 * The shadcn docs show a JSON `.oxlintrc.json`, which cannot import anything.
 * Use a module config instead so these presets compose with the plugins you
 * already register:
 *
 *   import { defineConfig } from "oxlint"
 *   import { jsPlugin, rules } from "shadcn-linter/oxlint"
 *
 *   export default defineConfig({
 *     jsPlugins: [
 *       { name: "my-plugin", specifier: "./path/to/plugin.js" },
 *       jsPlugin,
 *     ],
 *     rules: {
 *       "my-plugin/some-rule": "error",
 *       ...rules.remFirst,
 *     },
 *   })
 *
 * @see https://github.com/shadcn-ui/lint/blob/main/README.md#oxlint
 * @see https://oxc.rs/docs/guide/usage/linter/js-plugins
 */
import { remFirstPragmaticRules, remFirstRules } from "./presets/rem-first.js"
import { asWarnings } from "./presets/severity.js"
import { shadcnContractsRules, withContracts } from "./presets/shadcn-contracts.js"

export { asWarnings, withContracts }

/** Minimum Oxlint version that supports the JS plugin API @shadcn/lint needs. */
export const MIN_OXLINT_VERSION = "1.80.0"

/** The jsPlugins entry for @shadcn/lint. */
export const jsPlugin = "@shadcn/lint"

/**
 * Raw rule objects, for spreading into an existing `rules` block alongside
 * whatever else the project registers.
 * @type {{ remFirst: Record<string, unknown>, remFirstPragmatic: Record<string, unknown>, shadcnContracts: Record<string, unknown> }}
 */
export const rules = {
	remFirst: { ...remFirstRules, ...shadcnContractsRules },
	remFirstPragmatic: { ...remFirstPragmaticRules, ...shadcnContractsRules },
	shadcnContracts: shadcnContractsRules,
}

/**
 * Wrap a rules object in a standalone Oxlint config fragment. Only useful when
 * @shadcn/lint is the sole JS plugin; otherwise spread `rules.*` yourself so
 * you keep control of the `jsPlugins` array.
 *
 * @param {Record<string, unknown>} ruleSet rules to apply
 * @returns {{ jsPlugins: string[], rules: Record<string, unknown> }} config fragment
 */
export function block(ruleSet) {
	return { jsPlugins: [jsPlugin], rules: ruleSet }
}

/**
 * Oxlint override turning off the rules a component wrapper must be allowed to
 * break. Derive the glob from `components.json` `aliases.ui` resolved through
 * tsconfig paths -- see the ESLint adapter's note; a wrong glob fails silently.
 *
 * @param {string} glob directory glob for the wrappers
 * @returns {{ files: string[], rules: Record<string, string> }} an overrides entry
 */
export function exemptWrappers(glob) {
	return {
		files: [glob],
		rules: {
			"shadcn/no-arbitrary-values": "off",
			"shadcn/no-restyle": "off",
		},
	}
}

/** Strict rem-first policy plus component ownership contracts. */
export const remFirst = block(rules.remFirst)

/** Adoption variant: appearance strict, layout values allowed. */
export const remFirstPragmatic = block(rules.remFirstPragmatic)

/** Component ownership contracts only, no rem policy. */
export const shadcnContracts = block(rules.shadcnContracts)
