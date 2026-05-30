import { Page } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';

export class CartPage extends BasePage {
  private readonly assert: WebAssertions;

  private readonly pageTitle = () => this.locate('[data-test="title"]');
  private readonly cartItems = () => this.locate('.cart_item');
  private readonly cartItemNames = () => this.locate('[data-test="inventory-item-name"]');
  private readonly checkoutButton = () => this.locate('[data-test="checkout"]');
  private readonly continueShoppingButton = () => this.locate('[data-test="continue-shopping"]');

  constructor(page: Page) {
    super(page);
    this.assert = new WebAssertions(page);
  }

  async goto(): Promise<void> {
    await super.goto('/cart.html');
    await this.verifyPageLoaded();
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton(), 'continue shopping');
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton(), 'checkout button');
  }

  async getCartItemNames(): Promise<string[]> {
    return this.cartItemNames().allTextContents();
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems().count();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.assert.expectURLContains('cart');
    await this.assert.expectText(this.pageTitle(), 'Your Cart', 'page title');
  }

  async verifyItemInCart(productName: string): Promise<void> {
    await this.assert.expectVisible(this.locateByText(productName, true), `cart item: ${productName}`);
  }

  async verifyCartEmpty(): Promise<void> {
    await this.assert.expectCount(this.cartItems(), 0, 'cart items');
  }

  async verifyCartItemCount(count: number): Promise<void> {
    await this.assert.expectCount(this.cartItems(), count, 'cart items');
  }
}
