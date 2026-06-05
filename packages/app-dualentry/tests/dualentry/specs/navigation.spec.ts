import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { PricingPage } from '../pages/PricingPage';

test.describe('DualEntry Cross-Page Navigation Suite', () => {
  test('should navigate between all pages using inherited header navigation', async ({ page }) => {
    // Start from home page
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.verifyHeaderIsVisible();

    // Navigate to products using inherited navigation
    await homePage.productsLink.click();
    await page.waitForURL(/.*products/);
    
    // Verify we're on products page and can use its functionality
    const productsPage = new ProductsPage(page);
    await expect(productsPage.productsHeading).toBeVisible();

    // Navigate to pricing using inherited navigation
    await productsPage.navigateToPricing();
    
    // Verify we're on pricing page and can use its functionality
    const pricingPage = new PricingPage(page);
    await expect(pricingPage.pricingHeading).toBeVisible();

    // Navigate back to home using inherited logo click
    await pricingPage.logo.click();
    await page.waitForURL('https://www.dualentry.com/');
    
    // Verify we're back on home page
    await expect(homePage.mainHeading).toBeVisible();
  });

  test('should verify consistent header and footer across all pages', async ({ page }) => {
    const pages = [
      { pageClass: HomePage, url: 'https://www.dualentry.com/' },
      { pageClass: ProductsPage, url: 'https://www.dualentry.com/products' },
      { pageClass: PricingPage, url: 'https://www.dualentry.com/pricing' }
    ];

    for (const { pageClass, url } of pages) {
      const pageInstance = new pageClass(page);
      await page.goto(url);
      
      // Verify header is consistent across all pages
      await pageInstance.verifyHeaderIsVisible();
      
      // Verify footer elements are accessible on all pages
      await expect(pageInstance.privacyPolicyLink).toBeVisible();
      await expect(pageInstance.termsOfUseLink).toBeVisible();
      await expect(pageInstance.footerEmailInput).toBeVisible();
    }
  });

  test('should test demo scheduling from multiple page contexts', async ({ page }) => {
    // Test demo scheduling from home page
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.submitHeroDemoRequest('home-demo@company.com');

    // Navigate to products and test header demo button
    const productsPage = new ProductsPage(page);
    await productsPage.navigate();
    await productsPage.scheduleDemoHeaderBtn.click();

    // Navigate to pricing and test header demo button
    const pricingPage = new PricingPage(page);
    await pricingPage.navigate();
    await pricingPage.scheduleDemoHeaderBtn.click();
  });
});