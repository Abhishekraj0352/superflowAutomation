import { test as base, expect, TestInfo } from '@playwright/test';
import { Logger, WebActions, WaitActions, WebAssertions } from '@pw-mono/framework';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { LoginFlow } from './flows/LoginFlow';

/**
 * SauceDemo fixture — the single import point for all SauceDemo tests.
 *
 * Tests import { test, expect } from '../src/fixture'
 * The framework is consumed as a package — no relative ../../ paths in tests.
 */
export type SaucedemoFixtures = {
  logger: Logger;
  webActions: WebActions;
  waitActions: WaitActions;
  webAssertions: WebAssertions;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  loginFlow: LoginFlow;
};

export const test = base.extend<SaucedemoFixtures>({
  logger: async ({}, use, testInfo: TestInfo) => {
    await use(new Logger(testInfo.title));
  },
  webActions: async ({ page }, use) => {
    await use(new WebActions(page));
  },
  waitActions: async ({ page }, use) => {
    await use(new WaitActions(page));
  },
  webAssertions: async ({ page }, use) => {
    await use(new WebAssertions(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loginFlow: async ({ page }, use) => {
    await use(new LoginFlow(page));
  },
});

export { expect };
