import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to fill slider values
async function fillSliderValues(page: Page, min: string, max: string, step: string) {
  await page.getByPlaceholder('0', { exact: true }).click();
  await delay();
  await page.getByPlaceholder('0', { exact: true }).fill(min);
  await delay();
  await page.getByPlaceholder('100').click();
  await delay();
  await page.getByPlaceholder('100').fill(max);
  await delay();
  await page.getByPlaceholder('1', { exact: true }).click();
  await delay();
  await page.getByPlaceholder('1', { exact: true }).fill(step);
  await delay();
}

// Base function to select Slider and open subtype dropdown
async function selectSliderBase(page: Page, question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'Slider' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Fill Numeric Slider
export async function fillNumericSlider(page: Page, question: string, min: string, max: string, step: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await selectSliderBase(page,question);
  await page.getByRole('option', { name: 'Numeric Slider' }).click();
  await delay();
  await fillSliderValues(page, min, max, step);
}

// Fill Range Slider
export async function fillRangeSlider(page: Page, question: string, min: string, max: string, step: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectSliderBase(page,question);
  await page.getByRole('option', { name: 'Range Slider' }).click();
  await delay();
  await fillSliderValues(page, min, max, step);
}