import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 60000,
  globalSetup: "./tests/server.ts",
  use: {
    baseURL: "http://127.0.0.1:3212",
    channel: process.env.PW_CHANNEL || "chrome",
  },
});
