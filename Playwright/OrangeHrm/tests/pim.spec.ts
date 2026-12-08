import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM PIM Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  test("TC_PIM_001 - Verify Employee List page is displayed", async ({
    page,
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await expect(page).toHaveURL(/pim\/viewEmployeeList/);
    await expect(pimPage.pimHeading).toBeVisible();
    await expect(pimPage.employeeListHeading).toBeVisible();
  });

  test("TC_PIM_002 - Verify PIM top navigation is displayed", async ({
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await expect(pimPage.employeeListNav).toBeVisible();
    await expect(pimPage.addEmployeeNav).toBeVisible();
    await expect(pimPage.reportsNav).toBeVisible();
    await expect(pimPage.configurationNav).toBeVisible();
  });

  test("TC_PIM_003 - Verify Employee List filter controls are displayed", async ({
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await expect(pimPage.employeeNameInput).toBeVisible();
    await expect(pimPage.employeeIdInput).toBeVisible();
    await expect(pimPage.employmentStatusDropdown).toBeVisible();
    await expect(pimPage.includeDropdown).toBeVisible();
    await expect(pimPage.supervisorNameInput).toBeVisible();
    await expect(pimPage.jobTitleDropdown).toBeVisible();
    await expect(pimPage.subUnitDropdown).toBeVisible();
    await expect(pimPage.searchButton).toBeVisible();
    await expect(pimPage.resetButton).toBeVisible();
    await expect(pimPage.addButton).toBeVisible();
  });

  test("TC_PIM_004 - Verify employee records are listed", async ({
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await expect(pimPage.recordsTable).toBeVisible();
  });

  test("TC_PIM_005 - Search non existing employee id shows no records", async ({
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await pimPage.searchByEmployeeId("999999999");
    await expect(pimPage.noRecordsText).toBeVisible();
  });

  test("TC_PIM_006 - Reset clears the employee id filter", async ({
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await pimPage.employeeIdInput.fill("0001");
    await pimPage.clickReset();
    await expect(pimPage.employeeIdInput).toHaveValue("");
  });

  test("TC_PIM_007 - Navigate to Add Employee page", async ({
    page,
    pimPage,
  }) => {
    await pimPage.openEmployeeList();
    await pimPage.clickAdd();
    await expect(page).toHaveURL(/pim\/addEmployee/);
    await expect(pimPage.addEmployeeHeading).toBeVisible();
  });

  test("TC_PIM_008 - Verify Add Employee form fields are displayed", async ({
    page,
    pimPage,
  }) => {
    await pimPage.openAddEmployee();
    await expect(page).toHaveURL(/pim\/addEmployee/);
    await expect(pimPage.addEmployeeHeading).toBeVisible();
    await expect(pimPage.firstNameInput).toBeVisible();
    await expect(pimPage.middleNameInput).toBeVisible();
    await expect(pimPage.lastNameInput).toBeVisible();
    await expect(pimPage.employeeIdField).toBeVisible();
    await expect(pimPage.saveButton).toBeVisible();
    await expect(pimPage.cancelButton).toBeVisible();
  });

  test("TC_PIM_009 - Add Employee with empty required fields shows required errors", async ({
    page,
    pimPage,
  }) => {
    await pimPage.openAddEmployee();
    await pimPage.clickSave();
    await expect(page).toHaveURL(/pim\/addEmployee/);
    await expect(pimPage.requiredErrorMessages).not.toHaveCount(0);
  });

  test("TC_PIM_010 - Navigate to Reports", async ({ page, pimPage }) => {
    await pimPage.openEmployeeList();
    await pimPage.clickReports();
    await expect(page).toHaveURL(/pim\/viewDefinedPredefinedReports/);
    await expect(pimPage.reportsNav).toBeVisible();
  });

  test("TC_PIM_011 - Navigate to Configuration", async ({ page, pimPage }) => {
    await pimPage.openEmployeeList();
    await pimPage.selectConfigurationItem("Optional Fields");
    await expect(page).toHaveURL(/pim\/configurePim/);
    await expect(pimPage.configurationNav).toBeVisible();
  });
});
