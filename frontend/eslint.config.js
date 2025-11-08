import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import importSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	globalIgnores(["dist"]),
	{
		files: ["**/*.{ts,tsx,js,jsx}"],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs["recommended-latest"],
			reactRefresh.configs.vite,
		],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
		plugins: {
			"simple-import-sort": importSort,
			"@stylistic": stylistic,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			"react-refresh/only-export-components": "warn",
			...stylistic.configs.recommended.rules,
			"@stylistic/quotes": ["error", "double", { allowTemplateLiterals: "always" }],
			"@stylistic/no-tabs": ["error", { allowIndentationTabs: true }],
			"@stylistic/indent": ["error", "tab"],
			"@stylistic/indent-binary-ops": ["error", "tab"],
			"@stylistic/jsx-indent-props": ["error", "tab"],
			"@stylistic/semi": ["error", "always", { omitLastInOneLineBlock: true }],
			"@stylistic/max-len": ["error", { code: 120, tabWidth: 4, ignoreComments: true }],
			"@stylistic/member-delimiter-style": ["error"],
			"simple-import-sort/imports": [
				"error", {
					groups: [
						["^\\u0000"],
						["^react$", "^@?\\w"],
						["~", "^", "^"],
						["^\\../"],
						["^\\./"],
						["^.+\\.(types|styles|module.css|module.scss)$"],
						["^.+\\.(gif|png|svg|jpg)$"],
					],
				},
			],
		},
	},
]);
