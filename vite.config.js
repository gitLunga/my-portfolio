import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Netlify serves the site from the domain root. GitHub Pages serves it from
// /my-portfolio/, so its workflow sets VITE_BASE_PATH.
const basePath = process.env.VITE_BASE_PATH || "/";

export default defineConfig(({ isSsrBuild }) => ({
  base: basePath,
  plugins: [react()],
  build: {
    outDir: "build",
    sourcemap: false,
    // The server bundle is only used by scripts/prerender.mjs.
    rollupOptions: isSsrBuild ? { output: { entryFileNames: "[name].mjs" } } : undefined,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
    globals: true,
  },
}));
