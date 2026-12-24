import { test } from '../../fixtures/app.fixtures';
import {
  fillSurveyDetails,
  goToDemographics,
  startNewStudy,
} from '../../flows/surveyCreation.flow';
import basicSurveyData from '../../test-data/basicSurvey.json';

test.describe('Module: Demographics @demographics', () => {
  test('navigates to demographics and creates a demographic set', async ({
    page,
    demographicsPage,
    surveyTypeModal,
  }) => {
    await startNewStudy(page, 'scratch');
    await surveyTypeModal.chooseAndCreate('classic');

    await fillSurveyDetails(
      page,
      basicSurveyData.surveyDetails.surveyTitle,
      basicSurveyData.surveyDetails.surveyDescription,
      basicSurveyData.surveyDetails.surveyType
    );

    await goToDemographics(page);
    await demographicsPage.expectLoaded();

    await demographicsPage.createDemographicSet(
      basicSurveyData.demographicSet.name,
      basicSurveyData.demographicSet.description
    );

    await demographicsPage.expectDemographicSetVisible(basicSurveyData.demographicSet.name);
  });
});
