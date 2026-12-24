import fs from 'fs';
import path from 'path';

/**
 * Loads key-value pairs from a local `.env` file into `process.env`
 * without overriding variables already provided by the shell or CI.
 */
function loadLocalEnv(): void {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    return;
  }

  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) {
      continue;
    }
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadLocalEnv();

export const ENV = {
  baseURL: process.env.BASE_URL || 'https://staging.clearinsightsgroup.com',
  credentials: {
    email: process.env.TEST_USER_EMAIL || '',
    password: process.env.TEST_USER_PASSWORD || '',
  },
  headless: process.env.HEADLESS === 'true',
  slowMo: Number(process.env.SLOW_MO || '0'),
  authFile: path.resolve(process.cwd(), 'playwright/.auth/user.json'),
} as const;

export function requireCredentials(): { email: string; password: string } {
  if (!ENV.credentials.email || !ENV.credentials.password) {
    throw new Error(
      'Missing TEST_USER_EMAIL or TEST_USER_PASSWORD. Set them in .env locally or in CI secrets.'
    );
  }
  return ENV.credentials;
}
