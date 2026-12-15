import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class MyInfoPage extends BasePage {
  readonly myInfoHeading: Locator;
  readonly personalDetailsHeading: Locator;
  readonly contactDetailsHeading: Locator;
  readonly emergencyContactsHeading: Locator;
  readonly dependentsHeading: Locator;
  readonly immigrationHeading: Locator;
  readonly jobDetailsHeading: Locator;
  readonly salaryHeading: Locator;
  readonly reportToHeading: Locator;
  readonly qualificationsHeading: Locator;
  readonly membershipsHeading: Locator;

  readonly myInfoMenu: Locator;
  readonly personalDetailsTab: Locator;
  readonly contactDetailsTab: Locator;
  readonly emergencyContactsTab: Locator;
  readonly dependentsTab: Locator;
  readonly immigrationTab: Locator;
  readonly jobTab: Locator;
  readonly salaryTab: Locator;
  readonly reportToTab: Locator;
  readonly qualificationsTab: Locator;
  readonly membershipsTab: Locator;

  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly otherIdInput: Locator;
  readonly driversLicenseInput: Locator;
  readonly nationalityDropdown: Locator;
  readonly maritalStatusDropdown: Locator;
  readonly dateOfBirthInput: Locator;
  readonly genderMaleRadio: Locator;
  readonly genderFemaleRadio: Locator;
  readonly saveButton: Locator;
  readonly addButton: Locator;
  readonly recordsTable: Locator;
  readonly attachmentHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.myInfoHeading = page.getByRole("heading", { name: "PIM", exact: true });
    this.personalDetailsHeading = page.getByRole("heading", {
      name: "Personal Details",
      exact: true,
    });
    this.contactDetailsHeading = page.getByRole("heading", {
      name: "Contact Details",
      exact: true,
    });
    this.emergencyContactsHeading = page.getByRole("heading", {
      name: "Assigned Emergency Contacts",
      exact: true,
    });
    this.dependentsHeading = page.getByRole("heading", {
      name: "Assigned Dependents",
      exact: true,
    });
    this.immigrationHeading = page.getByRole("heading", {
      name: "Assigned Immigration Records",
      exact: true,
    });
    this.jobDetailsHeading = page.getByRole("heading", {
      name: "Job Details",
      exact: true,
    });
    this.salaryHeading = page.getByRole("heading", {
      name: "Assigned Salary Components",
      exact: true,
    });
    this.reportToHeading = page.getByRole("heading", {
      name: "Report to",
      exact: true,
    });
    this.qualificationsHeading = page.getByRole("heading", {
      name: "Qualifications",
      exact: true,
    });
    this.membershipsHeading = page.getByRole("heading", {
      name: "Assigned Memberships",
      exact: true,
    });

    this.myInfoMenu = page.getByRole("link", { name: "My Info" });
    this.personalDetailsTab = page.getByRole("link", { name: "Personal Details" });
    this.contactDetailsTab = page.getByRole("link", { name: "Contact Details" });
    this.emergencyContactsTab = page.getByRole("link", { name: "Emergency Contacts" });
    this.dependentsTab = page.getByRole("link", { name: "Dependents" });
    this.immigrationTab = page.getByRole("link", { name: "Immigration" });
    this.jobTab = page.getByRole("link", { name: "Job" });
    this.salaryTab = page.getByRole("link", { name: "Salary" });
    this.reportToTab = page.getByRole("link", { name: "Report-to" });
    this.qualificationsTab = page.getByRole("link", { name: "Qualifications" });
    this.membershipsTab = page.getByRole("link", { name: "Memberships" });

    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.middleNameInput = page.getByRole("textbox", { name: "Middle Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    this.employeeIdInput = page
      .locator(".oxd-input-group", { hasText: "Employee Id" })
      .locator("input")
      .first();
    this.otherIdInput = page
      .locator(".oxd-input-group", { hasText: "Other Id" })
      .locator("input")
      .first();
    this.driversLicenseInput = page
      .locator(".oxd-input-group", { hasText: "Driver's License Number" })
      .locator("input")
      .first();
    this.nationalityDropdown = page
      .locator(".oxd-input-group", { hasText: "Nationality" })
      .locator(".oxd-select-text");
    this.maritalStatusDropdown = page
      .locator(".oxd-input-group", { hasText: "Marital Status" })
      .locator(".oxd-select-text");
    this.dateOfBirthInput = page
      .locator(".oxd-input-group", { hasText: "Date of Birth" })
      .locator("input")
      .first();
    this.genderMaleRadio = page.locator("label", { hasText: "Male" }).first();
    this.genderFemaleRadio = page.locator("label", { hasText: "Female" }).first();

    this.saveButton = page.getByRole("button", { name: "Save" }).first();
    this.addButton = page.getByRole("button", { name: "Add" }).first();
    this.recordsTable = page.locator(".oxd-table").first();
    this.attachmentHeading = page.getByRole("heading", { name: "Attachments", exact: true });
  }

  async openMyInfo() {
    await this.myInfoMenu.click();
    await this.personalDetailsHeading.waitFor({ state: "visible" });
  }

  async openPersonalDetails() {
    await this.personalDetailsTab.click();
  }

  async openContactDetails() {
    await this.contactDetailsTab.click();
  }

  async openEmergencyContacts() {
    await this.emergencyContactsTab.click();
  }

  async openDependents() {
    await this.dependentsTab.click();
  }

  async openImmigration() {
    await this.immigrationTab.click();
  }

  async openJob() {
    await this.jobTab.click();
  }

  async openSalary() {
    await this.salaryTab.click();
  }

  async openReportTo() {
    await this.reportToTab.click();
  }

  async openQualifications() {
    await this.qualificationsTab.click();
  }

  async openMemberships() {
    await this.membershipsTab.click();
  }
}
