import { Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class ElementActions {
  private readonly logger: Logger;

  constructor() {
    this.logger = new Logger('ElementActions');
  }

  async getCount(locator: Locator): Promise<number> {
    return locator.count();
  }

  async getText(locator: Locator): Promise<string> {
    return (await locator.textContent()) ?? '';
  }

  async getAllTexts(locator: Locator): Promise<string[]> {
    return locator.allTextContents();
  }

  async getInputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    return locator.getAttribute(name);
  }

  async getCSSProperty(locator: Locator, property: string): Promise<string> {
    return locator.evaluate(
      (el: HTMLElement, prop: string) => window.getComputedStyle(el).getPropertyValue(prop),
      property,
    );
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async isEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  async isChecked(locator: Locator): Promise<boolean> {
    return locator.isChecked();
  }

  async isEditable(locator: Locator): Promise<boolean> {
    return locator.isEditable();
  }

  async getInnerHTML(locator: Locator): Promise<string> {
    return locator.innerHTML();
  }

  async getNthElement(locator: Locator, index: number): Promise<Locator> {
    this.logger.debug(`Getting element at index ${index}`);
    return locator.nth(index);
  }

  async getFirstElement(locator: Locator): Promise<Locator> {
    return locator.first();
  }

  async getLastElement(locator: Locator): Promise<Locator> {
    return locator.last();
  }
}
