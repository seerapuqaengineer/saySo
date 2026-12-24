import { Locator, Page, test } from '@playwright/test';
import { ROUTES } from '../config/routes';
import {
  clickStep,
  expectUrlStep,
  expectVisibleStep,
  fillStep,
  gotoStep,
  reportStep,
} from '../utils/reportSteps';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.locator('input[type="email"], input[name="email"]').first();
    this.passwordInput = page.locator('input[type="password"], input[name="password"]').first();
    this.submitButton = page.locator('button[type="submit"]').first();
  }

  async goto(): Promise<void> {
    await test.step('Open login page', async () => {
      await gotoStep(this.page, ROUTES.login, 'login page');
      await this.expectLoaded();
    });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Verify login form is visible', async () => {
      await expectUrlStep(this.page, /\/login/, 'Expected login URL is active');
      await expectVisibleStep(this.emailInput, 'Email input field');
      await expectVisibleStep(this.passwordInput, 'Password input field');
      await expectVisibleStep(this.submitButton, 'Sign in button');
    });
  }

  async login(email: string, password: string): Promise<void> {
    await test.step('Submit login credentials', async () => {
      await fillStep(this.emailInput, email, 'email address');
      await fillStep(this.passwordInput, password, 'password');
      await clickStep(this.submitButton, 'Sign in button');
      await reportStep('Wait for login page to settle', async () => {
        await this.page.waitForLoadState('domcontentloaded');
      });
    });
  }

  async expectLoggedIn(): Promise<void> {
    await expectUrlStep(
      this.page,
      /\/login/,
      'Expected user navigated away from login page',
      true,
      { timeout: 15_000 }
    );
  }

  async expectLoginError(): Promise<void> {
    await test.step('Verify login error is displayed', async () => {
      await expectUrlStep(this.page, /\/login/, 'Expected user remains on login page');
      const errorBanner = this.page
        .locator('[role="alert"], .error, [data-sonner-toast], p, div')
        .filter({ hasText: /invalid|incorrect|failed|unauthorized|error|required/i })
        .first();
      await expectVisibleStep(errorBanner, 'login error message');
    });
  }
}
