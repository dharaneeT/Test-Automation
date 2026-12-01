import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM Dashboard Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );

    await expect(dashboardPage.dashboardHeading).toBeVisible({
      timeout: 20_000,
    });
  });

  test("TC_DB_001 - Verify dashboard page is displayed", async ({
    page,
    dashboardPage,
  }) => {
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.dashboardHeading).toBeVisible();
  });

  test("TC_DB_002 - Verify quick launch items are displayed", async ({
    dashboardPage,
  }) => {
    await expect(dashboardPage.assignLeave).toBeVisible();
    await expect(dashboardPage.leaveList).toBeVisible();
    await expect(dashboardPage.timeSheet).toBeVisible();
    await expect(dashboardPage.applyLeave).toBeVisible();
    await expect(dashboardPage.myLeave).toBeVisible();
    await expect(dashboardPage.myTimesheet).toBeVisible();
  });

  test("TC_DB_003 - Verify attendance card is displayed", async ({
    dashboardPage,
  }) => {
    await expect(dashboardPage.Attendence).toBeVisible();
  });

  test("TC_DB_004 - Verify self review action is displayed", async ({
    dashboardPage,
  }) => {
    await expect(dashboardPage.selfReview).toBeVisible();
  });

  test("TC_DB_005 - Verify copyright link is displayed", async ({
    dashboardPage,
  }) => {
    await expect(dashboardPage.copyRightLnk).toBeVisible();
  });

  test("TC_DB_006 - Navigate to Assign Leave", async ({
    page,
    dashboardPage,
  }) => {
    await dashboardPage.clickAssignLeave();
    await expect(page).toHaveURL(/leave\/assignLeave/);
  });

  test("TC_DB_007 - Navigate to Leave List", async ({ page, dashboardPage }) => {
    await dashboardPage.clickLeaveList();
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
  });

  test("TC_DB_008 - Navigate to Timesheets", async ({ page, dashboardPage }) => {
    await dashboardPage.clickTimeSheet();
    await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);
  });

  test("TC_DB_009 - Navigate to Apply Leave", async ({
    page,
    dashboardPage,
  }) => {
    await dashboardPage.clickApplyLeave();
    await expect(page).toHaveURL(/leave\/applyLeave/);
  });

  test("TC_DB_010 - Navigate to My Leave", async ({ page, dashboardPage }) => {
    await dashboardPage.clickMyLeave();
    await expect(page).toHaveURL(/leave\/viewMyLeaveList/);
  });

  test("TC_DB_011 - Navigate to My Timesheet", async ({
    page,
    dashboardPage,
  }) => {
    await dashboardPage.clickMyTimesheet();
    await expect(page).toHaveURL(/time\/viewMyTimesheet/);
  });

  test("TC_DB_012 - Navigate to Self Review", async ({
    page,
    dashboardPage,
  }) => {
    await dashboardPage.clickSelfReview();
    await expect(page).toHaveURL(/performance\/myPerformanceReview/);
  });
});
