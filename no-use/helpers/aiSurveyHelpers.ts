// aiSurveyhelp.ts

import { Page } from '@playwright/test';

/**
 * Adds a single choice question with all available options.
 */
export async function addSingleChoiceQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Single Choice - User selects').click();
  await page.getByRole('checkbox', { name: '• radio buttons' }).check();
  await page.getByRole('checkbox', { name: '• dropdown' }).check();
  await page.getByRole('checkbox', { name: '◉ icon choice single' }).check();
  await page.getByRole('checkbox', { name: '🖼 image choice single' }).check();
  await page.getByRole('checkbox', { name: '◻ button choice single' }).check();
  await page.getByRole('checkbox', { name: '• poll' }).check();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a multiple choice question with all available options.
 */
export async function addMultipleChoiceQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByRole('option', { name: 'Multiple Choice - User can' }).click();
  await page.getByText('checkboxes').click();
  await page.getByRole('checkbox', { name: '◉ icon choice multiple' }).check();
  await page.getByRole('checkbox', { name: '🖼 image choice multiple' }).check();
  await page.getByRole('checkbox', { name: '◻ button choice multiple' }).check();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a rating scale question with all available options.
 */
export async function addRatingScaleQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Rating Scale - Numeric or').click();
  await page.getByText('likert scale').click();
  await page.getByText('nps').click();
  await page.getByText('emoji scale').click();
  await page.getByText('heart rating').click();
  await page.getByText('numeric scale').click();
  await page.getByText('star rating', { exact: true }).click();
  await page.getByText('thumbs up down').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a ranking question with all available options.
 */
export async function addRankingQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Ranking - Order items by').click();
  await page.getByText('drag drop ranking').click();
  await page.getByText('numbered ranking').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a text input question with all available options.
 */
export async function addTextInputQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Text Input - Free text').click();
  await page.getByText('short text').click();
  await page.getByText('email').click();
  await page.getByText('number input').click();
  await page.getByText('number input').click();
  await page.getByText('number input').click();
  await page.getByText('password').click();
  await page.getByText('long text').click();
  await page.getByText('phone').click();
  await page.getByText('url').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a date/time question with all available options.
 */
export async function addDateTimeQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Date/Time - Date or time').click();
  await page.getByText('date picker').click();
  await page.getByText('•time picker').click();
  await page.getByText('date time picker').click();
  await page.getByText('•date range').click();
  await page.getByText('•time range').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a matrix/grid question with all available options.
 */
export async function addMatrixGridQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Matrix/Grid - Multiple').click();
  await page.getByText('single choice matrix').click();
  await page.getByText('multiple choice matrix').click();
  await page.getByText('text matrix').click();
  await page.getByText('rating matrix').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Adds a slider question with all available options.
 */
export async function addSliderQuestion(page: Page): Promise<void> {
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Add Question Type' }).click();
  await page.waitForTimeout(3000);
  await page.locator('span[data-slot="select-value"]', { hasText: 'Choose a type...' }).click();
  await page.getByText('Slider - Continuous or').click();
  await page.getByText('numeric slider').click();
  await page.getByText('range slider').click();
  await page.getByRole('button', { name: 'Add Type' }).click();
}

/**
 * Generates and approves all questions.
 */
export async function generateAndApproveQuestions(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Generate 15 Questions' }).click();
  await page.getByRole('button', { name: 'Approve All' }).click();
  await page.getByRole('button', { name: /Questions to Survey/ }).click();
}

/**
 * Fills in the survey details.
 */
export async function fillSurveyDetails(
  page: Page,
  surveyTitle: string,
  surveyDescription: string,
  surveyCategory: string
): Promise<void> {
  const titleBox = page.getByRole('textbox', { name: 'Enter survey title' });
  await titleBox.click();
  await titleBox.fill(surveyTitle);

  const descriptionBox = page.getByRole('textbox', { name: 'Enter survey description' });
  await descriptionBox.click();
  await descriptionBox.fill(surveyDescription);

  const categoryDropdown = page.getByRole('combobox').first();
  await categoryDropdown.click();

  const categoryOption = page.getByRole('option', { name: surveyCategory });
  await categoryOption.click();
}

/**
 * Selects a category, creating it if it does not exist.
 */
export async function selectCategory(page: Page, categoryName: string): Promise<void> {
// Add a new category: "Basic Information"
await page.getByRole('button', { name: 'Add category' }).click();
await page.getByRole('textbox', { name: 'e.g., Health & Wellness' }).fill(categoryName);
await page.getByRole('textbox', { name: 'Brief description of this' }).fill('Testing Category');
await page.getByRole('button', { name: 'Create Category' }).click();

// Handle validation or success messages
if (await page.locator('#root').isVisible()) {
  await page.waitForTimeout(1000); // Wait for any messages to appear
  const rootText = await page.locator('#root').innerText();

  if (rootText.includes('Category with this name already exists')) {
    await page.getByRole('button', { name: 'Cancel' }).click();
  } 
    // Select the existing category from the dropdown
    const selectCategoryButton = page.locator('button._trigger_1a49j_1._selectTrigger_1ft42_17');
    // Click the "Select category" button
    await selectCategoryButton.click();
    await page.getByRole('option', { name: categoryName }).click();
  }
}

export async function moods(page: Page, moodName: string): Promise<void> {
 await page.getByRole('combobox').filter({ hasText: 'No mood' }).click();
  await page.getByRole('option', { name: 'Test' }).click();
}

export async function estimatedDuration(page: Page, duration: number): Promise<void> {
 await page.getByPlaceholder('10').click();
  await page.getByPlaceholder('10').fill('5');
}

export async function rewardType(page: Page, rewardTypeName: string): Promise<void> {
await page.getByRole('combobox').filter({ hasText: 'Points' }).click();
  await page.getByLabel('Points').getByText('Points').click();
}

export async function rewardPoints(page: Page, rewardPoints: number): Promise<void> {
await page.getByPlaceholder('50', { exact: true }).click();
  await page.getByPlaceholder('50', { exact: true }).fill('100');
}

export async function rewardResponse(page: Page, rewardResponse: number): Promise<void> {
await page.getByPlaceholder('50', { exact: true }).click();
  await page.getByPlaceholder('50', { exact: true }).fill('100');
}

export async function startDate(page: Page, startDate: string): Promise<void> {
await page.getByRole('button', { name: 'Select start date' }).click();
  await page.getByRole('button', { name: 'Today' }).click();
}

export async function endDate(page: Page, endDate: string): Promise<void> {
  await page.getByRole('button', { name: 'Select end date' }).click();
  await page.getByRole('button', { name: '20', exact: true }).click();
}

export async function bannerDescription(page: Page, endDate: string): Promise<void> {
 // Fill the banner description
  await page.getByRole('textbox', { name: 'Enter the banner description' }).click();
  await page.getByRole('textbox', { name: 'Enter the banner description' }).fill('Test Content');
}

export async function fillURL(page: Page, endDate: string): Promise<void> {
 await page.getByRole('textbox', { name: 'https://example.com' }).click();
  await page.getByRole('textbox', { name: 'https://example.com' }).fill('www.cricinfo.com');
}

/**
 * Navigates to the demographics section.
 */
export async function goToDemographics(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Next' }).click();
  //await page.getByRole('button', { name: 'Next' }).click();
}

/**
 * Creates a demographic set with the provided name and description.
 */
export async function createDemographicSet(
  page: Page,
  setName: string,
  description: string
): Promise<void> {
  await page.getByRole('button', { name: 'New Demographic Set' }).click();
  await page.getByRole('textbox', { name: 'Demographic set name' }).click();
  await page.getByRole('textbox', { name: 'Demographic set name' }).fill(setName);
  await page.getByRole('textbox', { name: 'Demographic set name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Description (optional)' }).fill(description);
  await page.getByRole('button', { name: 'Apply' }).click();

  // Gender
  await page.getByRole('button', { name: 'Gender ›' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();

  // Ethnicity
  await page.getByRole('button', { name: 'Ethnicity ›' }).click();
  await page.getByText('Asian').click();
  await page.getByRole('checkbox', { name: 'Black' }).check();
  await page.getByText('Hispanic').click();
  await page.getByText('Middle Eastern').click();
  await page.getByText('Other').click();
  await page.locator('label').filter({ hasText: 'White' }).click();
  await page.getByText('AsianBlackHispanicWhiteMiddle').click();
  await page.getByText('Native American').click();
  await page.getByText('Prefer not to say').click();
  await page.getByRole('button', { name: 'Apply' }).click();

  // Sex
  await page.getByRole('button', { name: 'Sex ›' }).click();
  await page.getByText('Male', { exact: true }).click();
  await page.getByText('Female').click();
  await page.getByRole('button', { name: 'Apply' }).click();

  // Age
  await page.getByRole('button', { name: 'Age Applied ›' }).click();
  await page.getByRole('button', { name: 'Age Applied ›' }).click();
  await page.getByPlaceholder('Min').click();
  await page.getByPlaceholder('Min').fill('12');
  await page.getByPlaceholder('Max').click();
  await page.getByPlaceholder('Max').fill('50');
  await page.getByRole('button', { name: 'Apply' }).click();

  // Gender Applied
  await page.getByRole('button', { name: 'Gender Applied ›' }).click();
  await page.getByText('Male', { exact: true }).click();
  await page.getByText('GenderMaleFemaleNon-').click();
  await page.getByText('Female', { exact: true }).click();
  await page.locator('label').filter({ hasText: 'Other' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();

  await page.getByRole('button', { name: 'Create Demographic Set' }).click();
}

/**
 * Finalizes the survey and proceeds to payment.
 */
export async function finalizeAndPay(page: Page): Promise<void> {
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').nth(2).click();
  await page.getByText('$', { exact: true }).click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('button', { name: 'Save and Pay' }).click();
}