import { test } from '../src/fixture';

test.describe('Superflow Support Widget @demoSmokeTest', () => {
  test('clicking Support opens Intercom messenger with Home, Messages, Help tabs and Send us a message', async ({
    homePage,
    supportWidget,
  }) => {
    test.setTimeout(45000);

    // Navigate to any workspace page
    await homePage.goto();

    // Click the Support link in the sidebar
    await homePage.openSupport();

    // Wait for the Intercom messenger to load
    await supportWidget.waitForMessengerOpen();

    // Verify the messenger shell: heading, tabs, send button
    await supportWidget.verifyMessengerShell();
  });

  test('clicking Send us a message opens the compose area', async ({
    homePage,
    supportWidget,
  }) => {
    test.setTimeout(45000);

    await homePage.goto();
    await homePage.openSupport();
    await supportWidget.waitForMessengerOpen();

    // Click "Send us a message"
    await supportWidget.clickSendUsAMessage();

    // After clicking, the messenger should still be visible (compose view opens)
    await supportWidget.verifyMessengerVisible();
  });
});
