import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",

  timeout: 60_000,

  expect: {
    timeout: 10_000,
  },

  fullyParallel: false,

  retries: 1,

  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],

  use: {
    baseURL:
      process.env.BASE_URL || "https://opensource-demo.orangehrmlive.com",

    browserName: "chromium",

    headless: true,

    navigationTimeout: 45_000,
    actionTimeout: 15_000,

    screenshot: "only-on-failure",

    trace: "on-first-retry",

    video: "retain-on-failure",
  },
});
