import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AdminPage extends BasePage {
  readonly adminHeading: Locator;
  readonly userManagementNav: Locator;
  readonly jobNav: Locator;
  readonly organizationNav: Locator;
  readonly qualificationsNav: Locator;
  readonly nationalitiesNav: Locator;
  readonly corporateBrandingNav: Locator;
  readonly configurationNav: Locator;

  readonly systemUsersHeading: Locator;
  readonly usernameInput: Locator;
  readonly userRoleDropdown: Locator;
  readonly employeeNameInput: Locator;
  readonly statusDropdown: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly recordsTable: Locator;
  readonly noRecordsText: Locator;

  readonly addUserHeading: Locator;
  readonly userRoleSelect: Locator;
  readonly employeeNameField: Locator;
  readonly statusSelect: Locator;
  readonly newUsernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly requiredErrorMessages: Locator;

  constructor(page: Page) {
    super(page);

    this.adminHeading = page.getByRole("heading", {
      name: "Admin",
      exact: true,
    });

    this.userManagementNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "User Management",
    });
    this.jobNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Job",
    });
    this.organizationNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Organization",
    });
    this.qualificationsNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Qualifications",
    });
    this.nationalitiesNav = page.getByRole("link", {
      name: "Nationalities",
    });
    this.corporateBrandingNav = page.getByRole("link", {
      name: "Corporate Branding",
    });
    this.configurationNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Configuration",
    });

    this.systemUsersHeading = page.getByRole("heading", {
      name: "System Users",
      exact: true,
    });

    this.usernameInput = page
      .locator(".oxd-input-group", { hasText: "Username" })
      .locator("input");
    this.userRoleDropdown = page
      .locator(".oxd-input-group", { hasText: "User Role" })
      .locator(".oxd-select-text");
    this.employeeNameInput = page
      .locator(".oxd-input-group", { hasText: "Employee Name" })
      .locator("input");
    this.statusDropdown = page
      .locator(".oxd-input-group", { hasText: "Status" })
      .locator(".oxd-select-text");

    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.addButton = page.getByRole("button", { name: "Add" });

    this.recordsTable = page.locator(".oxd-table");
    this.noRecordsText = page.locator("span.oxd-text--span", {
      hasText: "No Records Found",
    });

    this.addUserHeading = page.getByRole("heading", {
      name: "Add User",
      exact: true,
    });
    this.userRoleSelect = page
      .locator(".oxd-input-group", { hasText: "User Role" })
      .locator(".oxd-select-text");
    this.employeeNameField = page
      .locator(".oxd-input-group", { hasText: "Employee Name" })
      .locator("input");
    this.statusSelect = page
      .locator(".oxd-input-group", { hasText: "Status" })
      .locator(".oxd-select-text");
    this.newUsernameInput = page
      .locator(".oxd-input-group", { hasText: "Username" })
      .locator("input");
    this.passwordInput = page
      .locator(".oxd-input-group", { hasText: "Password" })
      .locator("input[type='password']")
      .first();
    this.confirmPasswordInput = page
      .locator(".oxd-input-group", { hasText: "Confirm Password" })
      .locator("input[type='password']");
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });

    this.requiredErrorMessages = page.getByText("Required", { exact: true });
  }

  async openSystemUsers() {
    await this.navigate("/web/index.php/admin/viewSystemUsers");
  }

  async openAddUser() {
    await this.navigate("/web/index.php/admin/saveSystemUser");
  }

  async clickAdd() {
    await this.addButton.click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }

  async clickReset() {
    await this.resetButton.click();
  }

  async clickUserManagement() {
    await this.userManagementNav.click();
  }

  async clickSave() {
    await this.saveButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async searchByUsername(username: string) {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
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

  async openTopLevelLink(name: string) {
    await this.page
      .locator(".oxd-topbar-body-nav-tab a", { hasText: name })
      .first()
      .click();
  }
}
