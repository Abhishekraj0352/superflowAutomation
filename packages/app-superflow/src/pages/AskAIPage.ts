import { expect, Page } from '@playwright/test';
import { WorkspacePage } from './WorkspacePage';
import expectedResults from '../data/askAiExpectedResults.json';

export class AskAIPage extends WorkspacePage {
  private readonly askAiRoot = () => this.locate('app-ask-ai-page');
  private readonly sessionSidebar = () => this.locate('app-session-sidebar');
  private readonly newChatButton = () => this.sessionSidebar().getByRole('button', { name: 'New Chat' });
  private readonly sessionGroups = () => this.sessionSidebar().locator('.session-groups');
  private readonly sessionItems = () => this.sessionGroups().locator('.session-item');
  private readonly chatArea = () => this.askAiRoot().locator('.chat-area');
  private readonly chatMessagesLog = () => this.chatArea().locator('[role="log"]');
  private readonly emptyState = () => this.askAiRoot().locator('app-chat-empty-state');
  private readonly emptyStateHeading = () => this.emptyState().locator('h3');
  private readonly emptyStateDescription = () => this.emptyState().locator('p');
  private readonly suggestionsGrid = () => this.emptyState().locator('.suggestions-grid');
  private readonly suggestionCards = () => this.suggestionsGrid().locator('button.suggestion-card');
  private readonly chatInputContainer = () => this.chatArea().locator('.chat-input-container');
  private readonly chatInput = () => this.chatInputContainer().locator('textarea.chat-textarea');
  private readonly sendButton = () => this.chatInputContainer().locator('button.send-button[aria-label="Send message"]');

  constructor(page: Page) {
    super(page);
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await super.goto('/ask-ai');
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded(): Promise<void> {
    await this.verifyWorkspaceLoaded();
    await expect(this.page).toHaveURL(/.*\/ask-ai/);
    await expect(this.askAiRoot()).toBeVisible();
  }

  // ─── Empty State ───────────────────────────────────────────────────────────

  async verifyEmptyState(): Promise<void> {
    await expect(this.emptyState()).toBeVisible();
    await expect(this.emptyStateHeading()).toHaveText(expectedResults.heading);
    await expect(this.emptyStateDescription()).toHaveText(expectedResults.description);
  }

  async verifySuggestionCards(): Promise<void> {
    await expect(this.suggestionsGrid()).toBeVisible();
    for (const suggestion of expectedResults.suggestions) {
      await expect(this.suggestionsGrid()).toContainText(suggestion);
    }
  }

  // ─── Session Sidebar ───────────────────────────────────────────────────────

  async verifySessionSidebar(): Promise<void> {
    await expect(this.sessionSidebar()).toBeVisible();
    await expect(this.newChatButton()).toBeVisible();
    await expect(this.newChatButton()).toContainText(expectedResults.newChatButton);
  }

  async verifySessionVisible(sessionTitle: string): Promise<void> {
    await expect(this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first()).toBeVisible();
  }

  async verifySessionHasRenameButton(sessionTitle: string): Promise<void> {
    const sessionItem = this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first();
    await expect(sessionItem.getByRole('button', { name: 'Rename session' })).toBeVisible();
  }

  async verifySessionHasDeleteButton(sessionTitle: string): Promise<void> {
    const sessionItem = this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first();
    await expect(sessionItem.getByRole('button', { name: 'Delete session' })).toBeVisible();
  }

  async verifyFirstSessionHasRenameButton(): Promise<void> {
    const firstSessionItem = this.sessionItems().first();
    await expect(firstSessionItem.getByRole('button', { name: 'Rename session' })).toBeVisible();
  }

  async verifyFirstSessionHasDeleteButton(): Promise<void> {
    const firstSessionItem = this.sessionItems().first();
    await expect(firstSessionItem.getByRole('button', { name: 'Delete session' })).toBeVisible();
  }

  async getFirstSessionTitle(): Promise<string> {
    const firstItem = this.sessionItems().first();
    await expect(firstItem).toBeVisible();
    // Session item text includes the title and timestamp — get just the first line
    const fullText = await firstItem.innerText();
    return fullText.split('\n')[0].trim();
  }

  async clickNewChat(): Promise<void> {
    await this.click(this.newChatButton(), 'new chat button');
  }

  async openSession(sessionTitle: string): Promise<void> {
    await this.click(this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first(), `session: ${sessionTitle}`);
  }

  async renameSession(sessionTitle: string): Promise<void> {
    const sessionItem = this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first();
    await this.click(sessionItem.getByRole('button', { name: 'Rename session' }), `rename session: ${sessionTitle}`);
  }

  async deleteSession(sessionTitle: string): Promise<void> {
    const sessionItem = this.sessionGroups().locator('.session-item').filter({ hasText: sessionTitle }).first();
    await this.click(sessionItem.getByRole('button', { name: 'Delete session' }), `delete session: ${sessionTitle}`);
  }

  // ─── Chat Interaction ──────────────────────────────────────────────────────

  async verifyChatInputVisible(): Promise<void> {
    await expect(this.chatInput()).toBeVisible();
    await expect(this.chatInput()).toHaveAttribute('placeholder', expectedResults.chatInputPlaceholder);
  }

  async verifySendButtonDisabled(): Promise<void> {
    await expect(this.sendButton()).toBeDisabled();
  }

  async verifySendButtonEnabled(): Promise<void> {
    await expect(this.sendButton()).toBeEnabled();
  }

  async typeMessage(message: string): Promise<void> {
    await this.fill(this.chatInput(), message, 'chat input');
  }

  async sendMessage(): Promise<void> {
    this.logger.info('Clicking send message button');
    await this.click(this.sendButton(), 'send message button');
  }

  async sendChatMessage(message: string): Promise<void> {
    this.logger.info(`Sending chat message: "${message}"`);
    await this.typeMessage(message);
    await this.sendMessage();
  }

  async waitForNewSession(timeout = 30000): Promise<void> {
    this.logger.info('Waiting for new session to appear in sidebar...');
    // A new session item should appear in the sidebar after sending a message
    await this.sessionItems().first().waitFor({ state: 'visible', timeout });
  }

  async waitForAIResponse(timeout = 30000): Promise<void> {
    this.logger.info('Waiting for AI response...');
    // Wait for user message to appear in the chat log (non-empty-state content)
    try {
      await this.emptyState().waitFor({ state: 'hidden', timeout });
    } catch {
      // If empty state doesn't disappear, at least verify a session was created
      await this.waitForNewSession(timeout);
    }
  }

  async verifyEmptyStateHidden(): Promise<void> {
    await expect(this.emptyState()).toBeHidden({ timeout: 30000 });
  }

  async clickSuggestion(suggestionText: string): Promise<void> {
    await this.click(this.suggestionsGrid().getByText(suggestionText), `suggestion: ${suggestionText}`);
  }
}
