import { test, expect } from '../src/fixture';
import { FileUtil } from '@pw-mono/framework';

/**
 * SauceDemo Smoke Tests
 * Package: @pw-mono/app-saucedemo
 * Target:  https://www.saucedemo.com
 */

interface SmokeData {
  validUser: { username: string; password: string };
  lockedUser: { username: string; password: string; expectedError: string };
  invalidUser: { username: string; password: string; expectedError: string };
  products: {
    backpack: { name: string; addToCartTestId: string; removeTestId: string };
    bikeLight: { name: string; addToCartTestId: string };
  };
}

const data = FileUtil.readJSON<SmokeData>('src/data/smokeData.json');

// ── Login ──────────────────────────────────────────────────────────────────

test.describe('Login', () => {
  test('login page renders all required elements', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.verifyPageLoaded();
  });

  test('valid credentials navigate to inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(data.validUser.username, data.validUser.password);
    await inventoryPage.verifyPageLoaded();
  });

  test('locked-out user sees error message', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(data.lockedUser.username, data.lockedUser.password);
    await loginPage.verifyErrorContains(data.lockedUser.expectedError);
  });

  test('invalid credentials show error message', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(data.invalidUser.username, data.invalidUser.password);
    await loginPage.verifyErrorContains(data.invalidUser.expectedError);
  });
});

// ── Inventory ──────────────────────────────────────────────────────────────

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginFlow }) => {
    await loginFlow.loginWithEnvCredentials();
  });

  test('shows 6 products', async ({ inventoryPage }) => {
    await inventoryPage.verifyProductCount(6);
  });

  test('sort Z→A reorders products', async ({ inventoryPage }) => {
    const before = await inventoryPage.getProductNames();
    await inventoryPage.sortBy('za');
    const after = await inventoryPage.getProductNames();
    expect(after[0]).not.toBe(before[0]);
    const sorted = [...after].sort((a, b) => b.localeCompare(a));
    expect(after).toEqual(sorted);
  });

  test('sort price low→high orders correctly', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getProductPrices();
    const numeric = prices.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...numeric].sort((a, b) => a - b);
    expect(numeric).toEqual(sorted);
  });
});

// ── Cart ───────────────────────────────────────────────────────────────────

test.describe('Cart', () => {
  test.beforeEach(async ({ loginFlow }) => {
    await loginFlow.loginWithEnvCredentials();
  });

  test('add product updates badge count', async ({ inventoryPage }) => {
    await inventoryPage.verifyCartBadgeHidden();
    await inventoryPage.addToCartByTestId(data.products.backpack.addToCartTestId);
    await inventoryPage.verifyCartBadge('1');
  });

  test('cart page shows added product', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCartByTestId(data.products.backpack.addToCartTestId);
    await inventoryPage.goToCart();
    await cartPage.verifyPageLoaded();
    await cartPage.verifyItemInCart(data.products.backpack.name);
    await cartPage.verifyCartItemCount(1);
  });

  test('adding two products shows badge count of 2', async ({ inventoryPage }) => {
    await inventoryPage.addToCartByTestId(data.products.backpack.addToCartTestId);
    await inventoryPage.addToCartByTestId(data.products.bikeLight.addToCartTestId);
    await inventoryPage.verifyCartBadge('2');
  });

  test('remove product clears badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCartByTestId(data.products.backpack.addToCartTestId);
    await inventoryPage.verifyCartBadge('1');
    await inventoryPage.removeFromCartByTestId(data.products.backpack.removeTestId);
    await inventoryPage.verifyCartBadgeHidden();
  });
});

// ── Logout ─────────────────────────────────────────────────────────────────

test.describe('Logout', () => {
  test('logout returns to login page', async ({ loginFlow, loginPage }) => {
    const inventoryPage = await loginFlow.loginWithEnvCredentials();
    await inventoryPage.logout();
    await loginPage.verifyPageLoaded();
  });
});
