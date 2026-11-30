/**
 * shadcn-contracts: who owns which styles.
 *
 * Contracts match the *wrapper* component names the project exports from its
 * shadcn component directory (resolved through `components.json`). The linter
 * does not know or care whether Base UI or Radix sits underneath -- this
 * preset is identical either way. Base-vs-Radix is a migration concern; see
 * the `migrate-radix-to-base` skill.
 *
 * @see https://github.com/shadcn-ui/lint/blob/main/docs/rules/no-restyle.md
 */

/**
 * Baseline ownership policy. Components own their padding, radius, typography
 * and color; the page owns placement. Callers may position a component and
 * make it fill its container, nothing more.
 *
 * @type {Record<string, unknown>}
 */
export const shadcnContractsRules = {
	"shadcn/no-restyle": [
		"error",
		{
			allow: ["layout"],
			contracts: [
				// Buttons own size and shape. Callers get placement and full width.
				{ pattern: "^Button$", allow: ["w-full", "m*-*", "col-*", "row-*"] },
				// Card parts: titles may scale text but not change face or weight.
				{ pattern: "^CardTitle$", allow: ["layout", "typography"], deny: ["font-*"] },
				{ pattern: "^CardContent$", allow: ["layout", "spacing"] },
				// Inputs and form controls own their own box entirely.
				{ pattern: "^(Input|Textarea|Select|Checkbox|Switch)$", allow: ["w-full", "m*-*"] },
			],
		},
	],
}

/**
 * Merge project-specific contracts onto the baseline. Later entries win for
 * an overlapping pattern, so a project can tighten or loosen a component
 * without restating the whole policy.
 *
 * @param {Array<Record<string, unknown>>} contracts project contract entries
 * @returns {Record<string, unknown>} rules object for a preset spread
 */
export function withContracts(contracts) {
	const [severity, options] = shadcnContractsRules["shadcn/no-restyle"]
	return {
		"shadcn/no-restyle": [
			severity,
			{ ...options, contracts: [...options.contracts, ...contracts] },
		],
	}
}
