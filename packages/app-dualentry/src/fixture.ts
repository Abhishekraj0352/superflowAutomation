import { test as base, expect, TestInfo } from '@playwright/test';
import { Logger, WebActions, WaitActions, WebAssertions } from '@pw-mono/framework';

/**
 * Dual Entry fixture — the single import point for all Dual Entry tests.
 *
 * Tests import { test, expect } from '../src/fixture'
 * The framework is consumed as a package — no relative ../../ paths in tests.
 */
export type DualEntryFixtures = {
  logger: Logger;
  webActions: WebActions;
  waitActions: WaitActions;
  webAssertions: WebAssertions;
};

export const test = base.extend<DualEntryFixtures>({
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
});

export { expect };