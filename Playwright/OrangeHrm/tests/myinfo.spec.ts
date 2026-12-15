import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM My Info Tests", () => {
  test.setTimeout(90_000);

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );
    await expect(page).toHaveURL(/dashboard/, { timeout: 20_000 });
  });

  test("TC_MI_001 - Verify My Info page is displayed", async ({
    page,
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await expect(page).toHaveURL(/pim\/viewPersonalDetails/);
    await expect(myInfoPage.personalDetailsHeading).toBeVisible();
  });

  test("TC_MI_002 - Verify My Info tabs are displayed", async ({
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await expect(myInfoPage.personalDetailsTab).toBeVisible();
    await expect(myInfoPage.contactDetailsTab).toBeVisible();
    await expect(myInfoPage.emergencyContactsTab).toBeVisible();
    await expect(myInfoPage.dependentsTab).toBeVisible();
    await expect(myInfoPage.immigrationTab).toBeVisible();
    await expect(myInfoPage.jobTab).toBeVisible();
    await expect(myInfoPage.salaryTab).toBeVisible();
    await expect(myInfoPage.reportToTab).toBeVisible();
    await expect(myInfoPage.qualificationsTab).toBeVisible();
    await expect(myInfoPage.membershipsTab).toBeVisible();
  });

  test("TC_MI_003 - Verify Personal Details form fields are displayed", async ({
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await expect(myInfoPage.firstNameInput).toBeVisible();
    await expect(myInfoPage.middleNameInput).toBeVisible();
    await expect(myInfoPage.lastNameInput).toBeVisible();
    await expect(myInfoPage.employeeIdInput).toBeVisible();
    await expect(myInfoPage.nationalityDropdown).toBeVisible();
    await expect(myInfoPage.maritalStatusDropdown).toBeVisible();
    await expect(myInfoPage.dateOfBirthInput).toBeVisible();
    await expect(myInfoPage.genderMaleRadio).toBeVisible();
    await expect(myInfoPage.genderFemaleRadio).toBeVisible();
    await expect(myInfoPage.saveButton).toBeVisible();
  });

  test("TC_MI_004 - Navigate to Contact Details", async ({
    page,
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openContactDetails();
    await expect(page).toHaveURL(/pim\/contactDetails/);
    await expect(myInfoPage.contactDetailsHeading).toBeVisible();
  });

  test("TC_MI_005 - Navigate to Emergency Contacts", async ({
    page,
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openEmergencyContacts();
    await expect(page).toHaveURL(/pim\/viewEmergencyContacts/);
    await expect(myInfoPage.emergencyContactsHeading).toBeVisible();
    await expect(myInfoPage.addButton).toBeVisible();
  });

  test("TC_MI_006 - Navigate to Dependents", async ({ page, myInfoPage }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openDependents();
    await expect(page).toHaveURL(/pim\/viewDependents/);
    await expect(myInfoPage.dependentsHeading).toBeVisible();
    await expect(myInfoPage.addButton).toBeVisible();
  });

  test("TC_MI_007 - Navigate to Immigration", async ({ page, myInfoPage }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openImmigration();
    await expect(page).toHaveURL(/pim\/viewImmigration/);
    await expect(myInfoPage.immigrationHeading).toBeVisible();
    await expect(myInfoPage.addButton).toBeVisible();
  });

  test("TC_MI_008 - Navigate to Job Details", async ({ page, myInfoPage }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openJob();
    await expect(page).toHaveURL(/pim\/viewJobDetails/);
    await expect(myInfoPage.jobDetailsHeading).toBeVisible();
  });

  test("TC_MI_009 - Navigate to Salary", async ({ page, myInfoPage }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openSalary();
    await expect(page).toHaveURL(/pim\/viewSalaryList/);
    await expect(myInfoPage.salaryHeading).toBeVisible();
  });

  test("TC_MI_010 - Navigate to Report-to", async ({ page, myInfoPage }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openReportTo();
    await expect(page).toHaveURL(/pim\/viewReportToDetails/);
    await expect(myInfoPage.reportToHeading).toBeVisible();
  });

  test("TC_MI_011 - Navigate to Qualifications", async ({
    page,
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openQualifications();
    await expect(page).toHaveURL(/pim\/viewQualifications/);
    await expect(myInfoPage.qualificationsHeading).toBeVisible();
    await expect(myInfoPage.addButton).toBeVisible();
  });

  test("TC_MI_012 - Navigate to Memberships", async ({
    page,
    myInfoPage,
  }) => {
    await myInfoPage.openMyInfo();
    await myInfoPage.openMemberships();
    await expect(page).toHaveURL(/pim\/viewMemberships/);
    await expect(myInfoPage.membershipsHeading).toBeVisible();
    await expect(myInfoPage.addButton).toBeVisible();
  });
});
