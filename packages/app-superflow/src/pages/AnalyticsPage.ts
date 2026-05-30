import { expect, Locator, Page } from '@playwright/test';
import { WorkspacePage } from './WorkspacePage';
import expectedResults from '../data/analyticsExpectedResults.json';

export type AnalyticsTab = 'Overview' | 'For me' | 'People' | 'Past Data';

const analyticsTabRoutes: Record<AnalyticsTab, string> = {
  Overview: '/analytics/team',
  'For me': '/analytics/for-me',
  People: '/analytics/people',
  'Past Data': '/analytics/past-data',
};

export class AnalyticsPage extends WorkspacePage {
  protected readonly analyticsRoot = () => this.locate('app-analytics-page');
  protected readonly heading = () => this.analyticsRoot().getByRole('heading', { name: 'Analytics' });
  protected readonly dateRangeDropdown = () => this.analyticsRoot().locator('.dropdown-selected');
  protected readonly overviewBanner = () => this.analyticsRoot().locator('.team-tab__banner');
  protected readonly pastTabLink = () => this.analyticsRoot().getByRole('button', { name: 'Past Tab' });
  protected readonly noPastDataMessage = () => this.analyticsRoot().getByText('No past data analytics available yet. Data may still be processing.');
  protected readonly goToOverviewTabButton = () => this.analyticsRoot().getByRole('button', { name: 'Go to Overview Tab' });
  protected readonly visibleContent = () => this.analyticsRoot().locator('.analytics-page__content, app-past-data-tab');

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto('/analytics');
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await expect(this.page).toHaveURL(/.*\/analytics/);
  }

  async selectTab(tab: AnalyticsTab): Promise<void> {
    await this.click(this.tab(tab), `${tab} analytics tab`);
    await this.page.waitForURL(`**${analyticsTabRoutes[tab]}**`, { timeout: 15000 });
  }

  async goToOverviewFromPastData(): Promise<void> {
    await this.click(this.goToOverviewTabButton(), 'go to overview tab');
  }

  protected tab(tab: AnalyticsTab): Locator {
    return this.analyticsRoot().getByRole('button', { name: tab });
  }

  async verifyAnalyticsShell(): Promise<void> {
    await this.verifyPageLoaded();
    await expect(this.heading()).toHaveText(expectedResults.heading);
    await expect(this.dateRangeDropdown()).toContainText(expectedResults.dateRange);
    
    await expect(this.tab('Overview')).toBeVisible();
    await expect(this.tab('For me')).toBeVisible();
    await expect(this.tab('People')).toBeVisible();
    await expect(this.tab('Past Data')).toBeVisible();
  }

  async verifyOverviewLabels(): Promise<void> {
    for (const label of expectedResults.tabs.overview.labels) {
      await expect(this.analyticsRoot()).toContainText(label, { timeout: 30000 });
    }
  }

  async verifyForMeLabels(): Promise<void> {
    for (const label of expectedResults.tabs.forMe.labels) {
      await expect(this.analyticsRoot()).toContainText(label, { timeout: 30000 });
    }
  }

  async verifyPeopleLabels(): Promise<void> {
    for (const label of expectedResults.tabs.people.labels) {
      await expect(this.analyticsRoot()).toContainText(label, { timeout: 30000 });
    }
  }

  async verifyPastDataTab(): Promise<void> {
    await expect(this.noPastDataMessage()).toBeVisible();
    await expect(this.goToOverviewTabButton()).toBeVisible();
  }

  async verifyTabVisible(tab: AnalyticsTab): Promise<void> {
    await expect(this.tab(tab)).toBeVisible();
  }

  async verifyStatusGraphVisible(): Promise<void> {
    await expect(this.analyticsRoot()).toContainText(expectedResults.tabs.overview.statusGraphLabel, { timeout: 30000 });
  }

  async verifyOverviewBanner(): Promise<void> {
    await expect(this.overviewBanner()).toContainText(expectedResults.tabs.overview.labels[1]);
  }
}
