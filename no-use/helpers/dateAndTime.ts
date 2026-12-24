import { Page } from '@playwright/test';

type DateTimeQuestionType =
  | 'Date Picker'
  | 'Time Picker'
  | 'Date Time Picker'
  | 'Date Range'
  | 'Time Range';

interface DateTimeQuestion {
  type: DateTimeQuestionType;
  question: string;
  values?: { start: string; end: string }; // Only for range types
}

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill date/time values for Date/Time subtypes
async function fillDateTimeValues(page: Page, values: { start: string, end: string }) {
  await page.getByRole('textbox').nth(1).fill(values.start);
  await delay();
  await page.getByRole('textbox').nth(2).fill(values.end);
  await delay();
}

// Base function to select Date Time and open subtype dropdown
async function selectDateTimeBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Date Time').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Main dynamic function to fill any date/time question
export async function fillDateTimeQuestionDynamic(
  page: Page,
  questionData: DateTimeQuestion,
  questionIndex: number
) {
  // Click the correct "Edit question" button based on index
  await page.getByRole('button', { name: 'Edit question' }).nth(questionIndex).click();
  await delay();
  await selectDateTimeBase(page, questionData.question);

  switch (questionData.type) {
    case 'Date Picker':
      await page.getByRole('option', { name: 'Date Picker' }).click();
      break;
    case 'Time Picker':
      await page.getByRole('option', { name: 'Time Picker', exact: true }).click();
      break;
    case 'Date Time Picker':
      await page.getByRole('option', { name: 'Date Time Picker' }).click();
      break;
    case 'Date Range':
      await page.getByRole('option', { name: 'Date Range' }).click();
      await delay();
      if (questionData.values) {
        await fillDateTimeValues(page, questionData.values);
      }
      break;
    case 'Time Range':
      await page.getByRole('option', { name: 'Time Range' }).click();
      await delay();
      if (questionData.values) {
        await fillDateTimeValues(page, questionData.values);
      }
      break;
    default:
      throw new Error(`Unknown date/time question type: ${questionData.type}`);
  }
  await delay();
}

export type { DateTimeQuestion, DateTimeQuestionType };