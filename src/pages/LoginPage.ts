import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly forgotLink: Locator;
  readonly header: Locator;
  readonly passwordToggle: Locator;
  readonly marketingCard: Locator;

  constructor(page: Page) {
    this.page = page;
    // Placeholder selectors — replace with real selectors when available
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.signInButton = page.locator('button:has-text("SignIn")');
    this.forgotLink = page.locator('text=Forgot password');
    this.header = page.locator('text=Provide details');
    // Try several common selectors for a password visibility toggle
    this.passwordToggle = page.locator('button[aria-label="show password"], button[aria-label="toggle password"], button:has-text("Show"), button:has-text("show")');
    this.marketingCard = page.locator('text=File Uploader, text=Uploader, .marketing-card');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async isVisible() {
    return this.header.isVisible();
  }

  async isSignInDisabled() {
    try {
      return await this.signInButton.isDisabled();
    } catch (e) {
      return false;
    }
  }

  async togglePasswordVisibility() {
    if (await this.passwordToggle.count() > 0) {
      await this.passwordToggle.first().click();
    }
  }

  async getMarketingText() {
    if (await this.marketingCard.count() > 0) {
      return (await this.marketingCard.first().innerText()) || '';
    }
    return '';
  }
}
