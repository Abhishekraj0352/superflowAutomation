import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ResourcesDropdownPage extends BasePage {
  readonly resourcesToggle: Locator;
  readonly resourcesDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.resourcesToggle = page.locator('.nav2_dropdown_toggle:has-text("Resources")');
    this.resourcesDropdown = page.locator('#w-dropdown-list-2');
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

  async openResourcesDropdown() {
    await this.resourcesToggle.hover();
    await this.resourcesToggle.click();
    await this.resourcesDropdown.waitFor({ state: 'visible' });
  }

  getResourceLinkByHref(href: string): Locator {
    return this.resourcesDropdown.locator(`a[href="${href}"]`).first();
  }
}
