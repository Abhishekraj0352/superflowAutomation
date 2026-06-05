import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Hero Section
  readonly mainHeading: Locator;
  readonly heroSubtext: Locator;
  readonly heroEmailInput: Locator;
  readonly heroDemoBtn: Locator;
  readonly g2Badge: Locator;

  // Bento Section
  readonly bentoSectionHeading: Locator;
  readonly generalLedgerCard: Locator;
  readonly multiEntityCard: Locator;

  // Features Section
  readonly featuresSectionHeading: Locator;

  // CTA Section
  readonly ctaHeading: Locator;
  readonly ctaEmailInput: Locator;
  readonly ctaDemoBtn: Locator;

  // Integrations Section
  readonly integrationsHeading: Locator;
  readonly integrationsLink: Locator;

  constructor(page: Page) {
    super(page);

    // Hero
    this.mainHeading = page.getByRole('heading', { name: 'The AI ERP that just works' });
    this.heroSubtext = page.locator('.hero-v3_layout').getByText('Seamless by design');
    this.heroEmailInput = page.getByRole('main').getByPlaceholder('Enter your work email').first();
    this.heroDemoBtn = page.getByRole('main').getByRole('button', { name: 'Schedule demo' }).first();
    this.g2Badge = page.getByRole('link', { name: /4\.9 stars.*120\+ reviews/ });

    // Bento
    this.bentoSectionHeading = page.getByRole('heading', { name: 'The accounting suite that runs while you lead.' });
    this.generalLedgerCard = page.getByRole('link', { name: /General Ledger.*Your full financial picture/ });
    this.multiEntityCard = page.getByRole('link', { name: /Multi-Entity Management.*One view, every entity/ });

    // Features
    this.featuresSectionHeading = page.getByRole('heading', { name: 'The full picture. Not just a piece of it.' });

    // CTA
    this.ctaHeading = page.getByRole('heading', { name: "The last ERP decision you'll ever make." });
    this.ctaEmailInput = page.getByRole('main').getByPlaceholder('Enter your work email').last();
    this.ctaDemoBtn = page.getByRole('main').getByRole('button', { name: 'Schedule demo' }).last();

    // Integrations
    this.integrationsHeading = page.getByRole('heading', { name: "Whatever you're running, we connect to it." });
    this.integrationsLink = page.getByRole('link', { name: /Explore 13,000\+ integrations/ });
  }

  async navigate() {
    await this.page.goto('https://www.dualentry.com/', { waitUntil: 'domcontentloaded' });
  }

  async dismissCookieConsent() {
    const acceptBtn = this.page.getByRole('button', { name: 'Accept' }).first();
    if (await acceptBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await acceptBtn.click();
    }
  }
}
