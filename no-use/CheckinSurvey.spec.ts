import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/checkinSurvey.json';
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
    question: 'What is your work email address?',
    placeholderText: 'example@company.com'
  },
  {
    type: 'Text Input',
    subtype: 'Number Input',
    question: 'What is your employee ID?',
    placeholderText: 'Enter your employee ID'
  },

  // Daily Updates
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'How are you feeling today?',
    options: ['Great', 'Good', 'Okay', 'Tired', 'Stressed']
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'What are your main goals for today?',
    min: '10',
    max: '500',
    placeholderText: 'List your goals for today'
  },
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Did you complete all your tasks yesterday?'
  },

  // Technology & Innovations
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which of the following tools did you use today?',
    options: ['Slack', 'Zoom', 'Jira', 'Confluence', 'GitHub']
  },
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate the reliability of our internal systems today?',
    max: '5'
  },

  // Customer Experience
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Did you interact with any customers today?',
    options: ['Yes', 'No']
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'If yes, please describe any customer feedback you received.',
    min: '0',
    max: '500',
    placeholderText: 'Share customer feedback (if any)'
  },

  // University / Learning
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which training modules have you completed this week?',
    options: ['Cybersecurity', 'Diversity & Inclusion', 'Product Training', 'Leadership']
  },
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'How would you rate the usefulness of recent training sessions?',
    min: '1',
    max: '10'
  },

  // User Information
  {
    type: 'Text Input',
    subtype: 'Phone',
    question: 'What is your contact number?',
    placeholderText: '+1234567890'
  },
  {
    type: 'Text Input',
    subtype: 'Url',
    question: 'Share your LinkedIn profile URL (optional)',
    placeholderText: 'https://www.linkedin.com/in/yourprofile'
  },

  // Employee Feedback
  {
    type: 'Rating Scale',
    subtype: 'Emoji Scale',
    question: 'How do you feel about your workload today?',
    emojis: ['😀', '😐', '😞']
  },
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'I have the resources I need to do my job well.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Yes No',
    subtype: 'Agree Disagree',
    question: 'Do you agree with the current remote work policy?'
  },

  // Daily Updates
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'What is today’s date?'
  },
  {
    type: 'Date Time',
    subtype: 'Time Picker',
    question: 'What time did you start work today?'
  },

  // Technology & Innovations
  {
    type: 'Single Choice',
    subtype: 'Icon Choice Single',
    question: 'Which device did you primarily use today?',
    options: ['Laptop', 'Desktop', 'Tablet', 'Mobile']
  },

  // Customer Experience
  {
    type: 'Rating Scale',
    subtype: 'Thumbs Up Down',
    question: 'Did you have a positive customer interaction today?',
    options: ['Thumbs Up', 'Thumbs Down']
  },

  // Employee Feedback
  {
    type: 'Slider',
    subtype: 'Numeric Slider',
    question: 'On a scale of 1-10, how productive do you feel today?',
    min: '1',
    max: '10',
    step: '1'
  },

  // University / Learning
  {
    type: 'Yes No',
    subtype: 'True False',
    question: 'Have you attended any learning sessions this week?'
  },

  // File Upload
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your completed daily report (if applicable)'
  },

  // Employee Feedback
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Any suggestions to improve your daily work experience?',
    min: '0',
    max: '500',
    placeholderText: 'Share your suggestions'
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