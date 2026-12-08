import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class PimPage extends BasePage {
  readonly pimHeading: Locator;
  readonly employeeListHeading: Locator;
  readonly employeeListNav: Locator;
  readonly addEmployeeNav: Locator;
  readonly reportsNav: Locator;
  readonly configurationNav: Locator;

  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly employmentStatusDropdown: Locator;
  readonly includeDropdown: Locator;
  readonly supervisorNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly subUnitDropdown: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly recordsTable: Locator;
  readonly noRecordsText: Locator;

  readonly addEmployeeHeading: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdField: Locator;
  readonly createLoginDetailsToggle: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly requiredErrorMessages: Locator;

  readonly reportsHeading: Locator;
  readonly configurationHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.pimHeading = page.getByRole("heading", {
      name: "PIM",
      exact: true,
    });

    this.employeeListHeading = page.getByRole("heading", {
      name: "Employee Information",
      exact: true,
    });

    this.employeeListNav = page.getByRole("link", { name: "Employee List" });
    this.addEmployeeNav = page.getByRole("link", { name: "Add Employee" });
    this.reportsNav = page.getByRole("link", { name: "Reports" });
    this.configurationNav = page.locator(".oxd-topbar-body-nav-tab", {
      hasText: "Configuration",
    });

    this.employeeNameInput = page
      .locator(".oxd-input-group", { hasText: "Employee Name" })
      .locator("input")
      .first();
    this.employeeIdInput = page
      .locator(".oxd-input-group", { hasText: "Employee Id" })
      .locator("input")
      .first();
    this.employmentStatusDropdown = page
      .locator(".oxd-input-group", { hasText: "Employment Status" })
      .locator(".oxd-select-text");
    this.includeDropdown = page
      .locator(".oxd-input-group", { hasText: "Include" })
      .locator(".oxd-select-text");
    this.supervisorNameInput = page
      .locator(".oxd-input-group", { hasText: "Supervisor Name" })
      .locator("input")
      .first();
    this.jobTitleDropdown = page
      .locator(".oxd-input-group", { hasText: "Job Title" })
      .locator(".oxd-select-text");
    this.subUnitDropdown = page
      .locator(".oxd-input-group", { hasText: "Sub Unit" })
      .locator(".oxd-select-text");

    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.addButton = page.getByRole("button", { name: "Add" });

    this.recordsTable = page.locator(".oxd-table");
    this.noRecordsText = page.locator("span.oxd-text--span", {
      hasText: "No Records Found",
    });

    this.addEmployeeHeading = page.getByRole("heading", {
      name: "Add Employee",
      exact: true,
    });
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.middleNameInput = page.getByRole("textbox", { name: "Middle Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    this.employeeIdField = page
      .locator(".oxd-input-group", { hasText: "Employee Id" })
      .locator("input")
      .first();
    this.createLoginDetailsToggle = page.locator(
      ".oxd-switch-input, .oxd-switch-wrapper",
    );
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });

    this.requiredErrorMessages = page.getByText("Required", { exact: true });

    this.reportsHeading = page.getByRole("heading", {
      name: "Reports",
      exact: true,
    });
    this.configurationHeading = page.getByRole("heading", {
      name: "Configuration",
      exact: true,
    });
  }

  async openEmployeeList() {
    await this.navigate("/web/index.php/pim/viewEmployeeList");
  }

  async openAddEmployee() {
    await this.navigate("/web/index.php/pim/addEmployee");
  }

  async clickEmployeeList() {
    await this.employeeListNav.click();
  }

  async clickAddEmployee() {
    await this.addEmployeeNav.click();
  }

  async clickReports() {
    await this.reportsNav.click();
  }

  async clickConfiguration() {
    await this.configurationNav.click();
  }

  async selectConfigurationItem(item: string) {
    await this.configurationNav.click();
    await this.page
      .locator(".oxd-dropdown-menu li a", { hasText: item })
      .first()
      .click();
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

  async clickSave() {
    await this.saveButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async searchByEmployeeId(employeeId: string) {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }

  async searchByEmployeeName(employeeName: string) {
    await this.employeeNameInput.fill(employeeName);
    await this.searchButton.click();
  }

  async addEmployee(firstName: string, lastName: string, middleName = "") {
    await this.firstNameInput.fill(firstName);
    if (middleName) {
      await this.middleNameInput.fill(middleName);
    }
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }
}
