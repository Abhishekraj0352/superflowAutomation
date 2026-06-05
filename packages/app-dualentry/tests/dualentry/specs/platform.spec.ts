import { test, expect } from '@playwright/test';
import { PlatformDropdownPage } from '../pages/PlatformDropdownPage';
import { platformDropdownData } from '../data/platformData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Platform Dropdown Suite @smokeTestDualEntry', () => {
  let platformPage: PlatformDropdownPage;

  test.beforeEach(async ({ page }) => {
    platformPage = new PlatformDropdownPage(page);
    await platformPage.navigate();
    await platformPage.dismissCookieConsent();
  });

  test('should open Platform dropdown on hover and click', async () => {
    await platformPage.openPlatformDropdown();
    await expect(platformPage.platformDropdown).toBeVisible();
  });

  test('should display all platform links in dropdown', async () => {
    await platformPage.openPlatformDropdown();

    for (const item of platformDropdownData) {
      const link = platformPage.getPlatformLinkByHref(item.href);
      await expect(link).toBeVisible();
    }
  });

  // Generate a test for each platform item: open in new tab, verify URL
  for (const item of platformDropdownData) {
    test(`should navigate to ${item.name} page and verify URL`, async ({ page, context }) => {
      await platformPage.openPlatformDropdown();

      const link = platformPage.getPlatformLinkByHref(item.href);
      await expect(link).toBeVisible();

      // Open in new tab using Ctrl+Click
      const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        link.click({ modifiers: ['Control'] }),
      ]);

      // Wait for the new page to navigate away from about:blank
      await newPage.waitForURL((url) => url.toString() !== 'about:blank', { timeout: 15000 });
      await newPage.waitForLoadState('domcontentloaded');

      // Verify URL contains the expected href path
      expect(newPage.url()).toContain(item.href);

      // Verify the page loaded successfully (non-empty title)
      const title = await newPage.title();
      expect(title.length).toBeGreaterThan(0);

      await newPage.close();
    });
  }
});
