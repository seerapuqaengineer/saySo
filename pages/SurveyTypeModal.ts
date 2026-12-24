import { Locator, Page, test } from '@playwright/test';
import {
  clickStep,
  expectEnabledStep,
  expectHiddenStep,
  expectVisibleStep,
} from '../utils/reportSteps';

export type SurveyBuildType = 'ai' | 'classic' | 'targeted';

/**
 * Page Object for the "Choose a survey type" modal opened after "Start from scratch".
 */
export class SurveyTypeModal {
  readonly modal: Locator;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly closeButton: Locator;
  readonly headerBackButton: Locator;
  readonly footerBackButton: Locator;
  readonly aiSurveyButton: Locator;
  readonly targetedSurveyButton: Locator;
  readonly classicSurveyButton: Locator;
  readonly createNewSurveyButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Choose a survey type' });
    this.modal = page.locator('[class*="_modal_"]').filter({ has: this.heading });
    this.subtitle = this.modal.getByText("Pick how you'd like to build the questionnaire.");
    this.closeButton = this.modal.getByRole('button', { name: 'Close modal' });
    this.headerBackButton = this.modal.locator('[class*="_header_"]').getByRole('button', {
      name: 'Back',
    });
    this.footerBackButton = this.modal.locator('[class*="_footer_"]').getByRole('button', {
      name: 'Back',
      exact: true,
    });
    this.aiSurveyButton = this.modal.getByRole('button', { name: 'AI Survey', exact: true });
    this.targetedSurveyButton = this.modal.getByRole('button', {
      name: 'Targeted Survey',
      exact: true,
    });
    this.classicSurveyButton = this.modal.getByRole('button', {
      name: 'Classic Survey',
      exact: true,
    });
    this.createNewSurveyButton = this.modal.getByRole('button', {
      name: 'Create new survey',
      exact: true,
    });
  }

  async expectVisible(): Promise<void> {
    await test.step('Verify "Choose a survey type" modal is visible', async () => {
      await expectVisibleStep(this.modal, 'Choose a survey type modal');
      await expectVisibleStep(this.heading, 'Choose a survey type heading');
      await expectVisibleStep(this.subtitle, 'survey type subtitle');
      await expectVisibleStep(this.aiSurveyButton, 'AI Survey option');
      await expectVisibleStep(this.classicSurveyButton, 'Classic Survey option');
      await expectVisibleStep(this.targetedSurveyButton, 'Targeted Survey option');
      await expectVisibleStep(this.createNewSurveyButton, 'Create new survey button');
    });
  }

  async selectType(type: SurveyBuildType): Promise<void> {
    const typeConfig: Record<SurveyBuildType, { label: string; button: Locator }> = {
      ai: { label: 'AI Survey option', button: this.aiSurveyButton },
      classic: { label: 'Classic Survey option', button: this.classicSurveyButton },
      targeted: { label: 'Targeted Survey option', button: this.targetedSurveyButton },
    };
    const { label, button } = typeConfig[type];
    await test.step(`Select ${label}`, async () => {
      await clickStep(button, label, { checkEnabled: true });
      await expectEnabledStep(this.createNewSurveyButton, 'Create new survey button');
    });
  }

  async createNewSurvey(): Promise<void> {
    await clickStep(this.createNewSurveyButton, 'Create new survey button', {
      checkEnabled: true,
    });
  }

  async chooseAndCreate(type: SurveyBuildType): Promise<void> {
    await this.expectVisible();
    await this.selectType(type);
    await this.createNewSurvey();
  }

  async back(source: 'header' | 'footer' = 'footer'): Promise<void> {
    await test.step(`Navigate back from Survey Type modal (${source})`, async () => {
      const backButton = source === 'header' ? this.headerBackButton : this.footerBackButton;
      await clickStep(backButton, `Back button (${source})`, { checkEnabled: true });
      await expectHiddenStep(this.heading, 'Choose a survey type modal');
    });
  }

  async close(): Promise<void> {
    await test.step('Close Survey Type modal', async () => {
      await clickStep(this.closeButton, 'Close modal button');
      await expectHiddenStep(this.heading, 'Choose a survey type modal');
    });
  }
}
