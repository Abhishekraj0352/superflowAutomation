import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';
import { Timeouts } from '../constants/Timeouts';

export class WaitActions {
  private readonly page: Page;
  private readonly logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger('WaitActions');
  }

  async waitForVisible(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug('Waiting for element to be visible');
    await locator.waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug('Waiting for element to be hidden');
    await locator.waitFor({ state: 'hidden', timeout });
  }

  async waitForAttached(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    await locator.waitFor({ state: 'attached', timeout });
  }

  async waitForDetached(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    await locator.waitFor({ state: 'detached', timeout });
  }

  async waitForNetworkIdle(timeout = Timeouts.NAVIGATION): Promise<void> {
    this.logger.debug('Waiting for network idle');
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async waitForDOMContentLoaded(timeout = Timeouts.NAVIGATION): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout });
  }

  async waitForURL(urlPattern: string | RegExp, timeout = Timeouts.NAVIGATION): Promise<void> {
    this.logger.debug(`Waiting for URL: ${urlPattern}`);
    await this.page.waitForURL(urlPattern, { timeout });
  }

  async waitForResponse(urlPattern: string | RegExp, timeout = Timeouts.LONG): Promise<void> {
    this.logger.debug(`Waiting for response: ${urlPattern}`);
    await this.page.waitForResponse(urlPattern, { timeout });
  }

  async waitForText(locator: Locator, text: string, timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug(`Waiting for text: "${text}"`);
    await locator.filter({ hasText: text }).waitFor({ state: 'visible', timeout });
  }

  async waitForCount(locator: Locator, count: number, timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug(`Waiting for element count: ${count}`);
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const actual = await locator.count();
      if (actual === count) return;
      await this.page.waitForTimeout(200);
    }
    throw new Error(`Timed out waiting for element count to be ${count}`);
  }

  async pause(ms: number): Promise<void> {
    this.logger.debug(`Pausing for ${ms}ms`);
    await this.page.waitForTimeout(ms);
  }
}
