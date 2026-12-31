import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/servidor.js"],
    testTimeout: 15_000,
    expect: { requireAssertions: true },
  },
});
