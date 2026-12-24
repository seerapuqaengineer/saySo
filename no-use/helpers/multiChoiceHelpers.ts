import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

type QuestionType =
  | 'Short Text'
  | 'Long Text'
  | 'Email'
  | 'Phone'
  | 'Number Input'
  | 'Url'
  | 'Password';

interface QuestionOptions {
  question: string;
  min?: string;
  max?: string;
  placeholderText?: string;
  type: QuestionType;
  // The index of the question to edit (0-based)
  questionIndex: number;
}

/**
 * Fills a question form dynamically based on the provided options.
 * @param page Playwright Page object
 * @param options QuestionOptions object
 */
export async function fillQuestion(page: Page, options: QuestionOptions) {
  const {
    question,
    min,
    max,
    placeholderText = '',
    type,
    questionIndex,
  } = options;

  // Click the correct "Edit question" button by index, using exact matching
  await page.getByRole('button', { name: 'Edit question', exact: true }).nth(questionIndex).click();
  await delay();

  // Fill the question text
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();

  // Open the question type combobox and select "Text Input"
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();

  // Open the subtype combobox
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();

  // Select the subtype based on the type
  switch (type) {
    case 'Short Text':
      await page.getByRole('option', { name: 'Short Text' }).click();
      break;
    case 'Long Text':
      await page.getByText('Long Text').click();
      break;
    case 'Email':
      await page.getByRole('option', { name: 'Email' }).click();
      break;
    case 'Phone':
      await page.getByRole('option', { name: 'Phone' }).click();
      break;
    case 'Number Input':
      await page.getByText('Number Input').click();
      break;
    case 'Url':
      await page.getByRole('option', { name: 'Url' }).click();
      break;
    case 'Password':
      await page.getByText('Password', { exact: true }).click();
      break;
    default:
      throw new Error(`Unsupported question type: ${type}`);
  }
  await delay();

  // Fill min and max if applicable
  if (type === 'Short Text' || type === 'Long Text' || type === 'Number Input') {
    if (min !== undefined) {
      await page.getByPlaceholder('e.g., 10').fill(min);
      await delay();
    }
    if (max !== undefined) {
      await page.getByPlaceholder('e.g., 500').fill(max);
      await delay();
    }
  }

  // Fill placeholder text if applicable
  if (
    type === 'Short Text' ||
    type === 'Long Text' ||
    type === 'Email' ||
    type === 'Phone' ||
    type === 'Number Input' ||
    type === 'Url' ||
    type === 'Password'
  ) {
    await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
    await delay();
  }
}

// Example usage:
// await fillQuestion(page, {
//   question: 'What is your name?',
//   min: '1',
//   max: '100',
//   placeholderText: 'Enter your name',
//   type: 'Short Text',
//   questionIndex: 0,
// });