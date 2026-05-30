import { Locator, Page } from '@playwright/test';
import { WorkspacePage } from './WorkspacePage';

export class HomePage extends WorkspacePage {
  private readonly pageHeading = () => this.locateByRole('heading', { name: 'Projects' });
  private readonly createProjectButton = () => this.locateByRole('button', { name: 'Create Project' });
  private readonly projectTable = () => this.locate('.project-table');
  private readonly projectTableHeader = () => this.locate('.project-table-header');
  private readonly projectSearchButton = () => this.locate('.project-table-header-actions app-minimal-search button');
  private readonly projectFilterButton = () => this.locate('.project-table-header-actions app-filter-button button');
  private readonly projectRows = () => this.locate('.project-table-items-list-item');

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.gotoWorkspaceHome();
    await this.verifyPageLoaded();
  }

  async createProject(): Promise<void> {
    await this.click(this.createProjectButton(), 'create project');
  }

  async openProjectSearch(): Promise<void> {
    await this.click(this.projectSearchButton(), 'project search');
  }

  async openProjectFilters(): Promise<void> {
    await this.click(this.projectFilterButton(), 'project filters');
  }

  async openProject(projectName: string): Promise<void> {
    await this.click(this.projectName(projectName), `project: ${projectName}`);
  }

  async openProjectExternalAction(projectName: string): Promise<void> {
    await this.click(this.projectActions(projectName).first(), `project external action: ${projectName}`);
  }

  async openProjectMoreActions(projectName: string): Promise<void> {
    await this.click(this.projectActions(projectName).last(), `project more actions: ${projectName}`);
  }

  async getProjectCount(): Promise<number> {
    return this.projectRows().count();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await this.assertions.expectURLContains('/home');
    await this.assertions.expectVisible(this.pageHeading(), 'projects heading');
    await this.assertions.expectVisible(this.createProjectButton(), 'create project button');
    await this.assertions.expectVisible(this.projectTable(), 'project table');
  }

  async verifyProjectTableHeaders(): Promise<void> {
    await this.assertions.expectTextContains(this.projectTableHeader(), 'Name', 'project table name header');
    await this.assertions.expectTextContains(this.projectTableHeader(), 'Type', 'project table type header');
    await this.assertions.expectTextContains(this.projectTableHeader(), 'Status', 'project table status header');
    await this.assertions.expectTextContains(this.projectTableHeader(), 'Comments', 'project table comments header');
  }

  async verifyProjectVisible(projectName: string): Promise<void> {
    await this.assertions.expectVisible(this.projectName(projectName), `project: ${projectName}`);
  }

  private projectName(projectName: string): Locator {
    return this.locateByText(projectName, true);
  }

  private projectActions(projectName: string): Locator {
    return this.projectName(projectName).locator('xpath=ancestor::div[contains(@class, "row") or contains(@class, "project")][1]/following-sibling::div//button');
  }
}
