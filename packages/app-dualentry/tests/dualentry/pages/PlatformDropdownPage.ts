import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlatformDropdownPage extends BasePage {
  readonly platformToggle: Locator;
  readonly platformDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.platformToggle = page.locator('.nav2_dropdown_toggle:has-text("Platform")');
    this.platformDropdown = page.locator('#w-dropdown-list-1');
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

  async openPlatformDropdown() {
    await this.platformToggle.hover();
    await this.platformToggle.click();
    await this.platformDropdown.waitFor({ state: 'visible' });
  }

  getPlatformLinkByHref(href: string): Locator {
    return this.platformDropdown.locator(`a[href="${href}"]`).first();
  }
}
