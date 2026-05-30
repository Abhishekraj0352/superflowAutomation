import { test } from '../src/fixture';

test.describe('Superflow analytics @demoSmokeTest', () => {
  test('verify analytics tabs and past data overview navigation', async ({ analyticsPage }) => {
    test.setTimeout(60000);

    await analyticsPage.goto();
    await analyticsPage.verifyAnalyticsShell();
    await analyticsPage.verifyOverviewLabels();

    await analyticsPage.selectTab('For me');
    await analyticsPage.verifyForMeLabels();

    await analyticsPage.selectTab('People');
    await analyticsPage.verifyPeopleLabels();

    await analyticsPage.selectTab('Past Data');
    await analyticsPage.verifyPastDataTab();

    await analyticsPage.goToOverviewFromPastData();
    await analyticsPage.verifyTabVisible('Overview');
    await analyticsPage.verifyStatusGraphVisible();
    await analyticsPage.verifyOverviewBanner();
  });
});
