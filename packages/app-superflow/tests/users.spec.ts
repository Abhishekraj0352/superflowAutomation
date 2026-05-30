import { test } from '../src/fixture';
import usersData from '../src/data/usersExpectedResults.json';

test.describe('Superflow Users @demoSmokeTest', () => {
  test('verify users page shell and tabs', async ({ usersPage }) => {
    await usersPage.goto();
    await usersPage.verifyUsersShell();
    await usersPage.verifyTabsVisible();
    await usersPage.verifyTabCount('Team Users', usersData.tabs.teamUsers.count);
    await usersPage.verifyTabCount('Guests', usersData.tabs.guests.count);
    await usersPage.verifyTabCount('Invited', usersData.tabs.invited.count);
  });

  test('verify Team Users tab shows current user', async ({ usersPage }) => {
    await usersPage.goto();
    await usersPage.verifyTeamUsersTab();
    await usersPage.verifyTeamUser(usersData.teamUser.name, usersData.teamUser.email);
    await usersPage.verifyTeamUserTags(usersData.teamUser.name, usersData.teamUser.tags);
    await usersPage.verifyTeamUserAssets(usersData.teamUser.name, usersData.teamUser.assets);
  });

  test('verify Guests tab', async ({ usersPage }) => {
    await usersPage.goto();
    await usersPage.selectTab('Guests');
    await usersPage.verifyGuestsTab();
  });

  test('verify Invited tab shows no pending invitations', async ({ usersPage }) => {
    await usersPage.goto();
    await usersPage.selectTab('Invited');
    await usersPage.verifyInvitedTab();
  });
});
