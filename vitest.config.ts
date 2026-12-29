import path from "node:path";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // Same as the Turbopack rule in next.config.ts: an imported .svg is a React component (D-37).
  plugins: [
    svgr({ include: "**/*.svg", svgrOptions: { exportType: "default" } }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      // server-only throws outside a React Server Components build; tests run in plain Node.
      "server-only": path.resolve(import.meta.dirname, "src/test/empty.ts"),
    },
  },
  test: {
    // Node by default; component tests opt into jsdom with a `@vitest-environment jsdom` comment (D-30).
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
  },
});
