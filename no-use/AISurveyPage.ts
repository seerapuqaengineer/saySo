import { expect, Locator, Page } from '@playwright/test';

export class AISurveyPage {
  readonly enterTextPromptButton: Locator;
  readonly descriptionTextarea: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.enterTextPromptButton = page.getByRole('button', { name: /enter text prompt/i }).first();
    this.descriptionTextarea = page
      .locator('textarea[placeholder*="description"], textarea')
      .first();
    this.continueButton = page
      .getByRole('button', { name: /continue to configuration/i })
      .first();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.enterTextPromptButton).toBeVisible();
  }

  async chooseEnterTextPrompt(): Promise<void> {
    await expect(this.enterTextPromptButton).toBeVisible();
    await this.enterTextPromptButton.click();
  }

  async enterDescription(text: string): Promise<void> {
    await expect(this.descriptionTextarea).toBeVisible();
    await this.descriptionTextarea.fill(text);
  }

  async continueToConfiguration(): Promise<void> {
    await expect(this.continueButton).toBeEnabled();
    await this.continueButton.click();
  }
}
