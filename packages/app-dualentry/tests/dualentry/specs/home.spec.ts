import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { homePageData, headerData, footerData, bentoSectionData, ctaSectionData } from '../data/expectedData';

test.describe.configure({ mode: 'serial' });

test.describe('DualEntry Home Page Suite @smokeTestDualEntry', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.dismissCookieConsent();
  });

  test('should have correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(homePageData.pageTitle);
  });

  test('should display hero section with correct content', async () => {
    await expect(homePage.mainHeading).toBeVisible();
    await expect(homePage.mainHeading).toHaveText(/The AI ERP that\s*just works/);
    await expect(homePage.heroSubtext).toBeVisible();
    await expect(homePage.heroEmailInput).toBeVisible();
    await expect(homePage.heroDemoBtn).toBeVisible();
  });

  test('should display G2 badge with rating info', async () => {
    await expect(homePage.g2Badge).toBeVisible();
    await expect(homePage.g2Badge).toContainText(homePageData.g2Rating);
    await expect(homePage.g2Badge).toContainText(homePageData.g2Reviews);
  });

  test('should validate header navigation items are visible', async () => {
    await expect(homePage.productsLink).toBeVisible();
    await expect(homePage.platformLink).toBeVisible();
    await expect(homePage.customersLink).toBeVisible();
    await expect(homePage.resourcesLink).toBeVisible();
    await expect(homePage.pricingLink).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.scheduleDemoHeaderBtn).toBeVisible();
  });

  test('should have correct login link URL', async () => {
    await expect(homePage.loginLink).toHaveAttribute('href', headerData.loginUrl);
  });

  test('should have correct Schedule demo link URL', async () => {
    await expect(homePage.scheduleDemoHeaderBtn).toHaveAttribute('href', headerData.scheduleDemoUrl);
  });

  test('should navigate to pricing page via header', async ({ page }) => {
    await homePage.navigateToPricing();
    await expect(page).toHaveURL(/.*pricing.*/);
  });

  test('should display bento section with correct heading and cards', async ({ page }) => {
    await expect(homePage.bentoSectionHeading).toBeVisible();

    // Verify key bento cards
    for (const card of bentoSectionData.cards.slice(0, 3)) {
      await expect(page.getByRole('heading', { name: card.title, level: 3 }).first()).toBeVisible();
      await expect(page.getByText(card.description).first()).toBeVisible();
    }
  });

  test('should display General Ledger card with correct description', async ({ page }) => {
    await expect(homePage.generalLedgerCard).toBeVisible();
    await expect(page.getByText('Your full financial picture.').first()).toBeVisible();
  });

  test('should display Multi-Entity Management card', async () => {
    await expect(homePage.multiEntityCard).toBeVisible();
  });

  test('should display features section heading', async () => {
    await homePage.featuresSectionHeading.scrollIntoViewIfNeeded();
    await expect(homePage.featuresSectionHeading).toBeVisible();
  });

  test('should display integrations section', async () => {
    await homePage.integrationsHeading.scrollIntoViewIfNeeded();
    await expect(homePage.integrationsHeading).toBeVisible();
    await expect(homePage.integrationsLink).toBeVisible();
    await expect(homePage.integrationsLink).toContainText(homePageData.integrationsText);
  });

  test('should display CTA section with correct heading', async () => {
    await homePage.ctaHeading.scrollIntoViewIfNeeded();
    await expect(homePage.ctaHeading).toBeVisible();
    await expect(homePage.ctaHeading).toHaveText(ctaSectionData.heading);
  });

  test('should display footer with Privacy Policy and Terms links', async () => {
    await homePage.privacyPolicyLink.scrollIntoViewIfNeeded();
    await expect(homePage.privacyPolicyLink).toBeVisible();
    await expect(homePage.termsOfUseLink).toBeVisible();
  });

  test('should display footer product links', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    for (const linkText of footerData.productLinks.slice(0, 4)) {
      await expect(footer.getByRole('link', { name: linkText }).first()).toBeVisible();
    }
  });

  test('should display footer social media links', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    for (const label of footerData.socialLinks) {
      await expect(footer.getByRole('link', { name: label })).toBeVisible();
    }
  });

  test('should have footer subscribe form', async () => {
    await homePage.footerEmailInput.scrollIntoViewIfNeeded();
    await expect(homePage.footerEmailInput).toBeVisible();
    await expect(homePage.footerSubscribeBtn).toBeVisible();
  });

  test('should display copyright information in footer', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText(`© ${footerData.copyrightYear}`)).toBeVisible();
  });
});
