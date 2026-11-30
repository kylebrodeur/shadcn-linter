import { execFile } from "node:child_process"
import { existsSync } from "node:fs"
import { promisify } from "node:util"

import { describe, expect, it } from "vitest"

import { FIXTURE_CWD } from "./helpers.js"

const run = promisify(execFile)

/** Resolved binary, because vitest does not put node_modules/.bin on PATH. */
const OXLINT = new URL("../node_modules/.bin/oxlint", import.meta.url).pathname

// Oxlint's JS plugin API is alpha upstream. This is a smoke test: it proves the
// preset loads through a module config and that Oxlint agrees with ESLint,
// without re-asserting per-rule behaviour already covered on the ESLint side.

/**
 * Run oxlint against the fixture.
 *
 * @param {string} file fixture-relative file to lint
 * @returns {Promise<{ stdout: string, code: number }>} output and exit code
 */
async function oxlint(file) {
	try {
		const { stdout } = await run(OXLINT, ["--config", "oxlint.fixture.ts", file], {
			cwd: FIXTURE_CWD,
		})
		return { stdout, code: 0 }
	} catch (error) {
		// A non-zero exit means diagnostics were reported, which is expected for
		// the violations fixture. A spawn failure is a real error -- rethrow it
		// rather than letting empty output satisfy a negative assertion.
		if (error.code === "ENOENT") throw error
		return { stdout: error.stdout ?? "", code: error.code ?? 1 }
	}
}

describe("oxlint adapter", () => {
	it("has the oxlint binary the other tests depend on", () => {
		expect(existsSync(OXLINT)).toBe(true)
	})

	it("loads the shared preset from a module config", async () => {
		const { stdout, code } = await oxlint("src/violations.tsx")
		expect(code).not.toBe(0)
		expect(stdout).toContain("shadcn(no-arbitrary-values)")
		expect(stdout).toContain("shadcn(no-restyle)")
	}, 30_000)

	it("reports the same fixed pixel width ESLint reports", async () => {
		const { stdout } = await oxlint("src/violations.tsx")
		expect(stdout).toContain('"w-[320px]"')
	}, 30_000)

	it("passes the clean fixture", async () => {
		// The exit code carries the signal, and no rule may be reported. oxlint
		// prints a "Found 0 warnings and 0 errors." summary in some environments
		// and nothing in others, so the output is not compared to an empty
		// string. The violations test above is what proves the config loaded.
		const { stdout, code } = await oxlint("src/clean.tsx")
		expect(code).toBe(0)
		expect(stdout).not.toContain("shadcn(")
		expect(stdout).not.toMatch(/\b[1-9]\d* (warning|error)s?\b/)
	}, 30_000)
})
