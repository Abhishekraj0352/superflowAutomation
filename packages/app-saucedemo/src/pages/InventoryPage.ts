import { Page } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';

export class InventoryPage extends BasePage {
  private readonly assert: WebAssertions;

  private readonly pageTitle = () => this.locate('[data-test="title"]');
  private readonly inventoryList = () => this.locate('[data-test="inventory-list"]');
  private readonly inventoryItems = () => this.locate('[data-test="inventory-item"]');
  private readonly cartLink = () => this.locate('[data-test="shopping-cart-link"]');
  private readonly cartBadge = () => this.locate('[data-test="shopping-cart-badge"]');
  private readonly sortDropdown = () => this.locate('[data-test="product-sort-container"]');
  private readonly openMenuButton = () => this.locate('#react-burger-menu-btn');
  private readonly logoutLink = () => this.locate('[data-test="logout-sidebar-link"]');
  private readonly itemNames = () => this.locate('[data-test="inventory-item-name"]');
  private readonly itemPrices = () => this.locate('[data-test="inventory-item-price"]');

  constructor(page: Page) {
    super(page);
    this.assert = new WebAssertions(page);
  }

  async addToCartByTestId(productTestId: string): Promise<void> {
    this.logger.info(`Adding to cart: ${productTestId}`);
    await this.click(this.locate(`[data-test="${productTestId}"]`), productTestId);
  }

  async removeFromCartByTestId(productTestId: string): Promise<void> {
    await this.click(this.locate(`[data-test="${productTestId}"]`), productTestId);
  }

  async goToCart(): Promise<void> {
    await this.click(this.cartLink(), 'cart link');
  }

  async sortBy(value: string): Promise<void> {
    this.logger.info(`Sorting by: ${value}`);
    await this.selectOption(this.sortDropdown(), value, 'sort dropdown');
  }

  async logout(): Promise<void> {
    this.logger.info('Logging out');
    await this.click(this.openMenuButton(), 'open menu');
    await this.waitForVisible(this.logoutLink());
    await this.click(this.logoutLink(), 'logout link');
  }

  async getProductNames(): Promise<string[]> {
    return this.itemNames().allTextContents();
  }

  async getProductPrices(): Promise<string[]> {
    return this.itemPrices().allTextContents();
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems().count();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.assert.expectURLContains('inventory');
    await this.assert.expectVisible(this.inventoryList(), 'inventory list');
    await this.assert.expectText(this.pageTitle(), 'Products', 'page title');
  }

  async verifyProductCount(count: number): Promise<void> {
    await this.assert.expectCount(this.inventoryItems(), count, 'inventory items');
  }

  async verifyCartBadge(count: string): Promise<void> {
    await this.assert.expectText(this.cartBadge(), count, 'cart badge');
  }

  async verifyCartBadgeHidden(): Promise<void> {
    await this.assert.expectHidden(this.cartBadge(), 'cart badge');
  }
}
