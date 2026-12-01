import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM Leave Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  test("TC_LV_001 - Verify Leave List page is displayed", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openLeaveList();
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
    await expect(leavePage.leaveHeading).toBeVisible();
    await expect(leavePage.leaveListHeading).toBeVisible();
  });

  test("TC_LV_002 - Verify Leave List top navigation is displayed", async ({
    leavePage,
  }) => {
    await leavePage.openLeaveList();
    await expect(leavePage.applyNav).toBeVisible();
    await expect(leavePage.myLeaveNav).toBeVisible();
    await expect(leavePage.entitlementsNav).toBeVisible();
    await expect(leavePage.reportsNav).toBeVisible();
    await expect(leavePage.configureNav).toBeVisible();
    await expect(leavePage.leaveListNav).toBeVisible();
    await expect(leavePage.assignLeaveNav).toBeVisible();
  });

  test("TC_LV_003 - Verify Leave List filter controls are displayed", async ({
    leavePage,
  }) => {
    await leavePage.openLeaveList();
    await expect(leavePage.fromDateInput).toBeVisible();
    await expect(leavePage.toDateInput).toBeVisible();
    await expect(leavePage.searchButton).toBeVisible();
    await expect(leavePage.resetButton).toBeVisible();
  });

  test("TC_LV_004 - Navigate to Apply Leave", async ({ page, leavePage }) => {
    await leavePage.openLeaveList();
    await leavePage.clickApply();
    await expect(page).toHaveURL(/leave\/applyLeave/);
    await expect(leavePage.applyLeaveHeading).toBeVisible();
  });

  test("TC_LV_005 - Verify Apply Leave page state", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openApplyLeave();
    await expect(page).toHaveURL(/leave\/applyLeave/);
    await expect(leavePage.applyLeaveHeading).toBeVisible();
    await expect(leavePage.noLeaveBalanceText).toBeVisible();
  });

  test("TC_LV_006 - Navigate to My Leave", async ({ page, leavePage }) => {
    await leavePage.openLeaveList();
    await leavePage.clickMyLeave();
    await expect(page).toHaveURL(/leave\/viewMyLeaveList/);
    await expect(leavePage.myLeaveListHeading).toBeVisible();
  });

  test("TC_LV_007 - Verify My Leave List controls are displayed", async ({
    leavePage,
  }) => {
    await leavePage.openMyLeave();
    await expect(leavePage.myLeaveListHeading).toBeVisible();
    await expect(leavePage.searchButton).toBeVisible();
    await expect(leavePage.resetButton).toBeVisible();
  });

  test("TC_LV_008 - Navigate to Assign Leave", async ({ page, leavePage }) => {
    await leavePage.openLeaveList();
    await leavePage.clickAssignLeave();
    await expect(page).toHaveURL(/leave\/assignLeave/);
    await expect(leavePage.assignLeaveHeading).toBeVisible();
  });

  test("TC_LV_009 - Verify Assign Leave page is displayed", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openAssignLeave();
    await expect(page).toHaveURL(/leave\/assignLeave/);
    await expect(leavePage.assignLeaveHeading).toBeVisible();
    await expect(leavePage.assignButton).toBeVisible();
  });

  test("TC_LV_010 - Assign Leave with empty required fields shows required errors", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openAssignLeave();
    await leavePage.assignButton.click();
    await expect(page).toHaveURL(/leave\/assignLeave/);
    await expect(leavePage.requiredErrorMessages).toHaveCount(4);
  });

  test("TC_LV_011 - Leave List with invalid date shows date validation errors", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openLeaveList();
    await leavePage.fromDateInput.fill("invalid-date");
    await leavePage.clickSearch();
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
    await expect(leavePage.dateErrorMessages).toBeVisible();
  });

  test("TC_LV_012 - Leave List with invalid employee name shows invalid error", async ({
    page,
    leavePage,
  }) => {
    await leavePage.openLeaveList();
    await leavePage.employeeNameInput.fill("zzzz_not_an_employee");
    await leavePage.clickSearch();
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
    await expect(leavePage.invalidErrorMessages).toBeVisible();
  });
});
