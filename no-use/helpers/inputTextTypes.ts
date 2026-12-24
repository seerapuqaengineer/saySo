import { test, expect, Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill a text input question
export async function fillTextInputQuestion(page: Page, question: string, placeholder: string, min: string, max: string, placeholderText: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Short Text').click();
  await delay();
  await page.getByPlaceholder('e.g., 10').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 500').fill(max);
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a Short Text Input question
export async function fillShortTextInputQuestion(
  page: Page,
  question: string,
  min: string,
  max: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Short Text' }).click();
  await delay();
  await page.getByPlaceholder('e.g., 10').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 500').fill(max);
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a Long Text Input question
export async function fillLongTextInputQuestion(
  page: Page,
  question: string,
  min: string,
  max: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Long Text').click();
  await delay();
  await page.getByPlaceholder('e.g., 10').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 500').fill(max);
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill an Email Input question
export async function fillEmailInputQuestion(
  page: Page,
  question: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Email' }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a Phone Input question
export async function fillPhoneInputQuestion(
  page: Page,
  question: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Phone' }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a Number Input question
export async function fillNumberInputQuestion(
  page: Page,
  question: string,
  min: string,
  max: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question' }).nth(5).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Number Input').click();
  await delay();
  await page.getByPlaceholder('e.g., 10').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 500').fill(max);
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a URL Input question
export async function fillUrlInputQuestion(
  page: Page,
  question: string,
  placeholderText: string
) {
  await page.getByRole('button', { name: 'Edit question' }).nth(6).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Url' }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill a Password Input question
export async function fillPasswordInputQuestion(
  page: Page,
  question: string,
  placeholderText: string
) {

  await page.getByRole('button', { name: 'Edit question' }).nth(7).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Password', { exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}
