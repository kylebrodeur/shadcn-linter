/**
 * Severity helpers shared by the ESLint and Oxlint adapters. Kept separate so
 * the Oxlint side never has to import ESLint or the TypeScript parser.
 */

/**
 * Downgrade every rule in a set to "warn". The documented adoption path is to
 * land a preset as warnings, clear the backlog, then promote to errors.
 *
 * @param {Record<string, unknown>} ruleSet rules to downgrade
 * @returns {Record<string, unknown>} the same rules at warn severity
 * @see https://github.com/shadcn-ui/lint/blob/main/docs/adoption.md
 */
export function asWarnings(ruleSet) {
	return Object.fromEntries(
		Object.entries(ruleSet).map(([id, value]) => {
			if (Array.isArray(value)) return [id, ["warn", ...value.slice(1)]]
			return [id, "warn"]
		}),
	)
}
