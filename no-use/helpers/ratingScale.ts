import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill min and max placeholders for rating scales
async function fillRatingScaleMinMax(page: Page, min: string, max: string) {
  await page.getByPlaceholder('1').click();
  await delay();
  await page.getByPlaceholder('1').fill(min);
  await delay();
  await page.getByPlaceholder('5').click();
  await delay();
  await page.getByPlaceholder('5').fill(max);
  await delay();
}

// Base function to select Rating Scale and open subtype dropdown
async function selectRatingScaleBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Rating Scale' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Rating Scale with Star Rating
export async function fillRatingScaleStar(page: Page, question: string, min: string = '', max: string = '5') {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await selectRatingScaleBase(page, question);
  await page.getByRole('option', { name: 'Star Rating' }).click();
  await delay();
  await fillRatingScaleMinMax(page, min, max);
  await page.getByRole('combobox').filter({ hasText: 'Rating Scale' }).click();
  await delay();
  await page.locator('html').click();
  await delay();
}

// Rating Scale with Numeric Scale
export async function fillRatingScaleNumeric(page: Page, question: string, min: string = '1', max: string = '5') {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectRatingScaleBase(page, question);
  await page.getByRole('option', { name: 'Numeric Scale' }).click();
  await delay();
  await fillRatingScaleMinMax(page, min, max);
}

// Rating Scale with Emoji Scale
export async function fillRatingScaleEmoji(page: Page, question: string) {
   await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await selectRatingScaleBase(page, question);
  await page.getByRole('option', { name: 'Emoji Scale' }).click();
  //await page.getByRole('combobox').filter({ hasText: 'Emoji Scale' }).click();
  await delay();
}

// Rating Scale with NPS
export async function fillRatingScaleNps(page: Page, question: string, min: string = '', max: string = '10') {
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await selectRatingScaleBase(page, question);
  await page.getByRole('option', { name: 'Nps' }).click();
  //await page.getByRole('combobox').filter({ hasText: 'Nps' }).click();
  await delay();
  await fillRatingScaleMinMax(page, min, max);
}

// Rating Scale with Likert Scale
export async function fillRatingScaleLikert(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(5).click();
  await delay();
  await selectRatingScaleBase(page, question);
   await page.getByRole('option', { name: 'Likert Scale' }).click();
  //await page.getByRole('combobox').filter({ hasText: 'Likert Scale' }).click();
  await delay();
}

// Rating Scale with Heart Rating
export async function fillRatingScaleHeart(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(6).click();
  await delay();
  await selectRatingScaleBase(page, question);
  await page.getByRole('option', { name: 'Heart Rating' }).click();
  //await page.getByRole('combobox').filter({ hasText: 'Heart Rating' }).click();
  await delay();
}