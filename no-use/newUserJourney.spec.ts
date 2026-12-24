import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/newUserJourney.json';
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
      case 'New User Journey':
        await page.goto('/surveys/new-user-journey');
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
  // Basic Information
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
    subtype: 'Email',
    question: 'What is your email address?',
    placeholderText: 'example@domain.com'
  },
  {
    type: 'Text Input',
    subtype: 'Phone',
    question: 'What is your contact number?',
    placeholderText: '+1234567890'
  },
  {
    type: 'Text Input',
    subtype: 'Number Input',
    question: 'How many years of experience do you have?',
    placeholderText: 'Enter number of years'
  },

  // User Information
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which department do you belong to?',
    options: ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Other']
  },
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'What is your current role?',
    options: ['Student', 'Employee', 'Manager', 'Executive', 'Other']
  },

  // Daily Updates
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Do you receive daily updates from your team?'
  },
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which channels do you use for daily updates?',
    options: ['Email', 'Slack', 'Teams', 'WhatsApp', 'Other']
  },
  {
    type: 'Single Choice',
    subtype: 'Poll',
    question: 'How useful do you find the daily updates?',
    options: ['Very Useful', 'Somewhat Useful', 'Not Useful']
  },

  // Technology & Innovations
  {
    type: 'Single Choice',
    subtype: 'Icon Choice Single',
    question: 'Which technology do you use most frequently?',
    options: ['Laptop', 'Tablet', 'Smartphone', 'Desktop']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Image Choice Multiple',
    question: 'Select the innovative tools you have used in the last month:',
    options: ['AI Assistant', 'Cloud Storage', 'Project Management App', 'Video Conferencing']
  },
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate your company’s adoption of new technology?',
    max: '5'
  },

  // Customer Experience
  {
    type: 'Rating Scale',
    subtype: 'Nps',
    question: 'How likely are you to recommend our service to a friend?',
    min: '0',
    max: '10'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Describe a recent positive customer experience you had.',
    min: '20',
    max: '1000',
    placeholderText: 'Share your experience'
  },
  {
    type: 'Rating Scale',
    subtype: 'Emoji Scale',
    question: 'How do you feel about our customer support?',
    emojis: ['😀', '😐', '😞']
  },

  // University
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which university are you currently enrolled in or graduated from?',
    options: ['Harvard', 'Stanford', 'MIT', 'Oxford', 'Other']
  },
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'What is your major or field of study?',
    min: '2',
    max: '100',
    placeholderText: 'Enter your major'
  },
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'When did you join your current university?'
  },

  // Employee Feedback
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'I feel valued as an employee.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Multiple Choice',
    subtype: 'Button Choice Multiple',
    question: 'Which benefits do you value the most?',
    options: ['Health Insurance', 'Remote Work', 'Flexible Hours', 'Bonuses']
  },
  {
    type: 'Slider',
    subtype: 'Numeric Slider',
    question: 'How satisfied are you with your work-life balance?',
    min: '1',
    max: '10',
    step: '1'
  },

  // User Journey
  {
    type: 'Ranking',
    subtype: 'Drag Drop Ranking',
    question: 'Rank the following onboarding steps by usefulness:',
    items: ['Welcome Email', 'Training Session', 'Mentor Assignment', 'HR Introduction']
  },
  {
    type: 'Matrix Grid',
    subtype: 'Single Choice Matrix',
    question: 'How satisfied are you with the following aspects of your onboarding?',
    rows: ['Clarity', 'Support', 'Resources'],
    columns: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
  },

  // File Upload
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your employee ID proof'
  },

  // Date Time
  {
    type: 'Date Time',
    subtype: 'Time Picker',
    question: 'What time do you usually start your workday?'
  },

  // Yes No
  {
    type: 'Yes No',
    subtype: 'Agree Disagree',
    question: 'Do you agree with the company’s remote work policy?'
  },

  // Technology
  {
    type: 'Multiple Choice',
    subtype: 'Icon Choice Multiple',
    question: 'Which of the following apps do you use for work?',
    options: ['Zoom', 'Slack', 'Teams', 'Google Meet']
  },

  // Customer Experience
  {
    type: 'Slider',
    subtype: 'Range Slider',
    question: 'Select your preferred response time for customer queries (in hours)',
    min: '1',
    max: '48',
    step: '1'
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