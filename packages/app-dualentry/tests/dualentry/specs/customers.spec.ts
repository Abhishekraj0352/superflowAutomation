import { test, expect } from '@playwright/test';
import { CustomersPage } from '../pages/CustomersPage';
import { customersPageData } from '../data/customersData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Customers Page Suite @smokeTestDualEntry', () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    customersPage = new CustomersPage(page);
    await customersPage.navigate();
    await customersPage.dismissCookieConsent();
  });

  test('should display Customers link in header navigation', async () => {
    await expect(customersPage.customersNavLink).toBeVisible();
    await expect(customersPage.customersNavLink).toHaveAttribute('href', customersPageData.url);
  });

  test('should navigate to Customers page on click', async ({ page }) => {
    await customersPage.navigateToCustomers();
    await expect(page).toHaveURL(customersPageData.expectedUrlPattern);
  });

  test('should load Customers page with valid title', async ({ page }) => {
    await customersPage.navigateToCustomers();
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });

  test('should display header navigation on Customers page', async () => {
    await customersPage.navigateToCustomers();
    await expect(customersPage.productsLink).toBeVisible();
    await expect(customersPage.pricingLink).toBeVisible();
    await expect(customersPage.loginLink).toBeVisible();
    await expect(customersPage.scheduleDemoHeaderBtn).toBeVisible();
  });
});
