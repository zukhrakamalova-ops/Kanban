import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	server: {
		host: "127.0.0.1",
		port: 80,
		allowedHosts: ["127.0.0.1:8000"],
	},
	plugins: [
		react({
			babel: {
				plugins: [["babel-plugin-react-compiler"]],
			},
		}),
	],
	resolve: {
		alias: {
			"~app": path.resolve(__dirname, "./src/1_app"),
			"~processes": path.resolve(__dirname, "./src/2_processes"),
			"~pages": path.resolve(__dirname, "./src/3_pages"),
			"~widgets": path.resolve(__dirname, "./src/4_widgets"),
			"~features": path.resolve(__dirname, "./src/5_features"),
			"~entities": path.resolve(__dirname, "./src/6_entities"),
			"~shared": path.resolve(__dirname, "./src/7_shared"),
		},
	},
});
