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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Short Text' }).click();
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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Long Text' }).click();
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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Email' }).click();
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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Phone' }).click();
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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Number Input' }).click();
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
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByLabel('Text Input').getByText('Text Input').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Url' }).click();
  await delay();
  await page.getByText('Password').click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter placeholder text' }).fill(placeholderText);
  await delay();
}

// Helper to fill single choice question
export async function fillSingleChoiceQuestion(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Single Choice').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Radio Buttons').click();
  await delay();
  for (let i = 0; i < options.length; i++) {
    await page.getByRole('button', { name: 'Add Option' }).click();
    await delay();
    const optionName = i === 0 ? 'Option' : `Option ${i + 1}`;
    await page.getByRole('textbox', { name: optionName }).fill(options[i]);
    await delay();
  }
  await page.locator('._root_1bgri_1').click();
  await delay();
}

// Helper to fill file upload question
export async function fillFileUploadQuestion(page: Page, question: string, subtype: string, fileTypes: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Multiple Choice' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Multiple Choice' }).click();
  await delay();
  await page.getByText('File Upload').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText(subtype).click();
  await delay();
  await page.getByRole('textbox', { name: 'e.g., jpg, png, pdf' }).fill(fileTypes);
  await delay();
  await page.locator('._root_1bgri_1').click();
  await delay();
}

// Helper to fill rating scale question
export async function fillRatingScaleQuestion(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Rating Scale').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Numeric Scale').click();
  await delay();
  await page.locator('._root_1bgri_1').click();
  await delay();
}

// Helper to fill ranking question
export async function fillRankingQuestion(page: Page, question: string, items: string[], min: string, max: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(5).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Ranking' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Numbered Ranking').click();
  await delay();
  for (let i = 0; i < items.length; i++) {
    await page.getByRole('button', { name: 'Add Item' }).click();
    await delay();
    const itemName = i === 0 ? 'Item' : `Item ${i + 1}`;
    await page.getByRole('textbox', { name: itemName }).fill(items[i]);
    await delay();
  }
  await page.getByPlaceholder('e.g., 1').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 5').fill(max);
  await delay();
  await page.locator('._root_1bgri_1').click();
  await delay();
}

// Helper to fill matrix grid question
export async function fillMatrixGridQuestion(page: Page, question: string, rows: string[], columns: string[]) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).nth(5).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Matrix Grid').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Multiple Choice Matrix').click();
  await delay();
  for (let i = 0; i < rows.length; i++) {
    await page.getByRole('button', { name: 'Add Row' }).click();
    await delay();
    const rowName = i === 0 ? 'Row' : `Row ${i + 1}`;
    await page.getByRole('textbox', { name: rowName }).fill(rows[i]);
    await delay();
  }
  for (let i = 0; i < columns.length; i++) {
    await page.getByRole('button', { name: 'Add Column' }).click();
    await delay();
    const colName = i === 0 ? 'Column' : `Column ${i + 1}`;
    await page.getByRole('textbox', { name: colName }).fill(columns[i]);
    await delay();
  }
  await page.locator('._root_1bgri_1').click();
  await delay();
}

// Helper to fill date time question
export async function fillDateTimeQuestion(page: Page, question: string, start: string, end: string) {
  await page.locator('div:nth-child(7) > ._questionHeader_na3zn_32 > ._iconButtonRow_na3zn_63 > button:nth-child(3)').click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Date Time' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Date Time' }).click();
  await delay();
  await page.getByLabel('Date Time').getByText('Date Time').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Date Time Picker').click();
  await delay();
  await page.getByRole('textbox').nth(1).fill(start);
  await delay();
  await page.getByRole('textbox').nth(2).fill(end);
  await delay();
  await page.locator('._footerActions_na3zn_485 > ._root_65gbv_1 > ._root_1bgri_1').click();
  await delay();
}

// Helper to fill slider question
export async function fillSliderQuestion(page: Page, question: string, min: string) {
  await page.locator('div:nth-child(9) > ._questionHeader_na3zn_32 > ._iconButtonRow_na3zn_63 > button:nth-child(3)').click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Slider' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Slider' }).click();
  await delay();
  await page.getByRole('option', { name: 'Slider' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Range Slider').click();
  await delay();
  await page.getByPlaceholder('0', { exact: true }).fill(min);
  await delay();
  await page.locator('._footerActions_na3zn_485 > ._root_65gbv_1 > ._root_1bgri_1').click();
  await delay();
}

// Helper to fill yes/no question
export async function fillYesNoQuestion(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).click();
  await delay();
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Yes No').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No Buttons' }).click();
  await delay();
  await page.locator('._root_1bgri_1').click();
  await delay();
}