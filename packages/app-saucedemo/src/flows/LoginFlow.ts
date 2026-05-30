import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { saucedemoConfig } from '../config/saucedemo.config';

/**
 * LoginFlow — orchestrates the full login sequence.
 * Composes page objects; contains no assertions.
 */
export class LoginFlow {
  private readonly loginPage: LoginPage;
  private readonly inventoryPage: InventoryPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
  }

  /** Login using credentials from .env */
  async loginWithEnvCredentials(): Promise<InventoryPage> {
    await this.loginPage.goto();
    await this.loginPage.login(saucedemoConfig.username, saucedemoConfig.password);
    await this.inventoryPage.verifyPageLoaded();
    return this.inventoryPage;
  }

  /** Login with explicit credentials (negative tests) */
  async loginWith(username: string, password: string): Promise<void> {
    await this.loginPage.goto();
    await this.loginPage.login(username, password);
  }
}
