import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",

  timeout: 30_000,

  expect: {
    timeout: 5_000,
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

    screenshot: "only-on-failure",

    trace: "on-first-retry",

    video: "retain-on-failure",
  },
});
