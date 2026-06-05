import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly loginNavLink: Locator;

  constructor(page: Page) {
    super(page);
    this.loginNavLink = page.getByRole('banner').getByRole('link', { name: 'Login' });
  }

  async navigate() {
    await this.page.goto('https://www.dualentry.com/', { waitUntil: 'domcontentloaded' });
  }

  async dismissCookieConsent() {
    const acceptBtn = this.page.locator('button[data-cky-tag="accept-button"]');
    if (await acceptBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await acceptBtn.click();
    }
  }
}
