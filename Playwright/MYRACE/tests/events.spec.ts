import { test, expect } from "../fixtures/authenticated-test";
import { EventsPage } from "../pages/events.page";

const storageState = process.env.STORAGE_STATE_PATH;

test.describe("Events", () => {
  test.skip(
    !storageState,
    "Set STORAGE_STATE_PATH to a locally saved, authenticated Playwright state.",
  );

  if (storageState) {
    test.use({ storageState });
  }

  test("EVENTS_001 - displays the event list, status tabs, and filters", async ({
    page,
  }) => {
    const events = new EventsPage(page);
    await events.goto();

    await expect(page).toHaveURL((url) => url.pathname === "/events");
    await expect(events.heading).toBeVisible();
    await expect(events.searchInput).toBeVisible();
    await expect(events.stateFilter).toBeVisible();
    await expect(events.raceDayFilter).toBeVisible();
    for (const statusLabel of events.statusLabels) {
      await expect(statusLabel).toBeVisible();
    }
  });

  test("EVENTS_002 - filters events by name", async ({ page }) => {
    const events = new EventsPage(page);
    await events.goto();
    await events.searchEvents("Test Half Marathon");

    await expect(
      page.getByText("Test Half Marathon-26.10.26", { exact: true }),
    ).toBeVisible();
  });

  test("EVENTS_003 - filters the list to draft events", async ({ page }) => {
    const events = new EventsPage(page);
    await events.goto();
    await events.selectStatus("Draft");

    await expect(
      page.getByRole("tab", { name: /^Draft\b/ }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("cell", { name: "Draft", exact: true }).first(),
    ).toBeVisible();
  });
});
