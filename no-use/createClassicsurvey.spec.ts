import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/classic-survey-data.json';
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
        question: 'Which IPL 2026 team do you support the most?',
        options: [
          'Mumbai Indians',
          'Chennai Super Kings',
          'Royal Challengers Bangalore',
          'Kolkata Knight Riders',
          'Delhi Capitals',
          'Sunrisers Hyderabad',
          'Punjab Kings',
          'Rajasthan Royals',
          'Lucknow Super Giants',
          'Gujarat Titans'
        ]
      },
      {
        type: 'Single Choice',
        subtype: 'Dropdown',
        question: 'Who is your favorite IPL 2026 captain?',
        options: [
          'Rohit Sharma',
          'MS Dhoni',
          'Virat Kohli',
          'Shreyas Iyer',
          'David Warner',
          'Kane Williamson',
          'Shikhar Dhawan',
          'Sanju Samson',
          'KL Rahul',
          'Hardik Pandya'
        ]
      },
      {
        type: 'Single Choice',
        subtype: 'Image Choice Single',
        question: 'Which IPL 2026 stadium atmosphere do you enjoy the most?',
        options: [
          'Wankhede Stadium',
          'M. A. Chidambaram Stadium',
          'M. Chinnaswamy Stadium',
          'Eden Gardens'
        ]
      },

      // Multiple Choice
      {
        type: 'Multiple Choice',
        subtype: 'Checkboxes',
        question: 'Which IPL 2026 players do you think will score the most runs?',
        options: [
          'Virat Kohli',
          'Jos Buttler',
          'Shubman Gill',
          'KL Rahul',
          'David Warner',
          'Faf du Plessis'
        ]
      },
      {
        type: 'Multiple Choice',
        subtype: 'Image Choice Multiple',
        question: 'Select the IPL 2026 trophies you have seen in person',
        options: [
          'IPL Trophy',
          'Orange Cap',
          'Purple Cap',
          'Emerging Player Trophy'
        ]
      },

      // Text Input
      {
        type: 'Text Input',
        subtype: 'Short Text',
        question: 'What is your name?',
        min: '2',
        max: '50',
        placeholderText: 'Enter your name'
      },
      {
        type: 'Text Input',
        subtype: 'Long Text',
        question: 'Share your most memorable IPL experience',
        min: '20',
        max: '500',
        placeholderText: 'Describe your IPL memory'
      },
      {
        type: 'Text Input',
        subtype: 'Email',
        question: 'What is your email address?',
        placeholderText: 'example@domain.com'
      },

      // Rating Scale
      {
        type: 'Rating Scale',
        subtype: 'Star Rating',
        question: 'How would you rate the IPL 2026 season so far?',
        max: '5'
      },
      {
        type: 'Rating Scale',
        subtype: 'Numeric Scale',
        question: 'Rate the excitement level of IPL 2026 from 1 to 10',
        min: '1',
        max: '10'
      },
      {
        type: 'Rating Scale',
        subtype: 'Emoji Scale',
        question: 'How do you feel about the umpiring decisions this season?',
        emojis: ['😀', '😐', '😞']
      },
      {
        type: 'Rating Scale',
        subtype: 'Likert Scale',
        question: 'Please indicate your agreement with the following statement:',
        statement: 'IPL 2026 matches are well-organized.',
        scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
      },
      {
        type: 'Rating Scale',
        subtype: 'Thumbs Up Down',
        question: 'Did you like the new IPL 2026 playoff format?',
        options: ['Thumbs Up', 'Thumbs Down']
      },

      // Ranking
      {
        type: 'Ranking',
        subtype: 'Drag Drop Ranking',
        question: 'Rank your top 3 IPL 2026 batsmen',
        items: ['Virat Kohli', 'Jos Buttler', 'Shubman Gill', 'KL Rahul']
      },
      {
        type: 'Ranking',
        subtype: 'Numbered Ranking',
        question: 'Rank your favorite IPL 2026 bowlers',
        items: ['Jasprit Bumrah', 'Rashid Khan', 'Yuzvendra Chahal'],
        min: '1',
        max: '3'
      },

      // Matrix Grid
      {
        type: 'Matrix Grid',
        subtype: 'Single Choice Matrix',
        question: 'How satisfied are you with the following aspects of IPL 2026?',
        rows: ['Team Performances', 'Broadcast Quality', 'Stadium Facilities'],
        columns: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
      },
      {
        type: 'Matrix Grid',
        subtype: 'Multiple Choice Matrix',
        question: 'Which features do you use in the official IPL app?',
        rows: ['Live Scores', 'Highlights', 'Fantasy League'],
        columns: ['Frequently', 'Sometimes', 'Never']
      },

      // Date Time
      {
        type: 'Date Time',
        subtype: 'Date Picker',
        question: 'On which date did you attend your last IPL match?'
      },
      {
        type: 'Date Time',
        subtype: 'Time Picker',
        question: 'What time do you usually watch IPL matches?'
      },

      // File Upload
      {
        type: 'File Upload',
        subtype: 'Image Upload',
        question: 'Upload a photo from an IPL 2026 match you attended'
      },

      // Slider
      {
        type: 'Slider',
        subtype: 'Numeric Slider',
        question: 'Select your satisfaction level with IPL ticket booking',
        min: '1',
        max: '10',
        step: '1'
      },

      // Yes No
      {
        type: 'Yes No',
        subtype: 'Yes No Buttons',
        question: 'Do you plan to attend an IPL 2026 match in person?'
      },
      {
        type: 'Yes No',
        subtype: 'True False',
        question: 'Is IPL your favorite cricket league?'
      },

      // More Single/Multiple Choice for variety
      {
        type: 'Single Choice',
        subtype: 'Button Choice Single',
        question: 'Which IPL 2026 rule change do you like the most?',
        options: [
          'Impact Player',
          'Strategic Timeout',
          'Super Over',
          'No Ball Review'
        ]
      },
      {
        type: 'Multiple Choice',
        subtype: 'Button Choice Multiple',
        question: 'Which IPL 2026 sponsors do you recognize?',
        options: [
          'TATA',
          'Dream11',
          'Paytm',
          'CRED',
          'Jio'
        ]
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