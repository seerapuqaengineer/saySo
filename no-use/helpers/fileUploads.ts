import { Page } from '@playwright/test';

// Helper function to add delay between actions
async function delay(ms: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

// Base function to select File Upload and open subtype dropdown
async function selectFileUploadBase(page: Page , question: string) {
  await page.getByRole('textbox', { name: 'Enter your question here' }).fill(question);
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Text Input' }).click();
  await delay();
  await page.getByRole('option', { name: 'File Upload' }).click();
  await delay();
  await page.getByRole('combobox').filter({ hasText: 'Select subtype (optional)' }).click();
  await delay();
}

// Select Image Upload subtype
export async function selectImageUpload(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question', exact: true }).click();
  await delay();
  await selectFileUploadBase(page,question);
  await page.getByRole('option', { name: 'Image Upload' }).click();
  await delay();
}

// Select Document Upload subtype
export async function selectDocumentUpload(page: Page, question: string) {
await page.getByRole('button', { name: 'Edit question' }).nth(2).click();
  await delay();
  await selectFileUploadBase(page,question);
  await page.getByRole('option', { name: 'Document Upload' }).click();
  await delay();
}

// Select Video Upload subtype
export async function selectVideoUpload(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(3).click();
  await delay();
  await selectFileUploadBase(page,question);
  await page.getByRole('option', { name: 'Video Upload' }).click();
  await delay();
}

// Select Audio Upload subtype
export async function selectAudioUpload(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(4).click();
  await delay();
  await selectFileUploadBase(page,question);
  await page.getByRole('option', { name: 'Audio Upload' }).click();
  await delay();
}

// Select Any File Upload subtype
export async function selectAnyFileUpload(page: Page, question: string) {
  await page.getByRole('button', { name: 'Edit question' }).nth(5).click();
  await delay();
  await selectFileUploadBase(page,question);
  await page.getByRole('option', { name: 'Any File Upload' }).click();
  await delay();
}

