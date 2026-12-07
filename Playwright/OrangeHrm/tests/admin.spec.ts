import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

type AdminNav = {
  menu?: string;
  item: string;
  heading: string;
  url: RegExp;
  asText?: boolean;
};

const adminNavItems: AdminNav[] = [
  { menu: "User Management", item: "Users", heading: "System Users", url: /admin\/viewSystemUsers/ },
  { menu: "Job", item: "Job Titles", heading: "Job Titles", url: /admin\/viewJobTitleList/ },
  { menu: "Job", item: "Pay Grades", heading: "Pay Grades", url: /admin\/viewPayGrades/ },
  { menu: "Job", item: "Employment Status", heading: "Employment Status", url: /admin\/employmentStatus/ },
  { menu: "Job", item: "Job Categories", heading: "Job Categories", url: /admin\/jobCategory/ },
  { menu: "Job", item: "Work Shifts", heading: "Work Shifts", url: /admin\/workShift/ },
  { menu: "Organization", item: "General Information", heading: "General Information", url: /admin\/viewOrganizationGeneralInformation/ },
  { menu: "Organization", item: "Locations", heading: "Locations", url: /admin\/viewLocations/ },
  { menu: "Organization", item: "Structure", heading: "Organization Structure", url: /admin\/viewCompanyStructure/ },
  { menu: "Qualifications", item: "Skills", heading: "Skills", url: /admin\/viewSkills/ },
  { menu: "Qualifications", item: "Education", heading: "Education", url: /admin\/viewEducation/ },
  { menu: "Qualifications", item: "Licenses", heading: "Licenses", url: /admin\/viewLicenses/ },
  { menu: "Qualifications", item: "Languages", heading: "Languages", url: /admin\/viewLanguages/ },
  { menu: "Qualifications", item: "Memberships", heading: "Memberships", url: /admin\/membership/ },
  { item: "Nationalities", heading: "Nationalities", url: /admin\/nationality/ },
  { item: "Corporate Branding", heading: "Corporate Branding", url: /admin\/addTheme/ },
  { menu: "Configuration", item: "Email Configuration", heading: "Email Configuration", url: /admin\/listMailConfiguration/, asText: true },
  { menu: "Configuration", item: "Email Subscriptions", heading: "Email Subscriptions", url: /admin\/viewEmailNotification/ },
  { menu: "Configuration", item: "Localization", heading: "Localization", url: /admin\/localization/ },
  { menu: "Configuration", item: "Language Packages", heading: "Language Packages", url: /admin\/languagePackage/ },
  { menu: "Configuration", item: "Modules", heading: "Module Configuration", url: /admin\/viewModules/ },
  { menu: "Configuration", item: "Social Media Authentication", heading: "Provider List", url: /admin\/openIdProvider/ },
  { menu: "Configuration", item: "Register OAuth Client", heading: "OAuth Client List", url: /admin\/registerOAuthClient/ },
  { menu: "Configuration", item: "LDAP Configuration", heading: "LDAP Configuration", url: /admin\/ldapConfiguration/ },
  { menu: "Configuration", item: "Workspace Notification Configuration", heading: "Workspace Notification Configuration", url: /admin\/workspaceNotificationConfiguration/ },
];

test.describe("OrangeHRM Admin Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  test("TC_AD_001 - Verify System Users page is displayed", async ({
    page,
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await expect(page).toHaveURL(/admin\/viewSystemUsers/);
    await expect(adminPage.adminHeading).toBeVisible();
    await expect(adminPage.systemUsersHeading).toBeVisible();
  });

  test("TC_AD_002 - Verify Admin top navigation is displayed", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await expect(adminPage.userManagementNav).toBeVisible();
    await expect(adminPage.jobNav).toBeVisible();
    await expect(adminPage.organizationNav).toBeVisible();
    await expect(adminPage.qualificationsNav).toBeVisible();
    await expect(adminPage.nationalitiesNav).toBeVisible();
    await expect(adminPage.corporateBrandingNav).toBeVisible();
    await expect(adminPage.configurationNav).toBeVisible();
  });

  test("TC_AD_003 - Verify System Users filter controls are displayed", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await expect(adminPage.usernameInput).toBeVisible();
    await expect(adminPage.userRoleDropdown).toBeVisible();
    await expect(adminPage.employeeNameInput).toBeVisible();
    await expect(adminPage.statusDropdown).toBeVisible();
    await expect(adminPage.searchButton).toBeVisible();
    await expect(adminPage.resetButton).toBeVisible();
    await expect(adminPage.addButton).toBeVisible();
  });

  test("TC_AD_004 - Verify system users are listed", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await expect(adminPage.recordsTable).toBeVisible();
  });

  test("TC_AD_005 - Search existing system user by username", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await adminPage.searchByUsername(loginTestData.validUsername);
    await expect(adminPage.recordsTable).toBeVisible();
    await expect(
      adminPage.recordsTable.getByText(loginTestData.validUsername).first(),
    ).toBeVisible();
  });

  test("TC_AD_006 - Search non existing system user shows no records", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await adminPage.searchByUsername("zzzz_no_such_user");
    await expect(adminPage.noRecordsText).toBeVisible();
  });

  test("TC_AD_007 - Reset clears the username filter", async ({
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await adminPage.usernameInput.fill("Admin");
    await adminPage.clickReset();
    await expect(adminPage.usernameInput).toHaveValue("");
  });

  test("TC_AD_008 - Navigate to Add User page", async ({
    page,
    adminPage,
  }) => {
    await adminPage.openSystemUsers();
    await adminPage.clickAdd();
    await expect(page).toHaveURL(/admin\/saveSystemUser/);
    await expect(adminPage.addUserHeading).toBeVisible();
  });

  test("TC_AD_009 - Verify Add User form fields are displayed", async ({
    page,
    adminPage,
  }) => {
    await adminPage.openAddUser();
    await expect(page).toHaveURL(/admin\/saveSystemUser/);
    await expect(adminPage.addUserHeading).toBeVisible();
    await expect(adminPage.userRoleSelect).toBeVisible();
    await expect(adminPage.employeeNameField).toBeVisible();
    await expect(adminPage.statusSelect).toBeVisible();
    await expect(adminPage.newUsernameInput).toBeVisible();
    await expect(adminPage.passwordInput).toBeVisible();
    await expect(adminPage.confirmPasswordInput).toBeVisible();
    await expect(adminPage.saveButton).toBeVisible();
    await expect(adminPage.cancelButton).toBeVisible();
  });

  test("TC_AD_010 - Add User with empty required fields shows required errors", async ({
    page,
    adminPage,
  }) => {
    await adminPage.openAddUser();
    await adminPage.clickSave();
    await expect(page).toHaveURL(/admin\/saveSystemUser/);
    await expect(adminPage.requiredErrorMessages).not.toHaveCount(0);
  });
});

test.describe("OrangeHRM Admin Navigation Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  for (const [index, nav] of adminNavItems.entries()) {
    const label = nav.menu ? `${nav.menu} / ${nav.item}` : nav.item;
    const id = String(index + 1).padStart(2, "0");

    test(`TC_AD_NAV_${id} - Navigate to ${label}`, async ({
      page,
      adminPage,
    }) => {
      await adminPage.openSystemUsers();

      if (nav.menu) {
        await adminPage.openSubMenu(nav.menu, nav.item);
      } else {
        await adminPage.openTopLevelLink(nav.item);
      }

      await expect(page).toHaveURL(nav.url);

      const titleLocator = nav.asText
        ? page.getByText(nav.heading, { exact: true }).first()
        : page.getByRole("heading", { name: nav.heading, exact: true });

      await expect(titleLocator).toBeVisible();
    });
  }
});
