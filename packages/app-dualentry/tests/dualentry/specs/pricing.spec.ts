import { test, expect } from '@playwright/test';
import { PricingPage } from '../pages/PricingPage';
import { pricingPageData, pricingPlans } from '../data/pricingData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Pricing Page Suite @smokeTestDualEntry', () => {
  let pricingPage: PricingPage;

  test.beforeEach(async ({ page }) => {
    pricingPage = new PricingPage(page);
    await pricingPage.navigate();
    await pricingPage.dismissCookieConsent();
    await pricingPage.navigateToPricingFromHeader();
  });

  test('should navigate to Pricing page from header', async ({ page }) => {
    await expect(page).toHaveURL(pricingPageData.expectedUrlPattern);
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });

  test('should display pricing cards container', async () => {
    await expect(pricingPage.pricingCardsContainer).toBeVisible();
  });

  test('should display 3 pricing plan cards', async ({ page }) => {
    const cards = page.locator('.pricing-plans-v3_card');
    await expect(cards).toHaveCount(3);
  });

  test('should display DualEntry base plan description', async ({ page }) => {
    const basePlan = pricingPlans[0];
    await expect(page.getByText(basePlan.description)).toBeVisible();
  });

  test('should display DualEntry Plus plan description', async ({ page }) => {
    const plusPlan = pricingPlans[1];
    await expect(page.getByText(plusPlan.description)).toBeVisible();
  });

  test('should display DualEntry Ultra plan description', async ({ page }) => {
    const ultraPlan = pricingPlans[2];
    await expect(page.getByText(ultraPlan.description)).toBeVisible();
  });

  test('should display key features for base plan', async ({ page }) => {
    for (const feature of pricingPlans[0].features) {
      await expect(page.getByText(feature).first()).toBeVisible();
    }
  });

  test('should display key features for Ultra plan', async ({ page }) => {
    for (const feature of pricingPlans[2].features) {
      await expect(page.getByText(feature).first()).toBeVisible();
    }
  });

  test('should have Schedule demo buttons for all plans', async () => {
    await expect(pricingPage.scheduleDemoBtns).toHaveCount(3);
  });

  test('should have Schedule demo buttons linking to /demo', async ({ page }) => {
    const demoLinks = pricingPage.pricingCardsContainer.getByRole('link', { name: 'Schedule demo' });
    const count = await demoLinks.count();
    for (let i = 0; i < count; i++) {
      await expect(demoLinks.nth(i)).toHaveAttribute('href', '/demo');
    }
  });

  test('should have Compare all features links', async () => {
    const count = await pricingPage.compareAllFeaturesLinks.count();
    expect(count).toBe(3);
  });
});
