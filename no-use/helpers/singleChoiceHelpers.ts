import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill options for single choice questions
async function fillSingleChoiceOptions(page: Page, options: string[]) {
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

// Base function to select Single Choice and open subtype dropdown
async function selectSingleChoiceBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByText('Single Choice').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Single Choice with Radio Buttons
export async function fillSingleChoiceRadioButtons(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByText('Radio Buttons').click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}

// Single Choice with Dropdown
export async function fillSingleChoiceDropdown(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByRole('option', { name: 'Dropdown' }).click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}

// Single Choice with Image Choice Single
export async function fillSingleChoiceImage(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByText('Image Choice Single').click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}

// Single Choice with Icon Choice Single
export async function fillSingleChoiceIcon(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByText('Icon Choice Single').click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}

// Single Choice with Button Choice Single
export async function fillSingleChoiceButton(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(5).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByText('Button Choice Single').click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}

// Single Choice with Poll
export async function fillSingleChoicePoll(page: Page, question: string, options: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(6).click();
  await delay();
  await selectSingleChoiceBase(page, question);
  await page.getByRole('option', { name: 'Poll' }).click();
  await delay();
  await fillSingleChoiceOptions(page, options);
}