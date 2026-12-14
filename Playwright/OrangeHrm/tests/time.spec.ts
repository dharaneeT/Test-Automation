import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM Time Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  test("TC_TM_001 - Verify My Timesheet page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await expect(page).toHaveURL(/time\/viewMyTimesheet/);
    await expect(timePage.timeHeading).toBeVisible();
    await expect(timePage.timesheetsHeading).toBeVisible();
    await expect(timePage.myTimesheetHeading).toBeVisible();
  });

  test("TC_TM_002 - Verify Time top navigation is displayed", async ({
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await expect(timePage.timesheetsNav).toBeVisible();
    await expect(timePage.attendanceNav).toBeVisible();
    await expect(timePage.reportsNav).toBeVisible();
    await expect(timePage.projectInfoNav).toBeVisible();
  });

  test("TC_TM_003 - Verify Employee Timesheets page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openEmployeeTimesheets();
    await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);
    await expect(timePage.selectEmployeeHeading).toBeVisible();
    await expect(timePage.employeeNameInput).toBeVisible();
  });

  test("TC_TM_004 - Navigate to Employee Timesheets via menu", async ({
    page,
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await timePage.openSubMenu("Timesheets", "Employee Timesheets");
    await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);
    await expect(timePage.selectEmployeeHeading).toBeVisible();
  });

  test("TC_TM_005 - Verify Punch In/Out page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openPunchInOut();
    await expect(page).toHaveURL(/attendance\/punch(In|Out)/);
    await expect(timePage.punchInOutHeading).toBeVisible();
    await expect(timePage.dateInput).toBeVisible();
  });

  test("TC_TM_006 - Verify Employee Attendance Records page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openEmployeeAttendanceRecords();
    await expect(page).toHaveURL(/attendance\/viewAttendanceRecord/);
    await expect(timePage.employeeAttendanceRecordsHeading).toBeVisible();
    await expect(timePage.employeeNameInput).toBeVisible();
    await expect(timePage.dateInput).toBeVisible();
    await expect(timePage.viewButton).toBeVisible();
  });

  test("TC_TM_007 - Verify Attendance Configuration page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openAttendanceConfiguration();
    await expect(page).toHaveURL(/attendance\/configure/);
    await expect(timePage.attendanceConfigHeading).toBeVisible();
  });

  test("TC_TM_008 - Navigate to Employee Records via menu", async ({
    page,
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await timePage.openSubMenu("Attendance", "Employee Records");
    await expect(page).toHaveURL(/attendance\/viewAttendanceRecord/);
    await expect(timePage.employeeAttendanceRecordsHeading).toBeVisible();
  });

  test("TC_TM_009 - Verify Project Report page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openProjectReport();
    await expect(page).toHaveURL(/time\/displayProjectReportCriteria/);
    await expect(timePage.projectReportHeading).toBeVisible();
    await expect(timePage.projectNameInput).toBeVisible();
  });

  test("TC_TM_010 - Verify Employee Report page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openEmployeeReport();
    await expect(page).toHaveURL(/time\/displayEmployeeReportCriteria/);
    await expect(timePage.employeeReportHeading).toBeVisible();
    await expect(timePage.employeeNameInput).toBeVisible();
  });

  test("TC_TM_011 - Verify Attendance Summary report is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openAttendanceSummary();
    await expect(page).toHaveURL(
      /time\/displayAttendanceSummaryReportCriteria/,
    );
    await expect(timePage.attendanceSummaryHeading).toBeVisible();
  });

  test("TC_TM_012 - Navigate to Reports via menu", async ({
    page,
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await timePage.openSubMenu("Reports", "Project Reports");
    await expect(page).toHaveURL(/time\/displayProjectReportCriteria/);
    await expect(timePage.projectReportHeading).toBeVisible();
  });

  test("TC_TM_013 - Verify Customers page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openCustomers();
    await expect(page).toHaveURL(/time\/viewCustomers/);
    await expect(timePage.customersHeading).toBeVisible();
    await expect(timePage.addButton).toBeVisible();
  });

  test("TC_TM_014 - Verify Projects page is displayed", async ({
    page,
    timePage,
  }) => {
    await timePage.openProjects();
    await expect(page).toHaveURL(/time\/viewProjects/);
    await expect(timePage.projectsHeading).toBeVisible();
    await expect(timePage.customerNameInput).toBeVisible();
    await expect(timePage.addButton).toBeVisible();
  });

  test("TC_TM_015 - Navigate to Customers via Project Info menu", async ({
    page,
    timePage,
  }) => {
    await timePage.openMyTimesheet();
    await timePage.openSubMenu("Project Info", "Customers");
    await expect(page).toHaveURL(/time\/viewCustomers/);
    await expect(timePage.customersHeading).toBeVisible();
  });

  test("TC_TM_016 - Verify attendance records are listed", async ({
    timePage,
  }) => {
    await timePage.openEmployeeAttendanceRecords();
    await timePage.clickView();
    await expect(timePage.recordsTable).toBeVisible();
  });
});
