import { Locator, Page, test } from '@playwright/test';
import {
  clickStep,
  expectAttachedStep,
  expectEnabledStep,
  expectUrlStep,
  expectVisibleStep,
  reportStep,
} from '../utils/reportSteps';

/**
 * Page Object for the "Upload Questionnaire" page (/surveys/ai-generate/new).
 */
export class UploadQuestionnairePage {
  readonly heading: Locator;
  readonly promptText: Locator;
  readonly dropzoneText: Locator;
  readonly supportedFormatsText: Locator;
  readonly fileInput: Locator;
  readonly cancelButton: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Upload Questionnaire' });
    this.promptText = page.getByText('Provide a document to generate questions from.');
    this.dropzoneText = page.getByText('Drop your document here, or click to browse');
    this.supportedFormatsText = page.getByText('PDF, DOCX, JPG, PNG · up to 10 MB');
    this.fileInput = page.locator(
      'input[type="file"][accept*="application/pdf"]'
    );
    this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Verify Upload Questionnaire page is loaded', async () => {
      await expectUrlStep(
        this.page,
        /\/surveys\/ai-generate\/new/,
        'Expected Upload Questionnaire URL is active'
      );
      await expectVisibleStep(this.heading, 'Upload Questionnaire heading');
      await expectVisibleStep(this.promptText, 'document prompt instructions');
      await expectVisibleStep(this.dropzoneText, 'file upload dropzone');
      await expectVisibleStep(this.supportedFormatsText, 'PDF, DOCX, JPG, PNG · up to 10 MB note');
      await expectAttachedStep(this.fileInput, 'questionnaire file input');
      await expectVisibleStep(this.cancelButton, 'Cancel button');
      await expectVisibleStep(this.continueButton, 'Continue button');
    });
  }

  async uploadFile(filePath: string): Promise<void> {
    await test.step('Upload questionnaire file', async () => {
      await reportStep('Attach questionnaire file to upload input', async () => {
        await this.fileInput.setInputFiles(filePath);
      });
      await expectEnabledStep(this.continueButton, 'Continue button');
    });
  }

  async continue(): Promise<void> {
    await clickStep(this.continueButton, 'Continue button on Upload Questionnaire page', {
      checkEnabled: true,
    });
  }

  async cancel(): Promise<void> {
    await clickStep(this.cancelButton, 'Cancel button on Upload Questionnaire page', {
      checkEnabled: true,
    });
  }
}
