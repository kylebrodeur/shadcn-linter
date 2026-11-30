import { describe, expect, it } from "vitest"

import { rules } from "../eslint.js"
import { lintFixture } from "./helpers.js"

describe("remFirst against the fixture project", () => {
	it("reports every deliberate violation", async () => {
		const messages = await lintFixture("src/violations.tsx", rules.remFirst)
		const ids = messages.map((m) => m.ruleId)
		expect(ids).toContain("shadcn/no-arbitrary-values")
		expect(ids).toContain("shadcn/no-inline-styles")
		expect(ids).toContain("shadcn/no-restyle")
		expect(messages.length).toBeGreaterThanOrEqual(7)
	})

	it("reports a fixed pixel width -- the rem-first target case", async () => {
		const messages = await lintFixture("src/violations.tsx", rules.remFirst)
		const width = messages.find((m) => m.message.includes("w-[320px]"))
		expect(width).toBeDefined()
		expect(width.ruleId).toBe("shadcn/no-arbitrary-values")
	})

	it("suggests the on-scale replacement rather than only refusing", async () => {
		const messages = await lintFixture("src/violations.tsx", rules.remFirst)
		const padding = messages.find((m) => m.message.includes("p-[13px]"))
		expect(padding.message).toContain("p-3.25")
	})

	it("enforces the CardTitle contract", async () => {
		const messages = await lintFixture("src/violations.tsx", rules.remFirst)
		const title = messages.find((m) => m.message.includes("font-black"))
		expect(title.ruleId).toBe("shadcn/no-restyle")
		expect(title.message).toContain("CardTitle")
	})

	it("passes clean, fluid, on-token markup", async () => {
		const messages = await lintFixture("src/clean.tsx", rules.remFirst)
		expect(messages).toEqual([])
	})
})

describe("remFirstPragmatic", () => {
	it("permits a fixed pixel width that remFirst rejects", async () => {
		const strict = await lintFixture("src/violations.tsx", rules.remFirst)
		const pragmatic = await lintFixture("src/violations.tsx", rules.remFirstPragmatic)
		expect(strict.some((m) => m.message.includes("w-[320px]"))).toBe(true)
		expect(pragmatic.some((m) => m.message.includes("w-[320px]"))).toBe(false)
	})

	it("still rejects off-token padding", async () => {
		const messages = await lintFixture("src/violations.tsx", rules.remFirstPragmatic)
		expect(messages.some((m) => m.message.includes("p-[13px]"))).toBe(true)
	})
})
