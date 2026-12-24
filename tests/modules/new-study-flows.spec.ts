import { test } from '../../fixtures/app.fixtures';
import { startNewStudyAndVerifyNavigation } from '../../flows/surveyCreation.flow';
import { NewStudyOption } from '../../pages/NewStudyModal';
import { expectUrlStep } from '../../utils/reportSteps';

const CREATION_FLOWS: Array<{ option: NewStudyOption; label: string }> = [
  { option: 'duplicate', label: 'Duplicate from a recent project' },
  { option: 'upload', label: 'Upload a Questionnaire' },
  { option: 'excel', label: 'Import from Excel' },
  { option: 'scratch', label: 'Start from scratch' },
];

test.describe('Module: New Study Creation Flows @flows', () => {
  test('verifies all 4 creation options are present and navigate to their target flows @smoke @nav', async ({
    page,
  }) => {
    for (const { option, label } of CREATION_FLOWS) {
      await test.step(`Verify "${label}" flow navigation`, async () => {
        await startNewStudyAndVerifyNavigation(page, option);
        await expectUrlStep(page, /\/login/, 'Expected user remains authenticated', true);
      });
    }
  });
});
