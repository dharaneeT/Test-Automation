import { test, expect } from "../fixtures/authenticated-test";
import { DashboardPage } from "../pages/dashboard.page";

const storageState = process.env.STORAGE_STATE_PATH;

test.describe("Dashboard", () => {
  test.skip(
    !storageState,
    "Set STORAGE_STATE_PATH to a locally saved, authenticated Playwright state.",
  );

  if (storageState) {
    test.use({ storageState });
  }

  test("DASHBOARD_001 - displays dashboard metrics and charts", async ({
    page,
  }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(page).toHaveURL((url) => url.pathname === "/overview");
    await expect(dashboard.greeting).toBeVisible();
    await expect(dashboard.navigationEvents).toBeVisible();
    for (const metricLabel of dashboard.metricLabels) {
      await expect(metricLabel).toBeVisible();
    }
    await expect(dashboard.registrationChart).toBeVisible();
    await expect(dashboard.retailCorporateChart).toBeVisible();
  });
});
