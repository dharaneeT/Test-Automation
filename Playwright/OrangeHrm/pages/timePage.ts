import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TimePage extends BasePage {
  readonly timeHeading: Locator;

  readonly timesheetsNav: Locator;
  readonly attendanceNav: Locator;
  readonly reportsNav: Locator;
  readonly projectInfoNav: Locator;

  readonly myTimesheetNav: Locator;
  readonly employeeTimesheetsNav: Locator;
  readonly punchInOutNav: Locator;
  readonly employeeRecordsNav: Locator;
  readonly attendanceConfigNav: Locator;
  readonly projectReportsNav: Locator;
  readonly employeeReportsNav: Locator;
  readonly attendanceSummaryNav: Locator;
  readonly customersNav: Locator;
  readonly projectsNav: Locator;

  readonly timesheetsHeading: Locator;
  readonly myTimesheetHeading: Locator;
  readonly selectEmployeeHeading: Locator;
  readonly punchInOutHeading: Locator;
  readonly employeeAttendanceRecordsHeading: Locator;
  readonly attendanceConfigHeading: Locator;
  readonly projectReportHeading: Locator;
  readonly employeeReportHeading: Locator;
  readonly attendanceSummaryHeading: Locator;
  readonly customersHeading: Locator;
  readonly projectsHeading: Locator;

  readonly employeeNameInput: Locator;
  readonly dateInput: Locator;
  readonly projectNameInput: Locator;
  readonly customerNameInput: Locator;
  readonly projectAdminInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly viewButton: Locator;
  readonly addButton: Locator;
  readonly recordsTable: Locator;
  readonly noRecordsText: Locator;

  constructor(page: Page) {
    super(page);

    this.timeHeading = page.getByRole("heading", {
      name: "Time",
      exact: true,
    });

    this.timesheetsNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Timesheets",
    });
    this.attendanceNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Attendance",
    });
    this.reportsNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Reports",
    });
    this.projectInfoNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Project Info",
    });

    this.myTimesheetNav = page.getByRole("link", { name: "My Timesheets" });
    this.employeeTimesheetsNav = page.getByRole("link", {
      name: "Employee Timesheets",
    });
    this.punchInOutNav = page.getByRole("link", { name: /Punch In\/Out/ });
    this.employeeRecordsNav = page.getByRole("link", {
      name: "Employee Records",
    });
    this.attendanceConfigNav = page.getByRole("link", {
      name: "Configuration",
    });
    this.projectReportsNav = page.getByRole("link", {
      name: "Project Reports",
    });
    this.employeeReportsNav = page.getByRole("link", {
      name: "Employee Reports",
    });
    this.attendanceSummaryNav = page.getByRole("link", {
      name: "Attendance Summary",
    });
    this.customersNav = page.getByRole("link", { name: "Customers" });
    this.projectsNav = page.getByRole("link", { name: "Projects" });

    this.timesheetsHeading = page.getByRole("heading", {
      name: /Timesheets$/,
    });
    this.myTimesheetHeading = page.getByRole("heading", {
      name: "My Timesheet",
      exact: true,
    });
    this.selectEmployeeHeading = page.getByRole("heading", {
      name: "Select Employee",
      exact: true,
    });
    this.punchInOutHeading = page.getByRole("heading", {
      name: /Punch (In|Out)/,
    });
    this.employeeAttendanceRecordsHeading = page.getByRole("heading", {
      name: "Employee Attendance Records",
      exact: true,
    });
    this.attendanceConfigHeading = page.getByRole("heading", {
      name: "Attendance Configuration",
      exact: true,
    });
    this.projectReportHeading = page.getByRole("heading", {
      name: "Project Report",
      exact: true,
    });
    this.employeeReportHeading = page.getByRole("heading", {
      name: "Employee Report",
      exact: true,
    });
    this.attendanceSummaryHeading = page.getByRole("heading", {
      name: "Attendance Total Summary Report",
      exact: true,
    });
    this.customersHeading = page.getByRole("heading", {
      name: "Customers",
      exact: true,
    });
    this.projectsHeading = page.getByRole("heading", {
      name: "Projects",
      exact: true,
    });

    this.employeeNameInput = page
      .locator(".oxd-input-group", { hasText: "Employee Name" })
      .locator("input")
      .first();
    this.dateInput = page
      .locator(".oxd-input-group", { hasText: "Date" })
      .locator("input")
      .first();
    this.projectNameInput = page
      .locator(".oxd-input-group", { hasText: "Project Name" })
      .locator("input")
      .first();
    this.customerNameInput = page
      .locator(".oxd-input-group", { hasText: "Customer Name" })
      .locator("input")
      .first();
    this.projectAdminInput = page
      .locator(".oxd-input-group", { hasText: "Project Admin" })
      .locator("input")
      .first();

    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.viewButton = page.getByRole("button", { name: "View" });
    this.addButton = page.getByRole("button", { name: "Add" });

    this.recordsTable = page.locator(".oxd-table");
    this.noRecordsText = page.locator("span.oxd-text--span", {
      hasText: "No Records Found",
    });
  }

  async openMyTimesheet() {
    await this.navigate("/web/index.php/time/viewMyTimesheet");
  }

  async openEmployeeTimesheets() {
    await this.navigate("/web/index.php/time/viewEmployeeTimesheet");
  }

  async openPunchInOut() {
    await this.navigate("/web/index.php/attendance/punchIn");
  }

  async openEmployeeAttendanceRecords() {
    await this.navigate("/web/index.php/attendance/viewAttendanceRecord");
  }

  async openAttendanceConfiguration() {
    await this.navigate("/web/index.php/attendance/configure");
  }

  async openProjectReport() {
    await this.navigate("/web/index.php/time/displayProjectReportCriteria");
  }

  async openEmployeeReport() {
    await this.navigate("/web/index.php/time/displayEmployeeReportCriteria");
  }

  async openAttendanceSummary() {
    await this.navigate(
      "/web/index.php/time/displayAttendanceSummaryReportCriteria",
    );
  }

  async openCustomers() {
    await this.navigate("/web/index.php/time/viewCustomers");
  }

  async openProjects() {
    await this.navigate("/web/index.php/time/viewProjects");
  }

  async openSubMenu(menu: string, item: string) {
    await this.page
      .locator(".oxd-topbar-body-nav-tab", { hasText: menu })
      .first()
      .click();
    await this.page
      .locator(".oxd-dropdown-menu li a", { hasText: item })
      .first()
      .click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }

  async clickReset() {
    await this.resetButton.click();
  }

  async clickView() {
    await this.viewButton.click();
  }

  async clickAdd() {
    await this.addButton.click();
  }

  async searchByEmployeeName(employeeName: string) {
    await this.employeeNameInput.fill(employeeName);
    await this.searchButton.click();
  }
}
