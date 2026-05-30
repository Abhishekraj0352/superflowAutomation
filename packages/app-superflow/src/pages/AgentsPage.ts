import { Page } from '@playwright/test';
import { WorkspacePage } from './WorkspacePage';

export class AgentsPage extends WorkspacePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto('/agents');
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await this.assertions.expectURLContains('/agents');
  }
}
