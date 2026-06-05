import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  // Unique Products Page Locators
  readonly productsHeading: Locator;
  readonly featuresSection: Locator;
  readonly getStartedBtn: Locator;

  constructor(page: Page) {
    // Call the parent constructor to inherit header/footer locators
    super(page);
    
    this.productsHeading = page.getByRole('heading', { name: 'Products' });
    this.featuresSection = page.locator('[data-testid="features-section"]');
    this.getStartedBtn = page.getByRole('button', { name: 'Get Started' });
  }

  async navigate() {
    await this.page.goto('https://www.dualentry.com/products', { waitUntil: 'domcontentloaded' });
  }

  async clickGetStarted() {
    await this.getStartedBtn.click();
  }
}