import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsDropdownPage extends BasePage {
  readonly productsToggle: Locator;
  readonly productsDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.productsToggle = page.locator('.nav2_dropdown_toggle:has-text("Products")');
    this.productsDropdown = page.locator('#w-dropdown-list-0');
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

  async openProductsDropdown() {
    await this.productsToggle.hover();
    await this.productsToggle.click();
    await this.productsDropdown.waitFor({ state: 'visible' });
  }

  getProductLinkByHref(href: string): Locator {
    return this.productsDropdown.locator(`a[href="${href}"]`).first();
  }
}
