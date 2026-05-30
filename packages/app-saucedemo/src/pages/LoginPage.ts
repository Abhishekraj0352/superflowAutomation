import { Page } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';

export class LoginPage extends BasePage {
  private readonly assert: WebAssertions;

  private readonly usernameInput = () => this.locate('[data-test="username"]');
  private readonly passwordInput = () => this.locate('[data-test="password"]');
  private readonly loginButton = () => this.locate('[data-test="login-button"]');
  private readonly errorMessage = () => this.locate('[data-test="error"]');

  constructor(page: Page) {
    super(page);
    this.assert = new WebAssertions(page);
  }

  async goto(): Promise<void> {
    await super.goto('/');
    await this.verifyPageLoaded();
  }

  async login(username: string, password: string): Promise<void> {
    this.logger.info(`Logging in as: ${username}`);
    await this.fill(this.usernameInput(), username, 'username');
    await this.fill(this.passwordInput(), password, 'password');
    await this.click(this.loginButton(), 'login button');
  }

  async getErrorMessage(): Promise<string> {
    await this.waitForVisible(this.errorMessage());
    return this.getText(this.errorMessage());
  }

  async verifyPageLoaded(): Promise<void> {
    await this.assert.expectVisible(this.usernameInput(), 'username input');
    await this.assert.expectVisible(this.passwordInput(), 'password input');
    await this.assert.expectVisible(this.loginButton(), 'login button');
  }

  async verifyErrorContains(text: string): Promise<void> {
    await this.assert.expectVisible(this.errorMessage(), 'error message');
    await this.assert.expectTextContains(this.errorMessage(), text, 'error message');
  }
}
