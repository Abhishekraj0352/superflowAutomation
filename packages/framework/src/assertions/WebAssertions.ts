import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';
import { Timeouts } from '../constants/Timeouts';

export class WebAssertions {
  private readonly page: Page;
  readonly logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger('WebAssertions');
  }

  async expectVisible(locator: Locator, description = 'element', timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug(`Assert visible: ${description}`);
    await expect(locator, `Expected "${description}" to be visible`).toBeVisible({ timeout });
  }

  async expectHidden(locator: Locator, description = 'element', timeout = Timeouts.DEFAULT): Promise<void> {
    this.logger.debug(`Assert hidden: ${description}`);
    await expect(locator, `Expected "${description}" to be hidden`).toBeHidden({ timeout });
  }

  async expectEnabled(locator: Locator, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" to be enabled`).toBeEnabled();
  }

  async expectDisabled(locator: Locator, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" to be disabled`).toBeDisabled();
  }

  async expectText(locator: Locator, expectedText: string, description = 'element'): Promise<void> {
    this.logger.debug(`Assert text on ${description}: "${expectedText}"`);
    await expect(locator, `Expected "${description}" to have text "${expectedText}"`).toHaveText(expectedText);
  }

  async expectTextContains(locator: Locator, substring: string, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" to contain text "${substring}"`).toContainText(substring);
  }

  async expectValue(locator: Locator, expectedValue: string, description = 'input'): Promise<void> {
    await expect(locator, `Expected "${description}" to have value "${expectedValue}"`).toHaveValue(expectedValue);
  }

  async expectCount(locator: Locator, count: number, description = 'elements'): Promise<void> {
    this.logger.debug(`Assert count of ${description}: ${count}`);
    await expect(locator, `Expected ${count} "${description}" elements`).toHaveCount(count);
  }

  async expectAttribute(locator: Locator, attribute: string, value: string, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" attribute "${attribute}" to be "${value}"`).toHaveAttribute(attribute, value);
  }

  async expectChecked(locator: Locator, description = 'checkbox'): Promise<void> {
    await expect(locator, `Expected "${description}" to be checked`).toBeChecked();
  }

  async expectUnchecked(locator: Locator, description = 'checkbox'): Promise<void> {
    await expect(locator, `Expected "${description}" to be unchecked`).not.toBeChecked();
  }

  async expectURLContains(substring: string): Promise<void> {
    this.logger.debug(`Assert URL contains: "${substring}"`);
    await expect(this.page, `Expected URL to contain "${substring}"`).toHaveURL(new RegExp(substring));
  }

  async expectExactURL(url: string): Promise<void> {
    await expect(this.page, `Expected URL to be "${url}"`).toHaveURL(url);
  }

  async expectTitleContains(substring: string): Promise<void> {
    await expect(this.page, `Expected title to contain "${substring}"`).toHaveTitle(new RegExp(substring));
  }

  async expectPageLoaded(expectedURLFragment?: string): Promise<void> {
    this.logger.debug('Assert page loaded');
    await expect(this.page).not.toHaveURL('about:blank');
    if (expectedURLFragment) await this.expectURLContains(expectedURLFragment);
  }

  async expectFocused(locator: Locator, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" to be focused`).toBeFocused();
  }

  async expectNotVisible(locator: Locator, description = 'element'): Promise<void> {
    await expect(locator, `Expected "${description}" not to be visible`).not.toBeVisible();
  }
}
