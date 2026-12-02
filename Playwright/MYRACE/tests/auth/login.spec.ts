import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";

test.describe("MyRace sign-in", () => {
  test("LOGIN_001 - shows the sign-in page and account options", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(page).toHaveURL(/sign-in/);
    await expect(loginPage.marketingHeading).toBeVisible();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.identifierInput).toBeVisible();
    await expect(loginPage.googleSignIn).toBeVisible();
    await expect(
      page.getByText(
        "We'll send a 6-digit code. It expires in 10 minutes.",
        { exact: true },
      ),
    ).toBeVisible();
    await expect(loginPage.sendCodeButton).toBeDisabled();
  });

  test("LOGIN_002 - enables code request for a valid email format", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.enterIdentifier(
      process.env.TEST_USER_EMAIL ?? "qa.runner@example.com",
    );

    await expect(loginPage.sendCodeButton).toBeEnabled();
  });
});
