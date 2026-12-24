import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill rows for matrix grid
async function fillMatrixRows(page: Page, rows: string[]) {
  for (let i = 0; i < rows.length; i++) {
    await page.getByRole('button', { name: 'Add Row' }).click();
    await delay();
    const rowName = i === 0 ? 'Row' : `Row ${i + 1}`;
    await page.getByRole('textbox', { name: rowName }).click();
    await page.getByRole('textbox', { name: rowName }).fill(rows[i]);
    await delay();
  }
}

// Helper to fill columns for matrix grid
async function fillMatrixColumns(page: Page, columns: string[]) {
  for (let i = 0; i < columns.length; i++) {
    await page.getByRole('button', { name: 'Add Column' }).click();
    await delay();
    const colName = i === 0 ? 'Column' : `Column ${i + 1}`;
    await page.getByRole('textbox', { name: colName }).click();
    await page.getByRole('textbox', { name: colName }).fill(columns[i]);
    await delay();
  }
}

// Base function to select Matrix Grid and open subtype dropdown
async function selectMatrixGridBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Matrix Grid' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Matrix Grid - Single Choice Matrix
export async function fillSingleChoiceMatrix(page: Page, question: string, rows: string[], columns: string[]) {
  
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();

  await selectMatrixGridBase(page, question);

  await page.getByRole('option', { name: 'Single Choice Matrix' }).click();
  await delay();
  await fillMatrixRows(page, rows);
  await fillMatrixColumns(page, columns);
}

// Matrix Grid - Multiple Choice Matrix
export async function fillMultipleChoiceMatrix(page: Page, question: string, rows: string[], columns: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectMatrixGridBase(page, question);
  await page.getByRole('option', { name: 'Multiple Choice Matrix' }).click();
  await delay();
  await fillMatrixRows(page, rows);
  await fillMatrixColumns(page, columns);
}

// Matrix Grid - Rating Matrix
export async function fillRatingMatrix(page: Page, question: string, rows: string[], columns: string[]) {
  await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  
  await selectMatrixGridBase(page, question);
  await page.getByRole('option', { name: 'Rating Matrix' }).click();
  await delay();
  await fillMatrixRows(page, rows);
  await fillMatrixColumns(page, columns);
}

// Matrix Grid - Text Matrix
export async function fillTextMatrix(page: Page, question: string, rows: string[], columns: string[]) {
  
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await selectMatrixGridBase(page, question);
  await page.getByRole('option', { name: 'Text Matrix' }).click();
  await delay();
  await fillMatrixRows(page, rows);
  await fillMatrixColumns(page, columns);
}