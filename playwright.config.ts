import { defineConfig } from "@playwright/test";

const baseURL = process.env.TEST_URL ?? "http://127.0.0.1:3127";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL, channel: process.env.BROWSER_CHANNEL || "chrome",
    reducedMotion: "reduce", colorScheme: "light",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3127",
    url: baseURL, reuseExistingServer: true,
  },
});
