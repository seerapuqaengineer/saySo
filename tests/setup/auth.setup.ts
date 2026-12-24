import fs from 'fs';
import path from 'path';
import { test as setup } from '../../fixtures/app.fixtures';
import { ENV, requireCredentials } from '../../config/env';

setup('authenticate and save storage state', async ({ page, loginPage }) => {
  const { email, password } = requireCredentials();
  const authDir = path.dirname(ENV.authFile);
  fs.mkdirSync(authDir, { recursive: true });

  await loginPage.goto();
  await loginPage.login(email, password);
  await loginPage.expectLoggedIn();

  await page.context().storageState({ path: ENV.authFile });
});
