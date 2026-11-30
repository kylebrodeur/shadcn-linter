import { describe, expect, it } from "vitest"

import { asWarnings, rules as eslintRules, exemptWrappers as eslintExempt } from "../eslint.js"
import { rules as oxlintRules, jsPlugin, exemptWrappers as oxlintExempt } from "../oxlint.js"
import { fluidEscapes, remFirstPragmaticRules, remFirstRules } from "../presets/rem-first.js"
import { shadcnContractsRules, withContracts } from "../presets/shadcn-contracts.js"

describe("preset shape", () => {
	it("strict rem-first allows only fluid arbitrary values", () => {
		const [severity, options] = remFirstRules["shadcn/no-arbitrary-values"]
		expect(severity).toBe("error")
		expect(options.allow).toEqual(fluidEscapes)
		expect(options.allow).not.toContain("layout")
	})

	it("pragmatic rem-first allows the layout category", () => {
		const [, options] = remFirstPragmaticRules["shadcn/no-arbitrary-values"]
		expect(options.allow).toContain("layout")
	})

	it("every rule id is namespaced to the shadcn plugin", () => {
		for (const id of Object.keys({ ...remFirstRules, ...shadcnContractsRules })) {
			expect(id.startsWith("shadcn/")).toBe(true)
		}
	})
})

describe("withContracts", () => {
	it("appends project contracts after the baseline", () => {
		const merged = withContracts([{ pattern: "^Hero$", allow: ["layout"] }])
		const [, options] = merged["shadcn/no-restyle"]
		const [, baseline] = shadcnContractsRules["shadcn/no-restyle"]
		expect(options.contracts).toHaveLength(baseline.contracts.length + 1)
		expect(options.contracts.at(-1).pattern).toBe("^Hero$")
	})

	it("does not mutate the baseline", () => {
		const [, before] = shadcnContractsRules["shadcn/no-restyle"]
		const count = before.contracts.length
		withContracts([{ pattern: "^Other$" }])
		expect(shadcnContractsRules["shadcn/no-restyle"][1].contracts).toHaveLength(count)
	})
})

describe("asWarnings", () => {
	it("downgrades both string and array rule forms", () => {
		const warned = asWarnings(remFirstRules)
		expect(warned["shadcn/no-raw-colors"]).toBe("warn")
		expect(warned["shadcn/no-arbitrary-values"][0]).toBe("warn")
	})

	it("preserves rule options when downgrading", () => {
		const warned = asWarnings(remFirstRules)
		expect(warned["shadcn/no-arbitrary-values"][1]).toEqual(
			remFirstRules["shadcn/no-arbitrary-values"][1],
		)
	})
})

describe("adapters agree", () => {
	it("expose the same rule ids for each preset", () => {
		for (const name of ["remFirst", "remFirstPragmatic", "shadcnContracts"]) {
			expect(Object.keys(oxlintRules[name]).toSorted()).toEqual(Object.keys(eslintRules[name]).toSorted())
		}
	})

	it("names the plugin oxlint has to load", () => {
		expect(jsPlugin).toBe("@shadcn/lint")
	})
})

describe("exemptWrappers", () => {
	const GLOB = "src/components/ui/**/*.{ts,tsx}"

	it("turns off exactly the rules a wrapper must be allowed to break", () => {
		const [cfgBlock] = eslintExempt(GLOB)
		expect(cfgBlock.rules).toEqual({
			"shadcn/no-arbitrary-values": "off",
			"shadcn/no-restyle": "off",
		})
	})

	it("uses the caller's glob verbatim, never a hardcoded path", () => {
		// A wrong glob fails silently, so the helper must not invent one.
		expect(eslintExempt(GLOB)[0].files).toEqual([GLOB])
		expect(oxlintExempt("components/ui/**/*.tsx").files).toEqual(["components/ui/**/*.tsx"])
	})

	it("turns off the same rules in both adapters", () => {
		expect(oxlintExempt(GLOB).rules).toEqual(eslintExempt(GLOB)[0].rules)
	})
})
