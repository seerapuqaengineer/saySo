import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill ranking items
async function fillRankingItems(page: Page, items: string[]) {
  for (let i = 0; i < items.length; i++) {
    await page.getByRole('button', { name: 'Add Item' }).click();
    await delay();
    const itemName = i === 0 ? 'Item' : `Item ${i + 1}`;
    await page.getByRole('textbox', { name: itemName }).click();
    await page.getByRole('textbox', { name: itemName }).fill(items[i]);
    await delay();
  }
}

// Helper to fill min/max placeholders
async function fillRankingMinMax(page: Page, min: string, max: string) {
  await page.getByPlaceholder('e.g., 1').click();
  await page.getByPlaceholder('e.g., 1').fill(min);
  await delay();
  await page.getByPlaceholder('e.g., 5').click();
  await page.getByPlaceholder('e.g., 5').fill(max);
  await delay();
}

// Base function to select Ranking and open subtype dropdown
async function selectRankingBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Ranking' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Ranking with Drag Drop Ranking subtype
export async function fillRankingDragDrop(page: Page, question: string, items: string[], min: string, max: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await selectRankingBase(page, question);
  await page.getByText('Drag Drop Ranking').click();
  await delay();
  await fillRankingItems(page, items);
  await fillRankingMinMax(page, min, max);
}

// Ranking with Numbered Ranking subtype
export async function fillRankingNumbered(page: Page, question: string, items: string[], min: string, max: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectRankingBase(page, question);
  await page.getByText('Drag Drop Ranking').click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Drag Drop Ranking' }).click();
  await delay();
  await page.getByText('Numbered Ranking').click();
  await delay();
  await fillRankingItems(page, items);
  await fillRankingMinMax(page, min, max);
}