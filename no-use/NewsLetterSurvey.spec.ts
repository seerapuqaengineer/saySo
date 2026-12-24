import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/newsLetterSurvey.json';
import admin from '../fixures/logins.json';
import {
  fillSurveyDetails,
  goToDemographics,
  createDemographicSet,
  finalizeAndPay
} from '../helpers/aiSurveyHelpers';

// Helper: Delay between actions
async function delay(ms = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

test.describe('Survey Creation', () => {
  test('Create Classic Survey with All Question Types', async ({ page }) => {
    test.setTimeout(500_000);

    // Login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(admin.email, admin.password);

    // Go to correct survey model
    switch (testData.surveyModel) {
      case 'Newsletter Survey':
        await page.goto('/surveys/newsletter-survey');
        break;
      case 'Engage Survey':
        await page.goto('/surveys/engage-survey');
        break;
      case 'Checkin Survey':
        await page.goto('/surveys/checkin-survey');
        break;
      case 'Profile Survey':
        await page.goto('/surveys/profile-survey');
        break;
      case 'Basic Survey':
        await page.goto('/surveys/basic-survey');
        break;
      case '':
        await page.goto('/dashboard');
        break;
      default:
        throw new Error(`Unknown survey model: ${testData.surveyModel}`);
    }

    // Create new survey
    const dashboard = new DashboardPage(page);
    const newStudyModal = new NewStudyModal(page);
    await dashboard.clickNewStudy();
    await newStudyModal.selectClassicSurvey();
    await newStudyModal.createNewSurvey();

    // Fill survey details
    await fillSurveyDetails(
      page,
      testData.surveyDetails.surveyTitle,
      testData.surveyDetails.surveyDescription,
      testData.surveyDetails.surveyType
    );

    await page.pause();

    // Fill all questions
    await fillAllQuestions(page, delay);

     await page.pause();
     
    // Go to demographics section
    await goToDemographics(page);

    // Create demographic set
    await createDemographicSet(
      page,
      testData.demographicSet.name,
      testData.demographicSet.description
    );

    // Finalize and pay
    await finalizeAndPay(page);
  });

  async function fillAllQuestions(
    page: import('@playwright/test').Page,
    delay: () => Promise<void>,
  ): Promise<void> {

    const questions = [
  // Single Choice
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'How often do you read our newsletter?',
    options: ['Every issue', 'Occasionally', 'Rarely', 'Never']
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which format do you prefer for newsletters?',
    options: ['HTML', 'Plain Text', 'PDF']
  },
  {
    type: 'Single Choice',
    subtype: 'Image Choice Single',
    question: 'Which newsletter design do you like most?',
    options: ['Modern', 'Classic', 'Minimal']
  },
  {
    type: 'Single Choice',
    subtype: 'Icon Choice Single',
    question: 'Choose your favorite newsletter topic:',
    options: ['Technology', 'Health', 'Finance']
  },

  // Multiple Choice
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which topics would you like to see more in our newsletter?',
    options: ['Product Updates', 'Industry News', 'Tips & Tricks', 'Events']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Image Choice Multiple',
    question: 'Select the newsletter layouts you prefer',
    options: ['Single Column', 'Two Columns', 'Grid', 'Magazine']
  },

  // Text Input
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'What is your name?',
    min: '2',
    max: '100',
    placeholderText: 'Enter your name'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Please share your suggestions to improve our newsletter',
    min: '20',
    max: '1000',
    placeholderText: 'Your suggestions'
  },
  {
    type: 'Text Input',
    subtype: 'Email',
    question: 'What is your email address?',
    placeholderText: 'you@example.com'
  },

  // Rating Scale
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate our newsletter overall?',
    max: '5'
  },
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'Rate the usefulness of our newsletter from 1 to 10',
    min: '1',
    max: '10'
  },
  {
    type: 'Rating Scale',
    subtype: 'Emoji Scale',
    question: 'How do you feel after reading our newsletter?',
    emojis: ['😊', '😐', '😞']
  },

  // Ranking
  {
    type: 'Ranking',
    subtype: 'Drag Drop Ranking',
    question: 'Rank the following newsletter sections by importance',
    items: ['Top Stories', 'Tips', 'Events']
  },

  // Matrix Grid
  {
    type: 'Matrix Grid',
    subtype: 'Single Choice Matrix',
    question: 'How satisfied are you with the following aspects of our newsletter?',
    rows: ['Content Quality', 'Design', 'Frequency'],
    columns: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
  },

  // Date Time
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'When did you last read our newsletter?'
  },

  // File Upload
  {
    type: 'File Upload',
    subtype: 'Image Upload',
    question: 'Upload a screenshot of your favorite newsletter issue'
  },

  // Slider
  {
    type: 'Slider',
    subtype: 'Numeric Slider',
    question: 'Select your satisfaction level with our newsletter frequency',
    min: '1',
    max: '10',
    step: '1'
  },

  // Yes No
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Do you want to continue receiving our newsletter?'
  },
  {
    type: 'Yes No',
    subtype: 'True False',
    question: 'Is your subscription information up to date?'
  }
];
    const questionBuilder = new QuestionBuilderPage(page);

    for (let i = 0; i < questions.length; i++) {
      await questionBuilder.fillQuestion({ ...questions[i], index: i });
      if (i < questions.length - 1) {
        await page.getByRole('button', { name: 'Add New Question' }).nth(1).click();
        await delay();
      }
    }
  }

});