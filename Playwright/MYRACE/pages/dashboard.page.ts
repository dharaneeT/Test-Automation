import type { Locator, Page } from "@playwright/test";

export class DashboardPage {
  readonly greeting: Locator;
  readonly navigationEvents: Locator;
  readonly metricLabels: Locator[];
  readonly registrationChart: Locator;
  readonly retailCorporateChart: Locator;

  constructor(private readonly page: Page) {
    this.greeting = page
      .getByText(/^Good (morning|afternoon|evening)\b/)
      .first();
    this.navigationEvents = page
      .getByRole("link", { name: /^Events\b/ })
      .first();
    this.metricLabels = [
      page.getByText(/Today['’]s registrations/).first(),
      page.getByText(/Till-date registrations/).first(),
      page.getByText(/Average per day/).first(),
      page.getByText(/Revenue collected/).first(),
      page.getByText(/Capacity filled/).first(),
    ];
    this.registrationChart = page
      .getByText(/Registrations over time/)
      .first();
    this.retailCorporateChart = page
      .getByText(/Retail and corporate/)
      .first();
  }

  async goto(): Promise<void> {
    await this.page.goto("/overview");
  }
}
