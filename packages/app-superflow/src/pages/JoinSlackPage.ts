import { expect, Page, BrowserContext } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';
import expectedResults from '../data/joinSlackExpectedResults.json';

/**
 * JoinSlackPage — handles the new tab opened after clicking "Join Slack".
 *
 * This page object wraps the new tab's Page instance (not the main page).
 * Use `openFromContext()` to capture the new tab when clicking the link.
 */
export class JoinSlackPage extends BasePage {
  private readonly assertions: WebAssertions;

  constructor(page: Page) {
    super(page);
    this.assertions = new WebAssertions(page);
  }

  /**
   * Opens the Slack invite page by clicking "Join Slack" on the workspace sidebar.
   * Returns a new JoinSlackPage instance wrapping the new tab.
   */
  static async openFromContext(
    context: BrowserContext,
    clickAction: () => Promise<void>,
  ): Promise<JoinSlackPage> {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      clickAction(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    return new JoinSlackPage(newPage);
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  async verifySlackInviteURL(): Promise<void> {
    this.logger.info('Verifying Slack invite URL');
    expect(this.page.url()).toContain(expectedResults.urlFragment);
  }

  async verifyExactURL(): Promise<void> {
    expect(this.page.url()).toBe(expectedResults.expectedFullUrl);
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  async close(): Promise<void> {
    this.logger.info('Closing Slack invite tab');
    await this.page.close();
  }
}
