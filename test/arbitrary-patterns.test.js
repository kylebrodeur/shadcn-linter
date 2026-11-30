import { describe, expect, it } from "vitest"

import { fluidEscapes } from "../presets/rem-first.js"
import { reportedClasses } from "./helpers.js"

// The upstream docs describe allow patterns as "an exact class or wildcard
// pattern" and only show wildcards outside brackets (p-*, md:p-*). Wildcards
// INSIDE brackets are undocumented. remFirst depends on them, so these tests
// pin the behaviour: if upstream changes the matcher, this file fails first.

const SOURCE = `export function P() { return (<>
	<div className="h-[1px]" />
	<div className="w-[clamp(20rem,50vw,40rem)]" />
	<div className="w-[320px]" />
	<div className="p-[13px]" />
</>) }`

const arbitrary = (allow) => ({ "shadcn/no-arbitrary-values": ["error", { allow }] })

describe("no-arbitrary-values allow patterns", () => {
	it("reports every arbitrary value with an empty allowlist", async () => {
		const reported = await reportedClasses(SOURCE, arbitrary([]))
		expect(reported).toEqual([
			"h-[1px]",
			"w-[clamp(20rem,50vw,40rem)]",
			"w-[320px]",
			"p-[13px]",
		])
	})

	it("allows an exact arbitrary class", async () => {
		const reported = await reportedClasses(SOURCE, arbitrary(["h-[1px]"]))
		expect(reported).not.toContain("h-[1px]")
		expect(reported).toContain("p-[13px]")
	})

	it("supports wildcards inside brackets -- undocumented upstream", async () => {
		const reported = await reportedClasses(SOURCE, arbitrary(["*-[clamp(*)]", "*-[1px]"]))
		expect(reported).not.toContain("w-[clamp(20rem,50vw,40rem)]")
		expect(reported).not.toContain("h-[1px]")
	})

	it("keeps fixed pixel sizing banned under the fluid escapes", async () => {
		const reported = await reportedClasses(SOURCE, arbitrary(fluidEscapes))
		expect(reported).toContain("w-[320px]")
		expect(reported).toContain("p-[13px]")
		expect(reported).not.toContain("w-[clamp(20rem,50vw,40rem)]")
		expect(reported).not.toContain("h-[1px]")
	})
})
