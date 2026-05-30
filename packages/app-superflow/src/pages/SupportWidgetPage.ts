import { expect, Page, FrameLocator } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';
import expectedResults from '../data/supportExpectedResults.json';

/**
 * SupportWidgetPage — handles the Intercom messenger widget.
 *
 * The Intercom widget may load inside an iframe or as a direct DOM region.
 * This page object handles both cases.
 */
export class SupportWidgetPage extends BasePage {
  private readonly assertions: WebAssertions;

  // The Intercom messenger region (may be in an iframe)
  private readonly messengerRegion = () =>
    this.page.locator('[role="region"][aria-label="Intercom messenger"]');
  private readonly messengerFrame = () =>
    this.page.frameLocator('iframe[name="intercom-messenger-frame"]');

  // Elements inside the messenger
  private readonly messagesHeading = () => this.getMessengerRoot().locator('h1');
  private readonly closeButton = () => this.getMessengerRoot().locator('[data-testid="close-button"]');
  private readonly homeTab = () => this.getMessengerRoot().locator('[data-testid="home"]');
  private readonly messagesTab = () => this.getMessengerRoot().locator('[data-testid="messages"]');
  private readonly helpTab = () => this.getMessengerRoot().locator('[data-testid="help"]');
  private readonly sendMessageButton = () =>
    this.getMessengerRoot().locator('[data-testid="send-a-message-button"]');
  private readonly conversationHistoryNotice = () =>
    this.getMessengerRoot().locator('[data-testid="conversation-history-notice"]');

  private messengerInIframe = false;

  constructor(page: Page) {
    super(page);
    this.assertions = new WebAssertions(page);
  }

  /**
   * Returns the correct root locator — either direct DOM or inside iframe.
   */
  private getMessengerRoot() {
    if (this.messengerInIframe) {
      return this.messengerFrame().locator('body');
    }
    return this.messengerRegion();
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  async waitForMessengerOpen(timeout = 15000): Promise<void> {
    this.logger.info('Waiting for Intercom messenger to open...');

    // Try direct DOM first
    try {
      await this.messengerRegion().waitFor({ state: 'visible', timeout: 5000 });
      this.messengerInIframe = false;
      this.logger.info('Messenger found in direct DOM');
      return;
    } catch {
      // Not in direct DOM, try iframe
    }

    // Try iframe
    try {
      const frame = this.page.locator('iframe[name="intercom-messenger-frame"]');
      await frame.waitFor({ state: 'visible', timeout });
      this.messengerInIframe = true;
      this.logger.info('Messenger found in iframe');
    } catch {
      throw new Error('Intercom messenger did not open within timeout');
    }
  }

  async closeMessenger(): Promise<void> {
    this.logger.info('Closing Intercom messenger');
    await this.closeButton().click();
  }

  async clickHomeTab(): Promise<void> {
    await this.homeTab().click();
  }

  async clickMessagesTab(): Promise<void> {
    await this.messagesTab().click();
  }

  async clickHelpTab(): Promise<void> {
    await this.helpTab().click();
  }

  async clickSendUsAMessage(): Promise<void> {
    this.logger.info('Clicking "Send us a message" button');
    await this.sendMessageButton().click();
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  async verifyMessengerVisible(): Promise<void> {
    if (this.messengerInIframe) {
      await expect(this.page.locator('iframe[name="intercom-messenger-frame"]')).toBeVisible();
    } else {
      await expect(this.messengerRegion()).toBeVisible();
    }
  }

  async verifyMessagesHeading(): Promise<void> {
    await expect(this.messagesHeading()).toContainText(expectedResults.messagesHeading);
  }

  async verifyNavigationTabs(): Promise<void> {
    await expect(this.homeTab()).toBeVisible();
    await expect(this.messagesTab()).toBeVisible();
    await expect(this.helpTab()).toBeVisible();
  }

  async verifySendUsAMessageButton(): Promise<void> {
    await expect(this.sendMessageButton()).toBeVisible();
    await expect(this.sendMessageButton()).toContainText(expectedResults.sendUsAMessage);
  }

  async verifyMessengerShell(): Promise<void> {
    await this.verifyMessengerVisible();
    await this.verifyMessagesHeading();
    await this.verifyNavigationTabs();
    await this.verifySendUsAMessageButton();
  }
}
