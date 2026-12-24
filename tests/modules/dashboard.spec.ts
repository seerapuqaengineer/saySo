import { test } from '../../fixtures/app.fixtures';
import { openNewStudyModal } from '../../flows/surveyCreation.flow';
import { expectVisibleStep } from '../../utils/reportSteps';

test.describe('Module: Dashboard & New Study Modal @dashboard', () => {
  test('loads authenticated dashboard @smoke', async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await expectVisibleStep(dashboardPage.newStudyButton, 'New Study button');
  });

  test('opens New Study modal with all 4 creation options @smoke', async ({ page }) => {
    await openNewStudyModal(page);
  });

  test('closes New Study modal when Cancel is clicked', async ({ page }) => {
    const modal = await openNewStudyModal(page);
    await modal.cancel();
  });
});
