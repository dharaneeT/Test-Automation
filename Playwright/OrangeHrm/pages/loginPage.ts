import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.getByRole("textbox", {
      name: "Username",
    });

    this.passwordInput = page.getByRole("textbox", {
      name: "Password",
    });

    this.loginButton = page.getByRole("button", {
      name: "Login",
    });

    this.loginError = page.getByText("Invalid credentials");

    this.dashboardHeading = page.getByRole("heading", {
      name: "Dashboard",
    });
  }

  async openLoginPage() {
    await this.navigate("/web/index.php/auth/login");
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}
