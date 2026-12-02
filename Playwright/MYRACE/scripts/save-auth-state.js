const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("@playwright/test");
require("dotenv").config();

async function saveAuthState() {
  const baseURL = process.env.BASE_URL;
  if (!baseURL) {
    throw new Error("Set BASE_URL before saving authenticated state.");
  }

  const statePath = path.resolve(
    process.env.STORAGE_STATE_PATH || "playwright/.auth/myrace-admin.json",
  );
  const sessionStoragePath = path.resolve(
    process.env.SESSION_STORAGE_PATH ||
      statePath.replace(/\.json$/i, ".session.json"),
  );
  const browser = await chromium.launch({ headless: false });

  try {
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();
    const signInURL = new URL(
      "/sign-in?returnUrl=%2Foverview",
      baseURL,
    ).toString();

    await page.goto(signInURL);
    console.log("Sign in in the opened browser, then wait for the dashboard.");
    await page.waitForURL((url) => url.pathname === "/overview", {
      timeout: 10 * 60 * 1000,
    });
    await page.getByText("Dashboard", { exact: true }).waitFor({
      state: "visible",
      timeout: 30000,
    });

    const sessionStorage = await page.evaluate(() => ({
      origin: window.location.origin,
      entries: Object.fromEntries(
        Array.from({ length: window.sessionStorage.length }, (_, index) => {
          const key = window.sessionStorage.key(index);
          return [key, key === null ? "" : window.sessionStorage.getItem(key) ?? ""];
        }),
      ),
    }));

    fs.mkdirSync(path.dirname(statePath), { recursive: true });
    fs.mkdirSync(path.dirname(sessionStoragePath), { recursive: true });
    await context.storageState({ path: statePath });
    fs.writeFileSync(
      sessionStoragePath,
      JSON.stringify(sessionStorage, null, 2),
      { mode: 0o600 },
    );

    console.log(
      `Saved local browser state and ${Object.keys(sessionStorage.entries).length} session-storage entries.`,
    );
  } finally {
    await browser.close();
  }
}

saveAuthState().catch((error) => {
  console.error("Could not save authenticated state:", error.message);
  process.exitCode = 1;
});
