import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';
import { Timeouts } from '../constants/Timeouts';

export class WebActions {
  private readonly page: Page;
  private readonly logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger('WebActions');
  }

  async clickElement(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Click: ${description}`);
    await locator.waitFor({ state: 'visible', timeout: Timeouts.DEFAULT });
    await locator.click();
  }

  async typeText(locator: Locator, value: string, description = 'field'): Promise<void> {
    this.logger.debug(`Type into ${description}`);
    await locator.waitFor({ state: 'visible', timeout: Timeouts.DEFAULT });
    await locator.fill(value);
  }

  async clearAndType(locator: Locator, value: string, description = 'field'): Promise<void> {
    await locator.clear();
    await this.typeText(locator, value, description);
  }

  async selectDropdown(locator: Locator, value: string, description = 'dropdown'): Promise<void> {
    this.logger.debug(`Select "${value}" in ${description}`);
    await locator.selectOption(value);
  }

  async uploadFile(locator: Locator, filePath: string): Promise<void> {
    this.logger.debug(`Upload file: ${filePath}`);
    await locator.setInputFiles(filePath);
  }

  async hover(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Hover: ${description}`);
    await locator.hover();
  }

  async doubleClick(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Double-click: ${description}`);
    await locator.dblclick();
  }

  async rightClick(locator: Locator, description = 'element'): Promise<void> {
    this.logger.debug(`Right-click: ${description}`);
    await locator.click({ button: 'right' });
  }

  async pressKey(key: string): Promise<void> {
    this.logger.debug(`Press key: ${key}`);
    await this.page.keyboard.press(key);
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async getElementText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) ?? '';
  }

  async getAllTexts(locator: Locator): Promise<string[]> {
    return locator.allTextContents();
  }

  async getAttributeValue(locator: Locator, attribute: string): Promise<string | null> {
    return locator.getAttribute(attribute);
  }

  async isElementEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  async isElementVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async isElementChecked(locator: Locator): Promise<boolean> {
    return locator.isChecked();
  }

  async checkCheckbox(locator: Locator): Promise<void> {
    if (!(await locator.isChecked())) await locator.check();
  }

  async uncheckCheckbox(locator: Locator): Promise<void> {
    if (await locator.isChecked()) await locator.uncheck();
  }

  async dragAndDrop(source: Locator, target: Locator): Promise<void> {
    this.logger.debug('Drag and drop');
    await source.dragTo(target);
  }

  async acceptDialog(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  async dismissDialog(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.dismiss());
  }

  async switchToNewTab(): Promise<Page> {
    const [newPage] = await Promise.all([this.page.context().waitForEvent('page')]);
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }

  async executeScript<T>(script: string | ((...args: unknown[]) => T), ...args: unknown[]): Promise<T> {
    return this.page.evaluate(script as (...args: unknown[]) => T, ...args);
  }
}
