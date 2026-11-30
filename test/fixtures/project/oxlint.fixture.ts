import { defineConfig } from "oxlint";
import { jsPlugin, rules } from "shadcn-linter/oxlint";

export default defineConfig({
	jsPlugins: [jsPlugin],
	rules: { ...rules.remFirst },
});
