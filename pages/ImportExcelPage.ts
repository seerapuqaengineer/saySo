import { expect, FileChooser, Locator, Page, test } from '@playwright/test';
import { expectAttachedStep, reportStep } from '../utils/reportSteps';

/**
 * Page Object / helper for the "Import from Excel" file upload flow.
 * Selecting "Import from Excel" and clicking Continue triggers an .xlsx file chooser.
 */
export class ImportExcelPage {
  readonly excelFileInput: Locator;

  constructor(private readonly page: Page) {
    this.excelFileInput = page.locator('input[type="file"][accept*=".xlsx"]');
  }

  async expectFileInputAttached(): Promise<void> {
    await expectAttachedStep(this.excelFileInput, 'Excel (.xlsx) file input');
    await reportStep('Expected Excel (.xlsx) accept attribute is configured', async () => {
      const accept = await this.excelFileInput.getAttribute('accept');
      expect(accept).toContain('.xlsx');
    });
  }

  async waitForExcelFileChooser(triggerAction: () => Promise<void>): Promise<FileChooser> {
    return test.step('Verify Excel (.xlsx) file chooser opens', async () => {
      await this.expectFileInputAttached();
      return reportStep('Trigger and capture Excel file chooser', async () => {
        const [fileChooser] = await Promise.all([
          this.page.waitForEvent('filechooser'),
          triggerAction(),
        ]);
        const accept = await fileChooser.element().getAttribute('accept');
        expect(accept).toContain('.xlsx');
        return fileChooser;
      });
    });
  }

  async importExcelFile(filePath: string, triggerAction: () => Promise<void>): Promise<void> {
    await test.step('Import survey from Excel file', async () => {
      const fileChooser = await this.waitForExcelFileChooser(triggerAction);
      await reportStep('Attach Excel spreadsheet to file chooser', async () => {
        await fileChooser.setFiles(filePath);
      });
    });
  }
}
