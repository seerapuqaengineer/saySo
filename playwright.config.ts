import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { defineConfig } from '@playwright/test';
import type { MonocartReporterOptions } from 'monocart-reporter';
import type { OrtoniReportConfig } from 'ortoni-report';
import { ENV } from './config/env';

const sharedBrowserUse = {
  browserName: 'chromium' as const,
  ...(process.env.CI ? {} : { channel: 'chrome' as const }),
  viewport: process.env.CI ? { width: 1280, height: 720 } : null,
};

const monocartTrendFile = path.resolve(process.cwd(), 'monocart-report/index.json');

const monocartOptions: MonocartReporterOptions = {
  name: 'SaySo Test Automation Report',
  outputFile: './monocart-report/index.html',
  json: true,
  ...(fs.existsSync(monocartTrendFile) ? { trend: './monocart-report/index.json' } : {}),
  tags: {
    smoke: { background: '#16a34a', color: '#ffffff' },
    auth: { background: '#2563eb', color: '#ffffff' },
    dashboard: { background: '#7c3aed', color: '#ffffff' },
    surveys: { background: '#0891b2', color: '#ffffff' },
    'question-builder': { background: '#d97706', color: '#ffffff' },
    demographics: { background: '#db2777', color: '#ffffff' },
  },
  onExit: async () => {
    // Build self-contained static Pulse HTML report after all reporters finish writing.
    try {
      const pulseBin = path.resolve(
        process.cwd(),
        'node_modules/@arghajit/playwright-pulse-report/scripts/generate-static-report.mjs'
      );
      execFileSync(process.execPath, [pulseBin, '--outputDir', 'pulse-report'], {
        stdio: 'ignore',
      });
    } catch {
      // Keep test exit status unaffected if static post-generation fails.
    }

    // Build Allure HTML report locally when Allure CLI is available.
    if (!process.env.CI) {
      try {
        execFileSync('allure', ['generate', 'allure-results', '--clean', '-o', 'allure-report'], {
          stdio: 'ignore',
        });
      } catch {
        // Allure CLI not installed or no results to generate.
      }
    }
  },
};

const ortoniConfig: OrtoniReportConfig = {
  open: 'never',
  folderPath: 'ortoni-report',
  filename: 'index.html',
  title: 'SaySo Test Automation Report',
  projectName: 'SaySo',
  testType: 'E2E & Regression',
  authorName: os.userInfo().username,
  base64Image: false,
  stdIO: false,
  saveHistory: true,
  meta: {
    BaseURL: ENV.baseURL,
    NodeVersion: process.version,
    Platform: process.platform,
  },
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          BaseURL: ENV.baseURL,
          NodeVersion: process.version,
          Platform: process.platform,
        },
      },
    ],
    ['monocart-reporter', monocartOptions],
    ['ortoni-report', ortoniConfig],
    [
      '@arghajit/playwright-pulse-report',
      {
        outputDir: 'pulse-report',
        outputFile: 'playwright-pulse-report.json',
        resetOnEachRun: true,
        reportDescription: 'SaySo survey creation and system validation suite',
      },
    ],
  ],
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: ENV.baseURL,
    headless: process.env.CI ? true : false,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
      slowMo: ENV.slowMo,
      args: process.env.CI ? [] : ['--start-maximized'],
    },
  },
  projects: [
    {
      name: 'setup',
      testMatch: /tests[/\\]setup[/\\].*\.setup\.ts/,
      use: {
        ...sharedBrowserUse,
      },
    },
    {
      name: 'auth',
      testMatch: /tests[/\\]modules[/\\]auth\.spec\.ts/,
      use: {
        ...sharedBrowserUse,
      },
    },
    {
      name: 'modules',
      testMatch: /tests[/\\]modules[/\\](?!auth\.spec\.ts).*\.spec\.ts/,
      dependencies: ['setup'],
      use: {
        ...sharedBrowserUse,
        storageState: ENV.authFile,
      },
    },
  ],
});
