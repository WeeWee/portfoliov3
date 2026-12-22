import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	globalIgnores(["build/", ".cache/", ".react-router/"]),

	// Base config
	js.configs.recommended,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
	},

	// React
	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		extends: [
			react.configs.flat.recommended,
			react.configs.flat["jsx-runtime"],
			reactHooks.configs.flat.recommended,
			jsxA11y.flatConfigs.recommended,
		],
		settings: {
			react: { version: "detect" },
			formComponents: ["Form"],
			linkComponents: [
				{ name: "Link", linkAttribute: "to" },
				{ name: "NavLink", linkAttribute: "to" },
			],
		},
	},

	// TypeScript
	{
		files: ["**/*.{ts,tsx}"],
		extends: [
			tseslint.configs.recommended,
			importPlugin.flatConfigs.recommended,
			importPlugin.flatConfigs.typescript,
		],
		settings: {
			"import/internal-regex": "^~/",
			"import/resolver": {
				typescript: { alwaysTryTypes: true },
			},
		},
	},
]);
