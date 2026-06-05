import { test, expect } from '@playwright/test';
import { ProductsDropdownPage } from '../pages/ProductsDropdownPage';
import { productsDropdownData, type ProductItem } from '../data/productsData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Products Dropdown Suite @smokeTestDualEntry', () => {
  let productsPage: ProductsDropdownPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsDropdownPage(page);
    await productsPage.navigate();
    await productsPage.dismissCookieConsent();
  });

  test('should open Products dropdown on hover and click', async () => {
    await productsPage.openProductsDropdown();
    await expect(productsPage.productsDropdown).toBeVisible();
  });

  test('should display all product links in dropdown', async () => {
    await productsPage.openProductsDropdown();

    for (const product of productsDropdownData) {
      const link = productsPage.getProductLinkByHref(product.href);
      await expect(link).toBeVisible();
    }
  });

  // Generate a test for each product: click opens in new tab, verify URL
  for (const product of productsDropdownData) {
    test(`should navigate to ${product.name} page and verify URL`, async ({ page, context }) => {
      await productsPage.openProductsDropdown();

      const productLink = productsPage.getProductLinkByHref(product.href);
      await expect(productLink).toBeVisible();

      // Open in new tab using Ctrl+Click
      const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        productLink.click({ modifiers: ['Control'] }),
      ]);

      // Wait for the new page to actually navigate (not about:blank)
      await newPage.waitForURL((url) => url.toString() !== 'about:blank', { timeout: 15000 });
      await newPage.waitForLoadState('domcontentloaded');

      // Verify URL contains the expected href path
      expect(newPage.url()).toContain(product.href);

      // Verify the page loaded successfully (non-empty title)
      const title = await newPage.title();
      expect(title.length).toBeGreaterThan(0);

      await newPage.close();
    });
  }
});
