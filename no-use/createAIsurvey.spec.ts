import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { AISurveyPage } from '../pages/AISurveyPage';
import testData from '../fixures/ai-survey-data.json';
import admin from '../fixures/logins.json';
import { 
  addSingleChoiceQuestion,
  generateAndApproveQuestions,
  addMultipleChoiceQuestion,
  addRatingScaleQuestion,
  addRankingQuestion,
  addTextInputQuestion,
  addDateTimeQuestion,
  addMatrixGridQuestion,
  addSliderQuestion,
  fillSurveyDetails,
  selectCategory,
  goToDemographics,
  createDemographicSet,
  finalizeAndPay,
  moods,
  estimatedDuration,
  rewardType,
  rewardPoints,
  rewardResponse,
  startDate,
  endDate,
  bannerDescription,
  fillURL
} from '../helpers/aiSurveyHelpers';

test.describe('Survey Creation', () => {
  test('Create AI Survey with Enter Text Prompt', async ({ page }) => {
    test.setTimeout(180_000);

    const loginPage = new LoginPage(page);

    // Use credentials from testData
    await loginPage.goto();
    await loginPage.login(admin.email, admin.password);

    console.log(testData.surveyModel);
    switch (testData.surveyModel) {
      case 'Newsletter Survey':
        await page.goto('/surveys/newsletter-survey')
        break;
      case 'Engage Survey':
        await page.goto('/surveys/engage-survey')
        break;
      case 'Checkin Survey':
        await page.goto('/surveys/checkin-survey')
        break;
      case 'Profile Survey':
        await page.goto('/surveys/profile-survey')
        break;
      case 'Basic Survey':
        await page.goto('/surveys/basic-survey');
        break;
      case '':
        await page.goto('/dashboard ');
        break;
      default:
        throw new Error(`Unknown survey model: ${testData.surveyModel}`);
    }

    const dashboard = new DashboardPage(page);
    const newStudyModal = new NewStudyModal(page);
    const aiSurveyPage = new AISurveyPage(page);
    
    await dashboard.clickNewStudy();
    await newStudyModal.selectAISurvey();
    await newStudyModal.createNewSurvey();

    await aiSurveyPage.chooseEnterTextPrompt();
    await aiSurveyPage.enterDescription(testData.aiDescription);
    await aiSurveyPage.continueToConfiguration();

    // Add all question types
    await addSingleChoiceQuestion(page);
    await addMultipleChoiceQuestion(page);
    await addRatingScaleQuestion(page);
    await addRankingQuestion(page);
    await addTextInputQuestion(page);
    await addDateTimeQuestion(page);
    await addMatrixGridQuestion(page);
    await addSliderQuestion(page);

    // Generate and approve questions
    await generateAndApproveQuestions(page);

    // Fill survey details from testData
    await fillSurveyDetails(
      page,
      testData.surveyDetails.surveyTitle,
      testData.surveyDetails.surveyDescription,
      testData.surveyDetails.surveyType
    );

    // Add category and select it from testData
    await selectCategory(page, testData.surveyCategory);
    // Select moods
    await moods(page, testData.mood);
    // Enter estimated duration
    await estimatedDuration(page, testData.estimatedDurationMinutes);
    //Select rewardType
    await rewardType(page, testData.rewardType);
    //Enter rewardPoints
    await rewardPoints(page, testData.rewardPoints);
    //Enter rewardResponse
    //await rewardResponse(page, testData.rewardResponse);
    //Select startDate
    await startDate(page, testData.startDate);
    //Select endDate
    await endDate(page, testData.endDate);
    //Enter bannerDescription
    await bannerDescription(page, testData.bannerDescription);
    //Enter URL
    await fillURL(page, testData.setlURL);

    // Go to demographics section
    await goToDemographics(page);
    //rewardResponse
    //Select startDate
    //Select endDate
    //Enter bannerDescription
    //Enter URL

    // Go to demographics section
    await goToDemographics(page);

    // Create demographic set from testData
    await createDemographicSet(
      page,
      testData.demographicSet.name,
      testData.demographicSet.description
    );

    // Finalize and pay
    await finalizeAndPay(page);
  });
});