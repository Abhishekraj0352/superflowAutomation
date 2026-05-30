import { test } from '../src/fixture';
import { JoinSlackPage } from '../src/pages/JoinSlackPage';

test.describe('Superflow Join Slack @demoSmokeTest', () => {
  test('clicking Join Slack opens new tab with Slack invite URL', async ({ homePage, context }) => {
    await homePage.goto();

    // Open Slack invite in new tab via the page object
    const slackPage = await JoinSlackPage.openFromContext(context, () => homePage.joinSlack());

    // Verify URL contains the Slack shared invite path
    await slackPage.verifySlackInviteURL();

    // Cleanup
    await slackPage.close();
  });
});
