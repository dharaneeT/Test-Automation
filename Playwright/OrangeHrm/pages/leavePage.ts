import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LeavePage extends BasePage {
  readonly leaveHeading: Locator;
  readonly leaveListHeading: Locator;
  readonly applyNav: Locator;
  readonly myLeaveNav: Locator;
  readonly entitlementsNav: Locator;
  readonly reportsNav: Locator;
  readonly configureNav: Locator;
  readonly leaveListNav: Locator;
  readonly assignLeaveNav: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly applyLeaveHeading: Locator;
  readonly noLeaveBalanceText: Locator;
  readonly myLeaveListHeading: Locator;
  readonly assignLeaveHeading: Locator;
  readonly assignButton: Locator;
  readonly employeeNameInput: Locator;
  readonly requiredErrorMessages: Locator;
  readonly dateErrorMessages: Locator;
  readonly invalidErrorMessages: Locator;

  constructor(page: Page) {
    super(page);

    this.leaveHeading = page.getByRole("heading", {
      name: "Leave",
      exact: true,
    });

    this.leaveListHeading = page.getByRole("heading", {
      name: "Leave List",
      exact: true,
    });

    this.applyNav = page.getByRole("link", { name: "Apply" });
    this.myLeaveNav = page.getByRole("link", { name: "My Leave" });
    this.entitlementsNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Entitlements",
    });
    this.reportsNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Reports",
    });
    this.configureNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Configure",
    });
    this.leaveListNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Leave List",
    });
    this.assignLeaveNav = page.getByRole("link", { name: "Assign Leave" });

    this.fromDateInput = page
      .locator(".oxd-input-group", { hasText: "From Date" })
      .locator("input");
    this.toDateInput = page
      .locator(".oxd-input-group", { hasText: "To Date" })
      .locator("input");

    this.employeeNameInput = page
      .locator(".oxd-input-group", { hasText: "Employee Name" })
      .locator("input");

    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });

    this.applyLeaveHeading = page.getByRole("heading", {
      name: "Apply Leave",
      exact: true,
    });
    this.noLeaveBalanceText = page.getByText(
      "No Leave Types with Leave Balance",
    );

    this.myLeaveListHeading = page.getByRole("heading", {
      name: "My Leave List",
      exact: true,
    });

    this.assignLeaveHeading = page.getByRole("heading", {
      name: "Assign Leave",
      exact: true,
    });
    this.assignButton = page.getByRole("button", { name: "Assign" });

    this.requiredErrorMessages = page.getByText("Required", { exact: true });
    this.dateErrorMessages = page.getByText(
      "Should be a valid date in yyyy-dd-mm format",
    );
    this.invalidErrorMessages = page.getByText("Invalid", { exact: true });
  }

  async openLeaveList() {
    await this.navigate("/web/index.php/leave/viewLeaveList");
  }

  async openApplyLeave() {
    await this.navigate("/web/index.php/leave/applyLeave");
  }

  async openMyLeave() {
    await this.navigate("/web/index.php/leave/viewMyLeaveList");
  }

  async openAssignLeave() {
    await this.navigate("/web/index.php/leave/assignLeave");
  }

  async clickApply() {
    await this.applyNav.click();
  }

  async clickMyLeave() {
    await this.myLeaveNav.click();
  }

  async clickAssignLeave() {
    await this.assignLeaveNav.click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }

  async clickReset() {
    await this.resetButton.click();
  }
}
