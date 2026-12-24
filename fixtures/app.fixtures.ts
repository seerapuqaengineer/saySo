import { test as base, expect, BrowserContext, Page } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { DemographicsPage } from '../pages/DemographicsPage';
import { DuplicateProjectModal } from '../pages/DuplicateProjectModal';
import { ImportExcelPage } from '../pages/ImportExcelPage';
import { LoginPage } from '../pages/LoginPage';
import { NewStudyModal } from '../pages/NewStudyModal';
import { PaymentPage } from '../pages/PaymentPage';
import { QuestionBuilderPage } from '../pages/QuestionBuilderPage';
import { SurveyDetailsPage } from '../pages/SurveyDetailsPage';
import { SurveyTypeModal } from '../pages/SurveyTypeModal';
import { UploadQuestionnairePage } from '../pages/UploadQuestionnairePage';

export interface AppFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  newStudyModal: NewStudyModal;
  surveyTypeModal: SurveyTypeModal;
  duplicateProjectModal: DuplicateProjectModal;
  importExcelPage: ImportExcelPage;
  uploadQuestionnairePage: UploadQuestionnairePage;
  surveyDetailsPage: SurveyDetailsPage;
  questionBuilderPage: QuestionBuilderPage;
  demographicsPage: DemographicsPage;
  paymentPage: PaymentPage;
}

interface WorkerFixtures {
  sharedContext: BrowserContext;
  sharedPage: Page;
}

/**
 * Shared Playwright test fixtures providing pre-wired Page Objects to specs.
 * Reuses a single browser context and tab per worker so tests execute
 * sequentially without closing and reopening the browser between each test.
 */
export const test = base.extend<AppFixtures, WorkerFixtures>({
  sharedContext: [
    async ({ browser }, use, workerInfo) => {
      const { baseURL, viewport, storageState, actionTimeout, navigationTimeout } =
        workerInfo.project.use;

      const context = await browser.newContext({
        baseURL,
        viewport,
        storageState,
      });

      if (actionTimeout) {
        context.setDefaultTimeout(actionTimeout);
      }
      if (navigationTimeout) {
        context.setDefaultNavigationTimeout(navigationTimeout);
      }

      await use(context);
      await context.close();
    },
    { scope: 'worker' },
  ],
  sharedPage: [
    async ({ sharedContext }, use) => {
      const page = await sharedContext.newPage();
      await use(page);
    },
    { scope: 'worker' },
  ],
  context: async ({ sharedContext }, use) => {
    await use(sharedContext);
  },
  page: async ({ sharedContext, sharedPage }, use, testInfo) => {
    // Keep unauthenticated projects (e.g. setup, auth) clean between tests in the shared tab.
    if (!testInfo.project.use.storageState) {
      await sharedContext.clearCookies();
      await sharedPage
        .evaluate(() => {
          localStorage.clear();
          sessionStorage.clear();
        })
        .catch(() => {
          // Ignore when the tab is still on about:blank before first navigation.
        });
    }

    await use(sharedPage);

    if (testInfo.status !== testInfo.expectedStatus && !sharedPage.isClosed()) {
      const screenshot = await sharedPage.screenshot({ fullPage: true }).catch(() => null);
      if (screenshot) {
        await testInfo.attach('screenshot', {
          body: screenshot,
          contentType: 'image/png',
        });
      }
    }
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  newStudyModal: async ({ page }, use) => {
    await use(new NewStudyModal(page));
  },
  surveyTypeModal: async ({ page }, use) => {
    await use(new SurveyTypeModal(page));
  },
  duplicateProjectModal: async ({ page }, use) => {
    await use(new DuplicateProjectModal(page));
  },
  importExcelPage: async ({ page }, use) => {
    await use(new ImportExcelPage(page));
  },
  uploadQuestionnairePage: async ({ page }, use) => {
    await use(new UploadQuestionnairePage(page));
  },
  surveyDetailsPage: async ({ page }, use) => {
    await use(new SurveyDetailsPage(page));
  },
  questionBuilderPage: async ({ page }, use) => {
    await use(new QuestionBuilderPage(page));
  },
  demographicsPage: async ({ page }, use) => {
    await use(new DemographicsPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
});

export { expect };
