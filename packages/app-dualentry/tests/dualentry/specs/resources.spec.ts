import { test, expect } from '@playwright/test';
import { ResourcesDropdownPage } from '../pages/ResourcesDropdownPage';
import { resourcesDropdownData } from '../data/resourcesData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Resources Dropdown Suite @smokeTestDualEntry', () => {
  let resourcesPage: ResourcesDropdownPage;

  test.beforeEach(async ({ page }) => {
    resourcesPage = new ResourcesDropdownPage(page);
    await resourcesPage.navigate();
    await resourcesPage.dismissCookieConsent();
  });

  test('should open Resources dropdown on hover and click', async () => {
    await resourcesPage.openResourcesDropdown();
    await expect(resourcesPage.resourcesDropdown).toBeVisible();
  });

  test('should display all resource links in dropdown', async () => {
    await resourcesPage.openResourcesDropdown();

    for (const item of resourcesDropdownData) {
      const link = resourcesPage.getResourceLinkByHref(item.href);
      await expect(link).toBeVisible();
    }
  });

  for (const item of resourcesDropdownData) {
    test(`should navigate to ${item.name} page and verify URL`, async ({ page, context }) => {
      await resourcesPage.openResourcesDropdown();

      const link = resourcesPage.getResourceLinkByHref(item.href);
      await expect(link).toBeVisible();

      const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        link.click({ modifiers: ['Control'] }),
      ]);

      await newPage.waitForURL((url) => url.toString() !== 'about:blank', { timeout: 15000 });
      await newPage.waitForLoadState('domcontentloaded');

      expect(newPage.url()).toContain(item.href);

      const title = await newPage.title();
      expect(title.length).toBeGreaterThan(0);

      await newPage.close();
    });
  }
});
