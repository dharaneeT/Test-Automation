import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

type AppFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});
export { expect };
