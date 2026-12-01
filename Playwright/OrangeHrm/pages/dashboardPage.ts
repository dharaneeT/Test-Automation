import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  readonly dashboardHeading: Locator;
  readonly Attendence: Locator;
  readonly selfReview: Locator;
  readonly assignLeave: Locator;
  readonly leaveList: Locator;
  readonly timeSheet: Locator;
  readonly applyLeave: Locator;
  readonly myLeave: Locator;
  readonly myTimesheet: Locator;
  readonly employeeOnLeaveConfig: Locator;
  readonly copyRightLnk: Locator;

  constructor(page: Page) {
    super(page);

    this.dashboardHeading = page.getByRole("heading", {
      name: "Dashboard",
    });

    this.Attendence = page.locator(".orangehrm-attendance-card");

    this.selfReview = page.getByText("Pending Self Review");

    this.assignLeave = page.getByRole("button", {
      name: "Assign Leave",
      exact: true,
    });

    this.leaveList = page.getByRole("button", {
      name: "Leave List",
      exact: true,
    });

    this.timeSheet = page.getByRole("button", {
      name: "Timesheets",
      exact: true,
    });

    this.applyLeave = page.getByRole("button", {
      name: "Apply Leave",
      exact: true,
    });

    this.myLeave = page.getByRole("button", {
      name: "My Leave",
      exact: true,
    });

    this.myTimesheet = page.getByRole("button", {
      name: "My Timesheet",
      exact: true,
    });

    this.employeeOnLeaveConfig = page.locator(".orangehrm-leave-card-icon");

    this.copyRightLnk = page.getByRole("link", {
      name: "OrangeHRM, Inc",
    });
  }

  async openDashboard() {
    await this.navigate("/web/index.php/dashboard/index");
  }

  async clickAttendance() {
    await this.Attendence.click();
  }

  async clickSelfReview() {
    await this.selfReview.click();
  }

  async clickAssignLeave() {
    await this.assignLeave.click();
  }

  async clickLeaveList() {
    await this.leaveList.click();
  }

  async clickTimeSheet() {
    await this.timeSheet.click();
  }

  async clickApplyLeave() {
    await this.applyLeave.click();
  }

  async clickMyLeave() {
    await this.myLeave.click();
  }

  async clickMyTimesheet() {
    await this.myTimesheet.click();
  }

  async clickEmployeeOnLeaveConfig() {
    await this.employeeOnLeaveConfig.click();
  }

  async clickCopyRight() {
    await this.copyRightLnk.click();
  }
}
