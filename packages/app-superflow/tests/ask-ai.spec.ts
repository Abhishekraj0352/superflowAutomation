import { test, expect } from '../src/fixture';

test.describe('Superflow Ask AI @demoSmokeTest', () => {
  test('verify ask ai empty state and session sidebar', async ({ askAIPage }) => {
    await askAIPage.goto();
    await askAIPage.verifySessionSidebar();
    await askAIPage.verifyEmptyState();
    await askAIPage.verifySuggestionCards();
  });

  test('verify chat input is visible and send button is disabled when empty', async ({ askAIPage }) => {
    await askAIPage.goto();
    await askAIPage.verifyChatInputVisible();
    await askAIPage.verifySendButtonDisabled();
  });

  test('typing a message enables the send button', async ({ askAIPage }) => {
    await askAIPage.goto();
    await askAIPage.verifySendButtonDisabled();
    await askAIPage.typeMessage('hi there');
    await askAIPage.verifySendButtonEnabled();
  });

  test('send message and verify session appears with edit and delete buttons', async ({ askAIPage }) => {
    test.setTimeout(60000);

    await askAIPage.goto();

    // Send a chat message
    await askAIPage.sendChatMessage('hi there');

    // Wait for a session to appear in the sidebar
    await askAIPage.waitForNewSession();

    // Get the first session title and verify edit/delete buttons
    const sessionTitle = await askAIPage.getFirstSessionTitle();
    expect(sessionTitle).toBeTruthy();

    // Verify the first session has rename and delete buttons
    await askAIPage.verifyFirstSessionHasRenameButton();
    await askAIPage.verifyFirstSessionHasDeleteButton();
  });
});
