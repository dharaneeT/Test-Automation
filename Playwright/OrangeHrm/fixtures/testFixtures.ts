import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { DashboardPage } from "../pages/dashboardPage";
import { LeavePage } from "../pages/leavePage";
import { AdminPage } from "../pages/adminPage";
import { PimPage } from "../pages/pimPage";
import { TimePage } from "../pages/timePage";
import { MyInfoPage } from "../pages/myInfoPage";

type AppFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  leavePage: LeavePage;
  adminPage: AdminPage;
  pimPage: PimPage;
  timePage: TimePage;
  myInfoPage: MyInfoPage;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  leavePage: async ({ page }, use) => {
    const leavePage = new LeavePage(page);
    await use(leavePage);
  },

  adminPage: async ({ page }, use) => {
    const adminPage = new AdminPage(page);
    await use(adminPage);
  },

  pimPage: async ({ page }, use) => {
    const pimPage = new PimPage(page);
    await use(pimPage);
  },

  timePage: async ({ page }, use) => {
    const timePage = new TimePage(page);
    await use(timePage);
  },

  myInfoPage: async ({ page }, use) => {
    const myInfoPage = new MyInfoPage(page);
    await use(myInfoPage);
  },
});
export { expect };
