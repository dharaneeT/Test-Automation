import type { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly heading: Locator;
  readonly marketingHeading: Locator;
  readonly identifierInput: Locator;
  readonly googleSignIn: Locator;
  readonly sendCodeButton: Locator;
  readonly codeHeading: Locator;
  readonly codeInputs: Locator;
  readonly resendCode: Locator;
  readonly verifyButton: Locator;
  readonly changeIdentifier: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { name: "Sign in to MyRace" });
    this.marketingHeading = page.getByRole("heading", {
      name: "Race operations, from registration to results.",
    });
    this.identifierInput = page.getByLabel("Email or mobile number");
    this.googleSignIn = page.getByText("Continue with Google", { exact: true });
    this.sendCodeButton = page.getByRole("button", {
      name: "Send sign-in code",
    });
    this.codeHeading = page.getByRole("heading", { name: "Enter the code" });
    this.codeInputs = page.locator('input[maxlength="1"]');
    this.resendCode = page.getByText(/^Resend code/);
    this.verifyButton = page.getByRole("button", { name: "Verify" });
    this.changeIdentifier = page.getByText("Change email or mobile", {
      exact: true,
    });
  }

  async goto(): Promise<void> {
    await this.page.goto("/sign-in?returnUrl=%2Foverview");
  }

  async enterIdentifier(identifier: string): Promise<void> {
    await this.identifierInput.fill(identifier);
  }
}
