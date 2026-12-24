import { test } from '../../fixtures/app.fixtures';
import { fillSurveyDetails, startNewStudy } from '../../flows/surveyCreation.flow';
import basicSurveyData from '../../test-data/basicSurvey.json';
import { expectVisibleStep } from '../../utils/reportSteps';

test.describe('Module: Question Builder @question-builder', () => {
  test('configures a Single Choice Radio Buttons question', async ({
    page,
    surveyTypeModal,
    questionBuilderPage,
  }) => {
    await startNewStudy(page, 'scratch');
    await surveyTypeModal.chooseAndCreate('classic');

    await fillSurveyDetails(
      page,
      basicSurveyData.surveyDetails.surveyTitle,
      basicSurveyData.surveyDetails.surveyDescription,
      basicSurveyData.surveyDetails.surveyType
    );

    await questionBuilderPage.fillQuestion({
      index: 0,
      type: 'Single Choice',
      subtype: 'Radio Buttons',
      question: 'How often do you use the platform? ',
      options: ['Daily', 'Weekly', 'Monthly'],
    });

    await expectVisibleStep(
      page.getByText(/How often do you use the platform\?/i).first(),
      'configured Single Choice question'
    );
  });
});
