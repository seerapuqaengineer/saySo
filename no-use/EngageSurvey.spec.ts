import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/engageSurvey.json';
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
    question: 'What is your favorite color?',
    options: ['Red', 'Blue', 'Green']
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which country do you live in?',
    options: ['USA', 'Canada', 'UK']
  },
  {
    type: 'Single Choice',
    subtype: 'Image Choice Single',
    question: 'Select your preferred vacation type:',
    options: ['Beach', 'Mountains', 'City']
  },
  {
    type: 'Single Choice',
    subtype: 'Icon Choice Single',
    question: 'Choose your favorite social media platform:',
    options: ['Facebook', 'Twitter', 'Instagram']
  },
  {
    type: 'Single Choice',
    subtype: 'Button Choice Single',
    question: 'Pick your preferred payment method:',
    options: ['Credit Card', 'PayPal', 'Bank Transfer']
  },
  {
    type: 'Single Choice',
    subtype: 'Poll',
    question: 'Who will win the next election?',
    options: ['Candidate A', 'Candidate B', 'Candidate C']
  },
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'Which season do you like most?',
    options: ['Spring', 'Summer', 'Autumn', 'Winter']
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'What is your highest education level?',
    options: ['High School', 'Bachelor', 'Master', 'PhD']
  },

  // Multiple Choice
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Select your favorite fruits',
    options: ['Apple', 'Banana', 'Cherry', 'Date']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Image Choice Multiple',
    question: 'Pick the animals you like',
    options: ['Cat', 'Dog', 'Rabbit', 'Horse']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Icon Choice Multiple',
    question: 'Select the apps you use frequently:',
    options: ['WhatsApp', 'Telegram', 'Slack', 'Discord']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Button Choice Multiple',
    question: 'Choose your favorite cuisines:',
    options: ['Italian', 'Chinese', 'Mexican', 'Indian']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which sports do you play?',
    options: ['Football', 'Basketball', 'Tennis', 'Cricket']
  },

  // Text Input
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'What is your full name?',
    min: '2',
    max: '100',
    placeholderText: 'Enter your full name'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Please describe your work experience in detail',
    min: '50',
    max: '2000',
    placeholderText: 'Share your professional background'
  },
  {
    type: 'Text Input',
    subtype: 'Email',
    question: 'What is your primary email address?',
    placeholderText: 'example@domain.com'
  },
  {
    type: 'Text Input',
    subtype: 'Phone',
    question: 'What is your primary phone number?',
    placeholderText: '+9387934234'
  },
  {
    type: 'Text Input',
    subtype: 'Url',
    question: 'What is your primary website URL?',
    placeholderText: 'https://www.example.com'
  },
  {
    type: 'Text Input',
    subtype: 'Number Input',
    question: 'What is your age?',
    placeholderText: 'Enter your age'
  },
  {
    type: 'Text Input',
    subtype: 'Password',
    question: 'What is your password?',
    placeholderText: 'Enter your password'
  },
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'What is your favorite hobby?',
    min: '2',
    max: '50',
    placeholderText: 'Enter your hobby'
  },

  // Rating Scale
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate our service?',
    max: '5'
  },
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'Rate your satisfaction from 1 to 10',
    min: '1',
    max: '10'
  },
  {
    type: 'Rating Scale',
    subtype: 'Emoji Scale',
    question: 'How do you feel about our product?',
    emojis: ['😀', '😐', '😞']
  },
  {
    type: 'Rating Scale',
    subtype: 'Nps',
    question: 'How likely are you to recommend us to a friend?',
    min: '0',
    max: '10'
  },
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'The product meets my expectations.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Rating Scale',
    subtype: 'Thumbs Up Down',
    question: 'Did you like our new feature?',
    options: ['Thumbs Up', 'Thumbs Down']
  },
  {
    type: 'Rating Scale',
    subtype: 'Heart Rating',
    question: 'How much do you love our brand?',
    max: '5'
  },

  // Ranking
  {
    type: 'Ranking',
    subtype: 'Drag Drop Ranking',
    question: 'Rank your favorite fruits',
    items: ['Apple', 'Banana', 'Cherry']
  },
  {
    type: 'Ranking',
    subtype: 'Numbered Ranking',
    question: 'Rank your favorite sports',
    items: ['Football', 'Basketball', 'Tennis'],
    min: '1',
    max: '3'
  },

  // Matrix Grid
  {
    type: 'Matrix Grid',
    subtype: 'Single Choice Matrix',
    question: 'How satisfied are you with the following aspects of our service?',
    rows: ['Customer Support', 'Product Quality', 'Delivery Time'],
    columns: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Multiple Choice Matrix',
    question: 'Which features do you use in the following products?',
    rows: ['Mobile App', 'Web Portal', 'API'],
    columns: ['Login', 'Notifications', 'Reports', 'Settings']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Rating Matrix',
    question: 'Rate the following services:',
    rows: ['Support', 'Delivery', 'Quality'],
    columns: ['1', '2', '3', '4', '5']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Text Matrix',
    question: 'Provide comments for the following departments:',
    rows: ['HR', 'Finance', 'IT'],
    columns: ['Comment']
  },

  // Date Time
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'On which date did you last attend a conference?'
  },
  {
    type: 'Date Time',
    subtype: 'Date Range',
    question: 'Select the period for your annual leave'
  },
  {
    type: 'Date Time',
    subtype: 'Time Picker',
    question: 'What time did your meeting start?'
  },
  {
    type: 'Date Time',
    subtype: 'Date Time Picker',
    question: 'When is your next appointment?'
  },
  {
    type: 'Date Time',
    subtype: 'Time Range',
    question: 'Select your preferred working hours'
  },

  // File Upload
  {
    type: 'File Upload',
    subtype: 'Image Upload',
    question: 'Upload an image of your ID card'
  },
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your resume'
  },
  {
    type: 'File Upload',
    subtype: 'Video Upload',
    question: 'Upload a video introduction'
  },
  {
    type: 'File Upload',
    subtype: 'Audio Upload',
    question: 'Upload an audio feedback'
  },
  {
    type: 'File Upload',
    subtype: 'Any File Upload',
    question: 'Upload any supporting document'
  },

  // Slider
  {
    type: 'Slider',
    subtype: 'Numeric Slider',
    question: 'Select your satisfaction level',
    min: '1',
    max: '10',
    step: '1'
  },
  {
    type: 'Slider',
    subtype: 'Range Slider',
    question: 'Select your preferred price range',
    min: '100',
    max: '1000',
    step: '50'
  },

  // Yes No
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Do you have a valid PAN Card?'
  },
  {
    type: 'Yes No',
    subtype: 'True False',
    question: 'Is your address correct?'
  },
  {
    type: 'Yes No',
    subtype: 'Agree Disagree',
    question: 'Do you agree with the terms and conditions?'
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