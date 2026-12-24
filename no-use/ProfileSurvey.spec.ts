import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { QuestionBuilderPage } from '../helpers/QuestionBuilderPage';
import testData from '../fixures/profileSurvey.json';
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
    question: 'How many years of professional experience do you have?',
    placeholderText: 'Enter number of years'
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which department do you work in?',
    options: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Other']
  },
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'What is your current employment status?',
    options: ['Full-time', 'Part-time', 'Contract', 'Intern']
  },

  // Technology & Innovations
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which of the following technologies do you use regularly at work?',
    options: ['Cloud Computing', 'AI/ML', 'Big Data', 'IoT', 'Blockchain', 'None of these']
  },
  {
    type: 'Single Choice',
    subtype: 'Image Choice Single',
    question: 'Select your preferred device for daily work:',
    options: ['Laptop', 'Desktop', 'Tablet', 'Smartphone']
  },
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate your comfort level with new technologies?',
    max: '5'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Describe a recent innovation you implemented or contributed to at work.',
    min: '20',
    max: '1000',
    placeholderText: 'Share your experience'
  },

  // Daily Updates
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Do you check company updates on the intranet daily?'
  },
  {
    type: 'Single Choice',
    subtype: 'Poll',
    question: 'How do you prefer to receive daily updates?',
    options: ['Email', 'Company Portal', 'Mobile App', 'Team Meetings']
  },

  // Customer Experience
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'Rate your satisfaction with the current customer support tools (1-10)',
    min: '1',
    max: '10'
  },
  {
    type: 'Multiple Choice',
    subtype: 'Button Choice Multiple',
    question: 'Which customer experience channels do you interact with?',
    options: ['Phone', 'Email', 'Live Chat', 'Social Media', 'In-person']
  },
  {
    type: 'Rating Scale',
    subtype: 'Thumbs Up Down',
    question: 'Do you feel empowered to resolve customer issues efficiently?',
    options: ['Thumbs Up', 'Thumbs Down']
  },

  // University / Education
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'What is your highest level of education?',
    options: ['High School', 'Bachelor\'s', 'Master\'s', 'PhD', 'Other']
  },
  {
    type: 'Text Input',
    subtype: 'Short Text',
    question: 'Which university or institution did you graduate from?',
    min: '2',
    max: '100',
    placeholderText: 'Enter institution name'
  },

  // Employee Feedback
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'I receive adequate support from my manager.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'What improvements would you suggest for the workplace environment?',
    min: '20',
    max: '1000',
    placeholderText: 'Share your suggestions'
  },

  // User Information
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'When did you join the company?'
  },
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your latest resume or CV'
  }
];

// Example of another survey
const anotherSurveyTitle = "University Student Daily Life & Technology Survey";

const universitySurveyQuestions = [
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
    question: 'What is your university email address?',
    placeholderText: 'example@university.edu'
  },
  {
    type: 'Single Choice',
    subtype: 'Dropdown',
    question: 'Which year are you currently in?',
    options: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate']
  },
  {
    type: 'Single Choice',
    subtype: 'Radio Buttons',
    question: 'What is your major field of study?',
    options: ['Engineering', 'Business', 'Arts', 'Science', 'Law', 'Other']
  },

  // Daily Updates
  {
    type: 'Yes No',
    subtype: 'Yes No Buttons',
    question: 'Do you check university announcements daily?'
  },
  {
    type: 'Single Choice',
    subtype: 'Poll',
    question: 'How do you prefer to receive daily updates?',
    options: ['Email', 'University Portal', 'Mobile App', 'Notice Board']
  },

  // Technology & Innovations
  {
    type: 'Multiple Choice',
    subtype: 'Checkboxes',
    question: 'Which of the following technologies do you use for your studies?',
    options: ['Online Learning Platforms', 'Cloud Storage', 'Coding Tools', 'Collaboration Apps', 'None of these']
  },
  {
    type: 'Single Choice',
    subtype: 'Image Choice Single',
    question: 'Select your primary device for attending online classes:',
    options: ['Laptop', 'Tablet', 'Smartphone', 'Desktop']
  },
  {
    type: 'Rating Scale',
    subtype: 'Star Rating',
    question: 'How would you rate your university\'s technology infrastructure?',
    max: '5'
  },

  // University Life
  {
    type: 'Multiple Choice',
    subtype: 'Button Choice Multiple',
    question: 'Which campus facilities do you use most frequently?',
    options: ['Library', 'Cafeteria', 'Sports Center', 'Labs', 'Student Center']
  },
  {
    type: 'Rating Scale',
    subtype: 'Numeric Scale',
    question: 'Rate your satisfaction with campus Wi-Fi (1-10)',
    min: '1',
    max: '10'
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'Describe a memorable experience from your university life.',
    min: '20',
    max: '1000',
    placeholderText: 'Share your story'
  },

  // Student Feedback
  {
    type: 'Rating Scale',
    subtype: 'Likert Scale',
    question: 'Please indicate your agreement with the following statement:',
    statement: 'The university provides sufficient academic support.',
    scale: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree']
  },
  {
    type: 'Text Input',
    subtype: 'Long Text',
    question: 'What improvements would you suggest for student services?',
    min: '20',
    max: '1000',
    placeholderText: 'Share your suggestions'
  },

  // User Information
  {
    type: 'Date Time',
    subtype: 'Date Picker',
    question: 'When did you enroll in the university?'
  },
  {
    type: 'File Upload',
    subtype: 'Document Upload',
    question: 'Upload your student ID card'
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