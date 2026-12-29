import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { remarkReadingTime } from "./remark-reading-time.mjs";

export default defineConfig({
	output: "static",
	integrations: [react()],
	vite: {
		plugins: [tailwindcss()],
	},
	redirects: {
		"/blog": "/writing",
		"/blog/test": "/writing/on-making-software-feel-intentional",
		"/blog/test-2": "/writing/human-in-the-loop-architecture",
	},
	markdown: {
		remarkPlugins: [remarkReadingTime],
	},
});
