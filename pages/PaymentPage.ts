import { Locator, Page } from '@playwright/test';
import { reportStep } from '../utils/reportSteps';

/**
 * Page Object for finalizing a survey and triggering payment.
 */
export class PaymentPage {
  readonly saveAndPayButton: Locator;
  readonly firstTextbox: Locator;
  readonly secondTextbox: Locator;
  readonly thirdTextbox: Locator;
  readonly dollarLabel: Locator;

  constructor(private readonly page: Page) {
    this.saveAndPayButton = page.getByRole('button', { name: 'Save and Pay' });
    this.firstTextbox = page.getByRole('textbox').first();
    this.secondTextbox = page.getByRole('textbox').nth(1);
    this.thirdTextbox = page.getByRole('textbox').nth(2);
    this.dollarLabel = page.getByText('$', { exact: true });
  }

  async finalizeAndPay(): Promise<void> {
    await reportStep('Finalize survey and click Save and Pay', async () => {
      await this.firstTextbox.click();
      await this.firstTextbox.click();
      await this.secondTextbox.click();
      await this.firstTextbox.click();
      await this.firstTextbox.click();
      await this.thirdTextbox.click();
      await this.dollarLabel.click();
      await this.firstTextbox.click();
      await this.saveAndPayButton.click();
    });
  }
}
