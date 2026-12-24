import { test } from '../../fixtures/app.fixtures';
import { requireCredentials } from '../../config/env';
import { ROUTES } from '../../config/routes';
import { expectUrlStep, gotoStep } from '../../utils/reportSteps';

test.describe('Module: Authentication @auth', () => {
  test('renders login form on staging URL @smoke', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.expectLoaded();
  });

  test('redirects unauthenticated user from dashboard to login', async ({ page }) => {
    await gotoStep(page, ROUTES.dashboard, 'dashboard without session');
    await expectUrlStep(page, /\/login/, 'Expected unauthenticated user is redirected to login');
  });

  test('rejects invalid credentials and keeps user on login', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid.user@example.com', 'WrongPassword123!');
    await loginPage.expectLoginError();
  });

  test('logs in with valid credentials and leaves login page @smoke', async ({ loginPage }) => {
    const { email, password } = requireCredentials();
    await loginPage.goto();
    await loginPage.login(email, password);
    await loginPage.expectLoggedIn();
  });
});
