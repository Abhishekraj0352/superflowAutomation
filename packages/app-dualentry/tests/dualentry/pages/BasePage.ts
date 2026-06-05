import { type Page, type Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  
  // Header Locators
  readonly logo: Locator;
  readonly productsLink: Locator;
  readonly platformLink: Locator;
  readonly customersLink: Locator;
  readonly resourcesLink: Locator;
  readonly pricingLink: Locator;
  readonly loginLink: Locator;
  readonly scheduleDemoHeaderBtn: Locator;
  
  // Footer Locators
  readonly footerEmailInput: Locator;
  readonly footerSubscribeBtn: Locator;
  readonly privacyPolicyLink: Locator;
  readonly termsOfUseLink: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Header is inside a banner landmark
    const header = page.getByRole('banner');
    
    this.logo = header.getByRole('link', { name: 'Go to homepage' });
    this.productsLink = header.getByRole('button', { name: 'Products' });
    this.platformLink = header.getByRole('button', { name: 'Platform' });
    this.customersLink = header.getByRole('link', { name: 'Customers' });
    this.resourcesLink = header.getByRole('button', { name: 'Resources' });
    this.pricingLink = header.getByRole('link', { name: 'Pricing' });
    this.loginLink = header.getByRole('link', { name: 'Login' });
    this.scheduleDemoHeaderBtn = header.getByRole('link', { name: 'Schedule demo' });
    
    // Footer is inside a contentinfo landmark
    const footer = page.getByRole('contentinfo');
    
    this.footerEmailInput = footer.getByPlaceholder('Enter your work email');
    this.footerSubscribeBtn = footer.getByRole('button', { name: 'Subscribe' });
    this.privacyPolicyLink = footer.getByRole('link', { name: 'Privacy Policy' });
    this.termsOfUseLink = footer.getByRole('link', { name: 'Website Terms of Use' });
  }

  async navigateToPricing() {
    await this.pricingLink.click();
    await this.page.waitForURL(/.*pricing.*/);
  }

  async subscribeToNewsletter(email: string) {
    await this.footerEmailInput.scrollIntoViewIfNeeded();
    await this.footerEmailInput.fill(email);
    await this.footerSubscribeBtn.click();
  }
}
