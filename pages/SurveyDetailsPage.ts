import { Locator, Page, test } from '@playwright/test';
import { clickStep, fillStep, reportStep } from '../utils/reportSteps';

/**
 * Page Object for survey metadata & question-slot navigation inside the survey builder.
 */
export class SurveyDetailsPage {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly categoryDropdown: Locator;
  readonly addNewQuestionButton: Locator;
  readonly nextButton: Locator;

  constructor(private readonly page: Page) {
    this.titleInput = page.getByRole('textbox', { name: 'Enter survey title' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Enter survey description' });
    this.categoryDropdown = page.getByRole('combobox').first();
    this.addNewQuestionButton = page.getByRole('button', { name: 'Add New Question' }).nth(1);
    this.nextButton = page.getByRole('button', { name: 'Next' });
  }

  async fillDetails(
    surveyTitle: string,
    surveyDescription: string,
    surveyCategory: string
  ): Promise<void> {
    await test.step('Fill survey details', async () => {
      await fillStep(this.titleInput, surveyTitle, `survey title "${surveyTitle}"`, {
        clickFirst: true,
      });
      await fillStep(this.descriptionInput, surveyDescription, 'survey description', {
        clickFirst: true,
      });
      await this.selectCategory(surveyCategory);
    });
  }

  async selectCategory(surveyCategory: string): Promise<void> {
    await reportStep(`Select survey category "${surveyCategory}"`, async () => {
      await this.categoryDropdown.click();
      const categoryOption = this.page.getByRole('option', { name: surveyCategory });
      await categoryOption.click();
    });
  }

  async addNextQuestionSlot(slotNumber: number, delayMs = 1000): Promise<void> {
    await reportStep(`Add next question slot (#${slotNumber})`, async () => {
      await this.addNewQuestionButton.click();
      if (delayMs > 0) {
        await this.page.waitForTimeout(delayMs);
      }
    });
  }

  async goToDemographics(): Promise<void> {
    await clickStep(this.nextButton, 'Next button to go to Demographics');
  }
}
