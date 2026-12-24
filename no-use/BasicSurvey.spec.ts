import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/basicSurvey.json';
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
  // Daily updates - Single Choice
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'How often do you check daily updates?',
    options: ['Every hour', 'Once a day', 'Rarely']
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which news source do you prefer for daily updates?',
    options: ['BBC', 'CNN', 'Reuters']
  },
  {
    type: 'Single Choice',
    subtype: 'Image Choice Single',
    question: 'Select the type of daily update you like:',
    options: ['Weather', 'Finance', 'Sports']
  },
  {
    type: 'Single Choice',
    subtype: 'Icon Choice Single',
    question: 'Choose your favorite notification icon:',
    options: ['Bell', 'Envelope', 'Flag']
  },
  {
    type: 'Single Choice',
    subtype: 'Button Choice Single',
    question: 'Pick your preferred update delivery method:',
    options: ['Email', 'SMS', 'Push Notification']
  },
  {
    type: 'Single Choice',
    subtype: 'Poll',
    question: 'Which update is most important to you?',
    options: ['Weather', 'Finance', 'Sports']
  },

  // Technology & Innovations - Multiple Choice
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Select technologies you use daily',
    options: ['AI', 'Cloud', 'IoT', 'Blockchain']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Image Choice Multiple',
    question: 'Pick the gadgets you own',
    options: ['Smartphone', 'Tablet', 'Smartwatch', 'Laptop']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Icon Choice Multiple',
    question: 'Select the innovation icons you like:',
    options: ['Robot', 'Rocket', 'Lightbulb', 'Gear']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Button Choice Multiple',
    question: 'Choose your favorite programming languages:',
    options: ['JavaScript', 'Python', 'Java', 'C#']
  },

  // Customer experience - Text Input
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'What is your customer ID?',
    min: '2',
    max: '20',
    placeholderText: 'Enter your customer ID'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Describe your last customer service experience',
    min: '50',
    max: '2000',
    placeholderText: 'Share your feedback'
  },
  {
    type: 'Text Input',
    subtype: 'Email',
    question: 'What is your contact email?',
    placeholderText: 'customer@example.com'
  },
  {
    type: 'Text Input',
    subtype: 'Phone',
    question: 'What is your contact phone number?',
    placeholderText: '+1234567890'
  },
  {
    type: 'Text Input',
    subtype: 'Url',
    question: 'What is your company website?',
    placeholderText: 'https://www.company.com'
  },
  {
    type: 'Text Input',
    subtype: 'Number Input',
    question: 'How many purchases have you made?',
    placeholderText: 'Enter number of purchases'
  },
  {
    type: 'Text Input',
    subtype: 'Password',
    question: 'Set a password for your account',
    placeholderText: 'Create a password'
  },

  // University - Rating Scale
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate your university experience?',
    max: '5'
  },
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'Rate your satisfaction with university facilities from 1 to 10',
    min: '1',
    max: '10'
  },
  {
    type: 'Rating Scale',
    subtype: 'Emoji Scale',
    question: 'How do you feel about university life?',
    emojis: ['😊', '😐', '😞']
  },
  {
    type: 'Rating Scale',
    subtype: 'Nps',
    question: 'How likely are you to recommend your university?',
    min: '0',
    max: '10'
  },
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'The university provides adequate support.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Rating Scale',
    subtype: 'Thumbs Up Down',
    question: 'Did you like the new campus facility?',
    options: ['Thumbs Up', 'Thumbs Down']
  },
  {
    type: 'Rating Scale',
    subtype: 'Heart Rating',
    question: 'How much do you love your university?',
    max: '5'
  },

  // User information - Ranking
  {
    type: 'Ranking',
    subtype: 'Drag Drop Ranking',
    question: 'Rank your favorite hobbies',
    items: ['Reading', 'Traveling', 'Gaming']
  },
  {
    type: 'Ranking',
    subtype: 'Numbered Ranking',
    question: 'Rank your preferred learning methods',
    items: ['Online', 'Classroom', 'Self-study'],
    min: '1',
    max: '3'
  },

  // Basic information - Matrix Grid
  {
    type: 'Matrix Grid',
    subtype: 'Single Choice Matrix',
    question: 'How satisfied are you with the following aspects of basic information?',
    rows: ['Name Accuracy', 'Address Accuracy', 'Contact Info'],
    columns: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Multiple Choice Matrix',
    question: 'Which details do you update regularly?',
    rows: ['Email', 'Phone', 'Address'],
    columns: ['Monthly', 'Yearly', 'Never']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Rating Matrix',
    question: 'Rate the following information accuracy:',
    rows: ['Name', 'Address', 'Phone'],
    columns: ['1', '2', '3', '4', '5']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Text Matrix',
    question: 'Provide comments for the following information:',
    rows: ['Name', 'Address', 'Phone'],
    columns: ['Comment']
  },

  // Employee Feedback - Date Time
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'On which date did you join the company?'
  },
  {
    type: 'Date Time',
    subtype: 'Date Range',
    question: 'Select the period for your last vacation'
  },
  {
    type: 'Date Time',
    subtype: 'Time Picker',
    question: 'What time did your last meeting start?'
  },
  {
    type: 'Date Time',
    subtype: 'Date Time Picker',
    question: 'When is your next performance review?'
  },
  {
    type: 'Date Time',
    subtype: 'Time Range',
    question: 'Select your preferred working hours'
  },

  // Employee Feedback - File Upload
  {
    type: 'File Upload',
    subtype: 'Image Upload',
    question: 'Upload your employee ID photo'
  },
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your latest appraisal document'
  },
  {
    type: 'File Upload',
    subtype: 'Video Upload',
    question: 'Upload a video introduction for your team'
  },
  {
    type: 'File Upload',
    subtype: 'Audio Upload',
    question: 'Upload an audio feedback about your manager'
  },
  {
    type: 'File Upload',
    subtype: 'Any File Upload',
    question: 'Upload any supporting document for feedback'
  },

  // Employee Feedback - Slider
  {
    type: 'Slider',
    subtype: 'Numeric Slider',
    question: 'Select your job satisfaction level',
    min: '1',
    max: '10',
    step: '1'
  },
  {
    type: 'Slider',
    subtype: 'Range Slider',
    question: 'Select your preferred salary range',
    min: '30000',
    max: '150000',
    step: '5000'
  },

  // Employee Feedback - Yes No
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Are you satisfied with your current role?'
  },
  {
    type: 'Yes No',
    subtype: 'True False',
    question: 'Is your feedback honest?'
  },
  {
    type: 'Yes No',
    subtype: 'Agree Disagree',
    question: 'Do you agree with the company policies?'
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