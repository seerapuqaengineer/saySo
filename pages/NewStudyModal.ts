import { Locator, Page, test } from '@playwright/test';
import { clickStep, expectHiddenStep, expectVisibleStep } from '../utils/reportSteps';

export type NewStudyOption = 'duplicate' | 'upload' | 'excel' | 'scratch';

const OPTION_LABELS: Record<NewStudyOption, string> = {
  duplicate: 'Duplicate from a recent project option',
  upload: 'Upload a questionnaire option',
  excel: 'Import from Excel option',
  scratch: 'Start from scratch option',
};

export class NewStudyModal {
  readonly heading: Locator;
  readonly closeButton: Locator;
  readonly cancelButton: Locator;
  readonly continueButton: Locator;

  readonly duplicateFromRecentOption: Locator;
  readonly uploadQuestionnaireOption: Locator;
  readonly importFromExcelOption: Locator;
  readonly startFromScratchOption: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'New Study' });
    this.closeButton = page.getByRole('button', { name: 'Close modal' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });

    this.duplicateFromRecentOption = page.getByRole('button', {
      name: /duplicate from a recent project/i,
    });
    this.uploadQuestionnaireOption = page.getByRole('button', {
      name: /upload a questionnaire/i,
    });
    this.importFromExcelOption = page.getByRole('button', {
      name: /import from excel/i,
    });
    this.startFromScratchOption = page.getByRole('button', {
      name: /start from scratch/i,
    });
  }

  async expectVisible(): Promise<void> {
    await test.step('Verify New Study modal and options are visible', async () => {
      await expectVisibleStep(this.heading, 'New Study heading');
      await expectVisibleStep(
        this.duplicateFromRecentOption,
        'Duplicate from a recent project option'
      );
      await expectVisibleStep(this.uploadQuestionnaireOption, 'Upload a questionnaire option');
      await expectVisibleStep(this.importFromExcelOption, 'Import from Excel option');
      await expectVisibleStep(this.startFromScratchOption, 'Start from scratch option', {
        scroll: true,
      });
      await expectVisibleStep(this.cancelButton, 'Cancel button');
      await expectVisibleStep(this.continueButton, 'Continue button');
    });
  }

  private getOptionLocator(option: NewStudyOption): Locator {
    switch (option) {
      case 'duplicate':
        return this.duplicateFromRecentOption;
      case 'upload':
        return this.uploadQuestionnaireOption;
      case 'excel':
        return this.importFromExcelOption;
      case 'scratch':
        return this.startFromScratchOption;
    }
  }

  async selectDuplicateFromRecent(): Promise<void> {
    await this.selectOption('duplicate');
  }

  async selectUploadQuestionnaire(): Promise<void> {
    await this.selectOption('upload');
  }

  async selectImportFromExcel(): Promise<void> {
    await this.selectOption('excel');
  }

  async selectStartFromScratch(): Promise<void> {
    await this.selectOption('scratch');
  }

  async selectOption(option: NewStudyOption): Promise<void> {
    await clickStep(this.getOptionLocator(option), OPTION_LABELS[option], { scroll: true });
  }

  async continue(): Promise<void> {
    await clickStep(this.continueButton, 'Continue button in New Study modal', {
      checkEnabled: true,
    });
  }

  async cancel(): Promise<void> {
    await test.step('Cancel New Study modal', async () => {
      await clickStep(this.cancelButton, 'Cancel button', { checkEnabled: true });
      await expectHiddenStep(this.heading, 'New Study modal');
    });
  }

  async close(): Promise<void> {
    await test.step('Close New Study modal', async () => {
      await clickStep(this.closeButton, 'Close modal button');
      await expectHiddenStep(this.heading, 'New Study modal');
    });
  }
}
