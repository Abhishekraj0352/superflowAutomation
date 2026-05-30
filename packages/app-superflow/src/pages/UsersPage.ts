import { expect, Page } from '@playwright/test';
import { WorkspacePage } from './WorkspacePage';
import expectedResults from '../data/usersExpectedResults.json';

export type UsersTab = 'Team Users' | 'Guests' | 'Invited';

export class UsersPage extends WorkspacePage {
  private readonly usersRoot = () => this.locate('app-users');
  private readonly heading = () => this.usersRoot().locator('h1');
  private readonly inviteUsersButton = () => this.usersRoot().locator('button.invite-users-button');
  private readonly tabSwitcher = () => this.usersRoot().locator('app-tab-switcher');
  private readonly searchInput = () => this.usersRoot().locator('input[placeholder="Search users..."]');
  private readonly infoNote = () => this.usersRoot().locator('.info-note');
  private readonly usersList = () => this.usersRoot().locator('.users-list');
  private readonly userRows = () => this.usersRoot().locator('.user-row');

  constructor(page: Page) {
    super(page);
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await super.goto('/users');
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await expect(this.page).toHaveURL(/.*\/users/);
    await expect(this.usersRoot()).toBeVisible();
  }

  // ─── Tab Navigation ────────────────────────────────────────────────────────

  private tab(tabName: UsersTab) {
    return this.tabSwitcher().locator('button.tab-item').filter({ has: this.page.locator(`p.text:text-is("${tabName}")`) });
  }

  async selectTab(tabName: UsersTab): Promise<void> {
    this.logger.info(`Selecting tab: ${tabName}`);
    await this.click(this.tab(tabName), `${tabName} tab`);
  }

  // ─── Assertions: Shell ─────────────────────────────────────────────────────

  async verifyUsersShell(): Promise<void> {
    await this.verifyPageLoaded();
    await expect(this.heading()).toHaveText(expectedResults.heading);
    await expect(this.inviteUsersButton()).toBeVisible();
    await expect(this.inviteUsersButton()).toContainText(expectedResults.inviteButtonText);
  }

  async verifyTabsVisible(): Promise<void> {
    await expect(this.tab('Team Users')).toBeVisible();
    await expect(this.tab('Guests')).toBeVisible();
    await expect(this.tab('Invited')).toBeVisible();
  }

  async verifyTabCount(tabName: UsersTab, count: string): Promise<void> {
    const tabButton = this.tab(tabName);
    await expect(tabButton.locator('.tab-count')).toHaveText(count);
  }

  async verifyInfoNote(): Promise<void> {
    await expect(this.infoNote()).toContainText(expectedResults.infoNote);
  }

  // ─── Assertions: Team Users Tab ────────────────────────────────────────────

  async verifyTeamUsersTab(): Promise<void> {
    // Team Users is the default selected tab
    await expect(this.userRows().first()).toBeVisible({ timeout: 15000 });
  }

  async verifyTeamUser(name: string, email: string): Promise<void> {
    const userRow = this.userRows().filter({ hasText: name });
    await expect(userRow).toBeVisible();
    await expect(userRow).toContainText(email);
  }

  async verifyTeamUserTags(name: string, tags: string[]): Promise<void> {
    const userRow = this.userRows().filter({ hasText: name });
    for (const tag of tags) {
      await expect(userRow).toContainText(tag);
    }
  }

  async verifyTeamUserAssets(name: string, assetsText: string): Promise<void> {
    const userRow = this.userRows().filter({ hasText: name });
    await expect(userRow).toContainText(assetsText);
  }

  // ─── Assertions: Guests Tab ────────────────────────────────────────────────

  async verifyGuestsTab(): Promise<void> {
    // After clicking Guests tab, verify it's active
    await expect(this.tab('Guests')).toHaveClass(/selected/, { timeout: 10000 });
  }

  // ─── Assertions: Invited Tab ───────────────────────────────────────────────

  async verifyInvitedTab(): Promise<void> {
    await expect(this.tab('Invited')).toHaveClass(/selected/, { timeout: 10000 });
  }

  async verifyNoPendingInvitations(): Promise<void> {
    // Look for any empty state message about no invitations
    await expect(this.usersRoot()).toContainText(expectedResults.tabs.invited.emptyMessage, { timeout: 10000 });
  }
}
