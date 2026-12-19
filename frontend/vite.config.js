import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Relative "/api/..." calls from the client are forwarded to the
      // Django backend during development, so no CORS setup is needed.
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
  build: {
    target: "esnext",
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(projectRoot, "index.html"),
        features: resolve(projectRoot, "features.html"),
        howItWorks: resolve(projectRoot, "how-it-works.html"),
        codeSmellDetector: resolve(projectRoot, "code-smell-detector.html"),
        pythonRepositoryAnalyzer: resolve(projectRoot, "python-repository-analyzer.html"),
        about: resolve(projectRoot, "about.html"),
        contact: resolve(projectRoot, "contact.html"),
      },
    },
  },
});
