import { Locator, Page } from '@playwright/test';
import { BasePage, WebAssertions } from '@pw-mono/framework';
import { superflowConfig } from '../config/superflow.config';

export type WorkspaceNavigationItem = 'Home' | 'Analytics' | 'Agents' | 'Ask AI' | 'Users' | 'Settings';

export type WorkspaceShellExpectation = {
  appName: string;
  workspaceName: string;
  userName: string;
  navigationItems: WorkspaceNavigationItem[];
  supportLabel: string;
  slackLabel: string;
  jumpToProjectPlaceholder: string;
};

const workspaceRoutes: Record<WorkspaceNavigationItem, string> = {
  Home: superflowConfig.routes.home,
  Analytics: superflowConfig.routes.analytics,
  Agents: superflowConfig.routes.agents,
  'Ask AI': superflowConfig.routes.askAi,
  Users: superflowConfig.routes.users,
  Settings: superflowConfig.routes.settings,
};
``
/**
 * Shared authenticated workspace shell for Superflow pages.
 * Feature pages should extend this class to reuse navigation and header behavior.
 */
export abstract class WorkspacePage extends BasePage {
  protected readonly assertions: WebAssertions;

  protected readonly appLogo = () => this.locate('img[alt="Superflow Logo"]').first();
  protected readonly trialBanner = () => this.locate('.trial-banner');
  protected readonly topUpgradeButton = () => this.locateByRole('button', { name: 'UPGRADE NOW' });
  protected readonly workspaceSwitcher = () => this.locate('.workspace-switcher');
  protected readonly workspaceSwitcherButton = () => this.workspaceSwitcher().locator('[role="button"]');
  protected readonly renameWorkspaceButton = () => this.locateByRole('button', { name: 'Rename workspace' });
  protected readonly cancelRenameWorkspaceButton = () => this.locateByRole('button', { name: 'Cancel rename' });
  protected readonly jumpToProjectInput = () => this.locate('app-search-project input[placeholder="Jump to project..."]');
  protected readonly notificationsButton = () =>
    this.locateByRole('button', { name: 'Notifications panel - 0 unread notifications' });
  protected readonly supportLink = () => this.locateByRole('link', { name: 'Support' });
  protected readonly joinSlackLink = () => this.locateByRole('link', { name: 'Join Slack' });
  protected readonly userAvatar = () => this.locate('img[alt="User avatar"]');
  protected readonly userName = () => this.locate('.profile-display-name');
  protected readonly signOutButton = () => this.locate('.profile-signout');
  protected readonly sidebarToggle = () => this.locate('.toggle-sidebar');
  protected readonly nudgeBanner = () => this.locate('.nudge');
  protected readonly nudgeHeading = () => this.nudgeBanner().locator('h4');
  protected readonly nudgeCollapseButton = () => this.nudgeBanner().locator('.nudge-collapse-button');
  protected readonly nudgeUpgradeButton = () => this.nudgeBanner().locator('.nudge-upgrade-button');
  protected readonly sidebarProfile = () => this.locate('.sidebar-profile');
  protected readonly profileAvatar = () => this.sidebarProfile().locator('img[alt="User avatar"]');
  protected readonly profileDisplayName = () => this.sidebarProfile().locator('.profile-display-name');
  protected readonly profileSignOut = () => this.sidebarProfile().locator('.profile-signout');

  constructor(page: Page) {
    super(page);
    this.assertions = new WebAssertions(page);
  }

  async gotoWorkspaceHome(): Promise<void> {
    await super.goto(superflowConfig.routes.home);
    await this.verifyWorkspaceLoaded();
  }

  async navigateTo(item: WorkspaceNavigationItem): Promise<void> {
    this.logger.info(`Navigating to workspace item: ${item}`);
    await this.click(this.navigationLink(item), `${item} navigation link`);
    await this.assertions.expectURLContains(workspaceRoutes[item]);
  }

  async goToHome(): Promise<void> {
    await this.navigateTo('Home');
  }

  async goToAnalytics(): Promise<void> {
    await this.navigateTo('Analytics');
  }

  async goToAgents(): Promise<void> {
    await this.navigateTo('Agents');
  }

  async goToAskAI(): Promise<void> {
    await this.navigateTo('Ask AI');
  }

  async goToUsers(): Promise<void> {
    await this.navigateTo('Users');
  }

  async goToSettings(): Promise<void> {
    await this.navigateTo('Settings');
  }

  async openWorkspaceSwitcher(): Promise<void> {
    await this.click(this.workspaceSwitcherButton(), 'workspace switcher');
  }

  async startWorkspaceRename(): Promise<void> {
    await this.click(this.renameWorkspaceButton(), 'rename workspace');
  }

  async cancelWorkspaceRename(): Promise<void> {
    await this.click(this.cancelRenameWorkspaceButton(), 'cancel workspace rename');
  }

  async openWorkspaceSwitcherRenameMode(): Promise<void> {
    await this.openWorkspaceSwitcher();
    await this.assertions.expectVisible(this.renameWorkspaceButton(), 'rename workspace button');
    await this.startWorkspaceRename();
    await this.assertions.expectVisible(this.cancelRenameWorkspaceButton(), 'cancel rename button');
  }

  async cancelWorkspaceRenameAndVerifyName(workspaceName: string): Promise<void> {
    await this.cancelWorkspaceRename();
    await this.verifyWorkspaceName(workspaceName);
  }

  async jumpToProject(projectName: string): Promise<void> {
    await this.fill(this.jumpToProjectInput(), projectName, 'jump to project');
  }

  async clearProjectJump(): Promise<void> {
    await this.clearAndFill(this.jumpToProjectInput(), '', 'jump to project');
  }

  async openNotifications(): Promise<void> {
    await this.click(this.notificationsButton(), 'notifications');
  }

  async openSupport(): Promise<void> {
    await this.click(this.supportLink(), 'support link');
  }

  async joinSlack(): Promise<void> {
    await this.click(this.joinSlackLink(), 'join slack link');
  }

  async upgradeFromTrialBanner(): Promise<void> {
    await this.click(this.topUpgradeButton(), 'trial banner upgrade');
  }

  async verifyWorkspaceShell(expected: WorkspaceShellExpectation): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await this.assertions.expectVisible(this.appLogo(), `${expected.appName} logo`);
    await this.assertions.expectTextContains(this.workspaceSwitcher(), expected.workspaceName, 'workspace switcher');
    await this.verifyUserVisible(expected.userName);
    await this.assertions.expectAttribute(
      this.jumpToProjectInput(),
      'placeholder',
      expected.jumpToProjectPlaceholder,
      'jump to project input',
    );

    for (const item of expected.navigationItems) {
      await this.verifyNavigationVisible(item);
    }

    await this.assertions.expectVisible(this.supportLink(), expected.supportLabel);
    await this.assertions.expectVisible(this.joinSlackLink(), expected.slackLabel);
    await this.assertions.expectVisible(this.notificationsButton(), 'notifications button');
  }

  async verifyWorkspaceLoaded(): Promise<void> {
    await this.assertions.expectVisible(this.workspaceSwitcher(), 'workspace switcher');
    await this.assertions.expectVisible(this.jumpToProjectInput(), 'jump to project input');
    await this.assertions.expectVisible(this.navigationLink('Home'), 'home navigation link');
  }

  async verifyWorkspaceName(workspaceName: string): Promise<void> {
    await this.assertions.expectTextContains(this.workspaceSwitcher(), workspaceName, 'workspace switcher');
  }

  async verifyNavigationVisible(item: WorkspaceNavigationItem): Promise<void> {
    await this.assertions.expectVisible(this.navigationLink(item), `${item} navigation link`);
  }

  async verifyUserVisible(expectedName?: string): Promise<void> {
    await this.assertions.expectVisible(this.userAvatar(), 'user avatar');
    if (expectedName) {
      await this.assertions.expectTextContains(this.userName(), expectedName, 'user name');
    }
  }

  protected navigationLink(item: WorkspaceNavigationItem): Locator {
    return this.locate(`a[href="${workspaceRoutes[item]}"]`);
  }

  // ─── Nudge / Upgrade Banner ──────────────────────────────────────────────

  async verifyNudgeBannerVisible(): Promise<void> {
    await this.assertions.expectVisible(this.nudgeBanner(), 'nudge banner');
    await this.assertions.expectVisible(this.nudgeHeading(), 'nudge heading');
  }

  async clickNudgeCollapse(): Promise<void> {
    this.logger.info('Clicking nudge collapse/expand chevron');
    await this.click(this.nudgeCollapseButton(), 'nudge collapse button');
  }

  async verifyNudgeExpandedContent(): Promise<void> {
    await this.assertions.expectVisible(this.nudgeUpgradeButton(), 'nudge upgrade button');
  }

  async verifyNudgeUpgradeButtonText(expectedText = 'Upgrade Now'): Promise<void> {
    await this.assertions.expectTextContains(this.nudgeUpgradeButton(), expectedText, 'nudge upgrade button');
  }

  // ─── Sidebar Profile ─────────────────────────────────────────────────────

  async verifySidebarProfileVisible(expectedName: string): Promise<void> {
    await this.assertions.expectVisible(this.sidebarProfile(), 'sidebar profile');
    await this.assertions.expectVisible(this.profileAvatar(), 'profile avatar');
    await this.assertions.expectTextContains(this.profileDisplayName(), expectedName, 'profile display name');
  }

  async hoverOnProfile(): Promise<void> {
    this.logger.info('Hovering on sidebar profile');
    await this.hover(this.sidebarProfile(), 'sidebar profile');
  }

  async verifySignOutVisible(): Promise<void> {
    await this.assertions.expectVisible(this.profileSignOut(), 'sign out button');
  }
}
