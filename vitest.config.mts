import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    environmentMatchGlobs: [
      ["src/components/**/*.test.{ts,tsx}", "jsdom"],
      ["src/app/**/*.test.{ts,tsx}", "jsdom"],
    ],
    globals: true,
    setupFiles: [],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
