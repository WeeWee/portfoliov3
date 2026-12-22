import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
	server: {
		port: 3000,
	},
	resolve: {
		tsconfigPaths: true,
	},
	// Scan all routes up front so a cold dev start doesn't re-optimize (and reload) mid-navigation.
	optimizeDeps: {
		entries: ["./app/entry.client.tsx", "./app/root.tsx", "./app/routes/**/*.tsx"],
	},
	plugins: [tailwindcss(), reactRouter()],
});
