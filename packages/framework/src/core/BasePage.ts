import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/Logger';
import { Timeouts } from '../constants/Timeouts';

/**
 * BasePage — the foundation for all page objects.
 * All page objects in any app package must extend this class.
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected readonly logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger(this.constructor.name);
  }

  async goto(path: string): Promise<void> {
    this.logger.info(`Navigating to: ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  getCurrentURL(): string {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async reload(): Promise<void> {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  protected locate(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected locateByRole(
    role: Parameters<Page['getByRole']>[0],
    options?: Parameters<Page['getByRole']>[1],
  ): Locator {
    return this.page.getByRole(role, options);
  }

  protected locateByText(text: string, exact = false): Locator {
    return this.page.getByText(text, { exact });
  }

  protected locateByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected locateByLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  protected locateByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  async waitForVisible(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  async waitForEnabled(locator: Locator, timeout = Timeouts.DEFAULT): Promise<void> {
    await expect(locator).toBeEnabled({ timeout });
  }

  async click(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Clicking: ${description}`);
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fill(locator: Locator, value: string, description = 'field'): Promise<void> {
    this.logger.debug(`Filling "${description}" with value`);
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  async type(locator: Locator, value: string, description = 'field'): Promise<void> {
    this.logger.debug(`Typing into "${description}"`);
    await locator.waitFor({ state: 'visible' });
    await locator.pressSequentially(value);
  }

  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async hover(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Hovering over: ${description}`);
    await locator.hover();
  }

  async pressKey(key: string): Promise<void> {
    this.logger.debug(`Pressing key: ${key}`);
    await this.page.keyboard.press(key);
  }

  async selectOption(locator: Locator, value: string, description = 'dropdown'): Promise<void> {
    this.logger.debug(`Selecting "${value}" in ${description}`);
    await locator.selectOption(value);
  }

  async uploadFile(locator: Locator, filePath: string): Promise<void> {
    this.logger.debug(`Uploading file: ${filePath}`);
    await locator.setInputFiles(filePath);
  }

  async doubleClick(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Double-clicking: ${description}`);
    await locator.dblclick();
  }

  async clearAndFill(locator: Locator, value: string, description = 'field'): Promise<void> {
    await locator.clear();
    await this.fill(locator, value, description);
  }

  async expectURLContains(substring: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(substring));
  }

  async expectTitle(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async expectTitleContains(substring: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(substring));
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    this.logger.info(`Taking screenshot: ${name}`);
    return this.page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
  }
}
