import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PricingPage extends BasePage {
  readonly pricingCardsContainer: Locator;
  readonly scheduleDemoBtns: Locator;
  readonly compareAllFeaturesLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.pricingCardsContainer = page.locator('.pricing-plans-v3_cards');
    this.scheduleDemoBtns = this.pricingCardsContainer.getByRole('link', { name: 'Schedule demo' });
    this.compareAllFeaturesLinks = this.pricingCardsContainer.getByText('Compare all features');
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

  async navigateToPricingFromHeader() {
    await this.pricingLink.click();
    await this.page.waitForURL(/.*pricing.*/);
  }
}
