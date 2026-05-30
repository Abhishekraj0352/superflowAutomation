import { test as base, expect, TestInfo } from '@playwright/test';
import { Logger, WebActions, WaitActions, WebAssertions } from '@pw-mono/framework';
import { AgentsPage } from './pages/AgentsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AskAIPage } from './pages/AskAIPage';
import { HomePage } from './pages/HomePage';
import { SettingsPage } from './pages/SettingsPage';
import { SupportWidgetPage } from './pages/SupportWidgetPage';
import { UsersPage } from './pages/UsersPage';

export type SuperflowFixtures = {
  logger: Logger;
  webActions: WebActions;
  waitActions: WaitActions;
  webAssertions: WebAssertions;
  homePage: HomePage;
  analyticsPage: AnalyticsPage;
  agentsPage: AgentsPage;
  askAIPage: AskAIPage;
  usersPage: UsersPage;
  settingsPage: SettingsPage;
  supportWidget: SupportWidgetPage;
};

export const test = base.extend<SuperflowFixtures>({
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
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  analyticsPage: async ({ page }, use) => {
    await use(new AnalyticsPage(page));
  },
  agentsPage: async ({ page }, use) => {
    await use(new AgentsPage(page));
  },
  askAIPage: async ({ page }, use) => {
    await use(new AskAIPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },
  supportWidget: async ({ page }, use) => {
    await use(new SupportWidgetPage(page));
  },
});

export { expect };
