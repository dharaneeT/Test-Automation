import { Page } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async navigate(path: string = "/", retries = 2) {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        await this.page.goto(path, { waitUntil: "domcontentloaded" });
        return;
      } catch (error) {
        lastError = error;
        const message = error instanceof Error ? error.message : String(error);
        const transient =
          message.includes("ERR_CONNECTION_TIMED_OUT") ||
          message.includes("ERR_CONNECTION_RESET") ||
          message.includes("ERR_CONNECTION_CLOSED") ||
          message.includes("ERR_NETWORK_CHANGED") ||
          message.includes("ERR_ABORTED") ||
          message.includes("ERR_TIMED_OUT") ||
          message.includes("ERR_NAME_NOT_RESOLVED");
        if (!transient || attempt === retries) {
          throw error;
        }
        await this.page.waitForTimeout(1000);
      }
    }
    throw lastError;
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
