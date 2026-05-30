import { test } from '../src/fixture';
import type { WorkspaceShellExpectation } from '../src/pages/WorkspacePage';
import org from '../src/data/org.json';

const organization = org as WorkspaceShellExpectation & typeof org;

test.describe('Superflow workspace @demoSmokeTest', () => {
  test('verify workspace shell on home page', async ({ homePage }) => {
    await homePage.goto();
    await homePage.verifyWorkspaceShell(organization);
    await homePage.verifyProjectTableHeaders();
    await homePage.verifyProjectVisible(organization.home.projectName);
  });

  test('verify workspace rename can be cancelled', async ({ homePage }) => {
    await homePage.goto();
    await homePage.openWorkspaceSwitcherRenameMode();
    await homePage.cancelWorkspaceRenameAndVerifyName(organization.workspaceName);
  });

  test('verify nudge banner and expanded content after clicking chevron', async ({ homePage }) => {
    await homePage.goto();
    await homePage.verifyNudgeBannerVisible();
    await homePage.clickNudgeCollapse();
    await homePage.verifyNudgeExpandedContent();
    await homePage.verifyNudgeUpgradeButtonText(organization.nudge.upgradeButtonText);
  });

  test('verify sidebar profile shows user name and sign out on hover', async ({ homePage }) => {
    await homePage.goto();
    await homePage.verifySidebarProfileVisible(organization.profile.displayName);
    await homePage.hoverOnProfile();
    await homePage.verifySignOutVisible();
  });
});
