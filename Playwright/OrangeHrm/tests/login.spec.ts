import { test, expect } from "../fixtures/testFixtures";
import { loginTestData } from "../utils/test-data";

test.describe("OrangeHRM Login Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.openLoginPage();
  });

  test("TC_LOGIN_001 - Verify login page is displayed", async ({
    loginPage,
  }) => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("TC_LOGIN_002 - Login with valid credentials", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.validPassword,
    );

    await expect(page).toHaveURL(/dashboard/);
    await expect(loginPage.dashboardHeading).toBeVisible();
  });

  test("TC_LOGIN_003 - Login with invalid username", async ({ loginPage }) => {
    await loginPage.login(
      loginTestData.invalidUsername,
      loginTestData.validPassword,
    );

    await expect(loginPage.loginError).toBeVisible();
  });

  test("TC_LOGIN_004 - Login with invalid password", async ({ loginPage }) => {
    await loginPage.login(
      loginTestData.validUsername,
      loginTestData.invalidPassword,
    );

    await expect(loginPage.loginError).toBeVisible();
  });

  test("TC_LOGIN_005 - Login with invalid username and password", async ({
    loginPage,
  }) => {
    await loginPage.login(
      loginTestData.invalidUsername,
      loginTestData.invalidPassword,
    );

    await expect(loginPage.loginError).toBeVisible();
  });

  test("TC_LOGIN_006 - Login with empty credentials", async ({ loginPage }) => {
    await loginPage.login(
      loginTestData.emptyUsername,
      loginTestData.emptyPassword,
    );

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.dashboardHeading).not.toBeVisible();
  });

  test("TC_LOGIN_007 - Verify password is masked", async ({ loginPage }) => {
    await loginPage.enterPassword("SecretPassword123");

    await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
  });
});
