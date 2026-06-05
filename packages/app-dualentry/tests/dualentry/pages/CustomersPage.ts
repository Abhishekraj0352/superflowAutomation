import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CustomersPage extends BasePage {
  readonly customersNavLink: Locator;

  constructor(page: Page) {
    super(page);
    this.customersNavLink = page.getByRole('banner').getByRole('link', { name: 'Customers' });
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

  async navigateToCustomers() {
    await this.customersNavLink.click();
    await this.page.waitForURL(/.*customers.*/);
  }
}
