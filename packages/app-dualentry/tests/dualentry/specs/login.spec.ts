import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginPageData } from '../data/loginData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Login Suite @smokeTestDualEntry', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.dismissCookieConsent();
  });

  test('should display Login link in header', async () => {
    await expect(loginPage.loginNavLink).toBeVisible();
  });

  test('should have correct href and target on Login link', async () => {
    await expect(loginPage.loginNavLink).toHaveAttribute('href', loginPageData.loginLinkHref);
    await expect(loginPage.loginNavLink).toHaveAttribute('target', loginPageData.loginLinkTarget);
  });

  test('should open login page in new tab and display Welcome heading', async ({ context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      loginPage.loginNavLink.click(),
    ]);

    await newPage.waitForURL((url) => url.toString() !== 'about:blank', { timeout: 15000 });
    await newPage.waitForLoadState('domcontentloaded');

    // Verify URL is the app domain
    expect(newPage.url()).toMatch(loginPageData.expectedUrlPattern);

    // Verify "Welcome to DualEntry" heading
    await expect(newPage.getByRole('heading', { name: loginPageData.welcomeHeading })).toBeVisible({ timeout: 15000 });

    // Verify logo is present
    await expect(newPage.getByAltText(loginPageData.logoAlt)).toBeVisible();

    await newPage.close();
  });
});
