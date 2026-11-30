import { ESLint } from "eslint"

import { block } from "../eslint.js"

/** Absolute path to the fixture project the linter reads for theme and components. */
export const FIXTURE_CWD = new URL("./fixtures/project/", import.meta.url).pathname

/**
 * Lint a fixture file with a rules object and return the reported rule ids.
 *
 * @param {string} file path relative to the fixture project
 * @param {Record<string, unknown>} rules rules to apply
 * @returns {Promise<Array<{ line: number, ruleId: string, message: string }>>}
 */
export async function lintFixture(file, rules) {
	const eslint = new ESLint({
		cwd: FIXTURE_CWD,
		overrideConfigFile: true,
		overrideConfig: block(rules),
	})
	const [result] = await eslint.lintFiles([file])
	return result.messages.map((m) => ({ line: m.line, ruleId: m.ruleId, message: m.message }))
}

/**
 * Lint a source string and return the class names the linter reported.
 *
 * @param {string} source tsx source
 * @param {Record<string, unknown>} rules rules to apply
 * @returns {Promise<string[]>} reported class names, in report order
 */
export async function reportedClasses(source, rules) {
	const eslint = new ESLint({
		cwd: FIXTURE_CWD,
		overrideConfigFile: true,
		overrideConfig: block(rules),
	})
	const [result] = await eslint.lintText(source, { filePath: `${FIXTURE_CWD}src/inline.tsx` })
	return result.messages.map((m) => m.message.match(/"([^"]+)"/)?.[1] ?? m.message)
}
