import { Locator, Page, test } from '@playwright/test';
import {
  clickStep,
  expectUrlStep,
  expectVisibleStep,
  gotoStep,
} from '../utils/reportSteps';

export class DashboardPage {
  readonly newStudyButton: Locator;

  constructor(private readonly page: Page) {
    this.newStudyButton = page.getByRole('button', { name: /new study/i }).first();
  }

  async goto(path = '/'): Promise<void> {
    await test.step(`Open dashboard ("${path}")`, async () => {
      await gotoStep(this.page, path, 'dashboard');
      await this.expectLoaded();
    });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Verify dashboard is loaded', async () => {
      await expectUrlStep(this.page, /\/login/, 'Expected user is not redirected to login', true);
      await expectVisibleStep(this.newStudyButton, 'New Study button');
    });
  }

  async clickNewStudy(): Promise<void> {
    await clickStep(this.newStudyButton, '"+ New Study" button', { checkEnabled: true });
  }
}
