/**
 * rem-first: keep spacing, sizing, radii and color on the Tailwind v4 theme
 * scale so values stay in rem and layouts stay fluid.
 *
 * Tailwind v4's `--spacing` is rem-based, so banning arbitrary values is what
 * transitively enforces rem. `p-[13px]` is reported with its on-scale
 * replacement (`p-3.25`); `w-[320px]` is reported because a fixed pixel width
 * is the thing fluid layout is trying to avoid.
 *
 * Escape hatches are deliberate and narrow. Wildcards inside brackets
 * (`w-[clamp(*)]`) are undocumented upstream but verified to work -- see
 * test/arbitrary-patterns.test.js, which is what keeps this preset honest if
 * upstream ever changes the matcher.
 *
 * @see https://github.com/shadcn-ui/lint/blob/main/docs/rules/no-arbitrary-values.md
 */

/**
 * Arbitrary values that are fluid by construction, plus the hairline case.
 * A `clamp()` width is the opposite of the fixed pixel width this preset
 * exists to stop, so it is allowed; `w-[320px]` still is not. The `*-[1px]`
 * entry covers hairline borders and dividers, which have no rem equivalent
 * on a fractional-pixel display.
 *
 * @type {string[]}
 */
export const fluidEscapes = [
	"*-[clamp(*)]",
	"*-[min(*)]",
	"*-[max(*)]",
	"*-[calc(*)]",
	"*-[1px]",
]

/**
 * Strict default. No layout allowance: fixed widths and heights are reported.
 * Fluid sizing comes from real utilities -- `w-full`, `max-w-*`, `min-w-*`,
 * percentage and viewport units, container queries -- or from the fluid
 * arbitrary values in `fluidEscapes`.
 *
 * @type {Record<string, unknown>}
 */
export const remFirstRules = {
	"shadcn/no-arbitrary-values": ["error", { allow: fluidEscapes }],
	"shadcn/no-raw-colors": "error",
	"shadcn/no-inline-styles": "error",
	"shadcn/no-unknown-classes": "error",
	"shadcn/require-static-classes": "error",
}

/**
 * Adoption variant. Appearance stays strict; layout values pass. Use when
 * dropping into an existing codebase that is not clean yet, then ratchet to
 * `remFirstRules` once the layout debt is paid.
 *
 * @see https://github.com/shadcn-ui/lint/blob/main/docs/adoption.md
 * @type {Record<string, unknown>}
 */
export const remFirstPragmaticRules = {
	"shadcn/no-arbitrary-values": ["error", { allow: ["layout"] }],
	"shadcn/no-raw-colors": "error",
	"shadcn/no-inline-styles": "error",
	"shadcn/no-unknown-classes": "error",
	"shadcn/require-static-classes": "error",
}
