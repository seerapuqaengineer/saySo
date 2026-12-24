import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Select "Yes No" from the main type dropdown for a question
export async function selectYesNoType(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Select "Yes No Buttons" subtype for a question
export async function selectYesNoButtonsSubtype(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No Buttons' }).click();
  await delay();
}

// Confirm "Yes No Buttons" is selected, then select "True False" subtype
export async function selectTrueFalseSubtype(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByRole('option', { name: 'True False' }).click();
  await delay();
}

// Confirm "True False" is selected, then select "Agree Disagree" subtype
export async function selectAgreeDisagreeSubtype(page: Page, question: string) {
 await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Yes No' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
  await page.getByText('Agree Disagree').click();
  await delay();
}