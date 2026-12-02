import type { Locator, Page } from "@playwright/test";

function statusTab(page: Page, status: string): Locator {
  return page.getByRole("tab", {
    name: new RegExp(`^${status}(?:\\s|$)`),
  });
}

export class EventsPage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly stateFilter: Locator;
  readonly raceDayFilter: Locator;
  readonly statusLabels: Locator[];

  private readonly statuses = [
    "All",
    "Draft",
    "Test",
    "Published",
    "Registration open",
    "Registration closed",
    "Live",
    "Completed",
  ];

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { name: "Events", exact: true });
    this.searchInput = page.getByRole("searchbox", { name: "Search events" });
    this.stateFilter = page.getByRole("combobox", { name: "State" });
    this.raceDayFilter = page.getByRole("combobox", { name: "Race day" });
    this.statusLabels = this.statuses.map((status) =>
      statusTab(page, status),
    );
  }

  async goto(): Promise<void> {
    await this.page.goto("/events");
  }

  async searchEvents(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async selectStatus(status: string): Promise<void> {
    await statusTab(this.page, status).click();
  }
}
