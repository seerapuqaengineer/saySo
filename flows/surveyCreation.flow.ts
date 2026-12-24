import { Page, test } from '@playwright/test';
import { getSurveyModelRoute } from '../config/routes';
import { DashboardPage } from '../pages/DashboardPage';
import { DemographicsPage } from '../pages/DemographicsPage';
import { DuplicateProjectModal, ProjectStatus } from '../pages/DuplicateProjectModal';
import { ImportExcelPage } from '../pages/ImportExcelPage';
import { NewStudyModal, NewStudyOption } from '../pages/NewStudyModal';
import { PaymentPage } from '../pages/PaymentPage';
import { QuestionBuilderPage } from '../pages/QuestionBuilderPage';
import { SurveyDetailsPage } from '../pages/SurveyDetailsPage';
import { SurveyBuildType, SurveyTypeModal } from '../pages/SurveyTypeModal';
import { UploadQuestionnairePage } from '../pages/UploadQuestionnairePage';
import { expectUrlStep, gotoStep } from '../utils/reportSteps';

export type SurveyQuestion = Omit<
  Parameters<QuestionBuilderPage['fillQuestion']>[0],
  'index'
> & {
  emojis?: string[];
  statement?: string;
  scale?: string[];
};

export interface DuplicateProjectOptions {
  projectTitle?: string | RegExp;
  index?: number;
  status?: ProjectStatus;
  fallbackToFirst?: boolean;
}

export interface SurveyCreationInput {
  option?: NewStudyOption;
  surveyBuildType?: SurveyBuildType;
  startPath?: string;
  duplicateOptions?: DuplicateProjectOptions;
  uploadFilePath?: string;
  excelFilePath?: string;
  surveyDetails: {
    surveyTitle: string;
    surveyDescription: string;
    surveyType: string;
  };
  questions: SurveyQuestion[];
  demographicSet: {
    name: string;
    description: string;
  };
  finalize?: boolean;
}

export async function openDashboard(page: Page, path = '/'): Promise<DashboardPage> {
  const dashboard = new DashboardPage(page);
  await dashboard.goto(path);
  return dashboard;
}

export async function openSurveyModel(page: Page, modelName: string): Promise<void> {
  await test.step(`Open survey model "${modelName}"`, async () => {
    const route = getSurveyModelRoute(modelName);
    await gotoStep(page, route, `${modelName} page`);
    await expectUrlStep(page, /\/login/, 'Expected user is not redirected to login', true);
    const dashboard = new DashboardPage(page);
    await dashboard.expectLoaded();
  });
}

export async function openNewStudyModal(page: Page, startPath = '/'): Promise<NewStudyModal> {
  return test.step('Open New Study modal', async () => {
    const dashboard = await openDashboard(page, startPath);
    await dashboard.clickNewStudy();

    const modal = new NewStudyModal(page);
    await modal.expectVisible();
    return modal;
  });
}

export async function startNewStudy(
  page: Page,
  option: NewStudyOption,
  startPath = '/'
): Promise<void> {
  const modal = await openNewStudyModal(page, startPath);
  await test.step(`Choose "${option}" in New Study modal`, async () => {
    await modal.selectOption(option);
    await modal.continue();
  });
}

/**
 * Starts a new study via the given option and verifies it navigates to the expected screen/modal.
 */
export async function startNewStudyAndVerifyNavigation(
  page: Page,
  option: NewStudyOption,
  startPath = '/'
): Promise<void> {
  const modal = await openNewStudyModal(page, startPath);

  if (option === 'excel') {
    await test.step('Choose "excel" and verify Excel file chooser opens', async () => {
      await modal.selectOption(option);
      const excelPage = new ImportExcelPage(page);
      await excelPage.waitForExcelFileChooser(() => modal.continue());
    });
    return;
  }

  await test.step(`Choose "${option}" and continue`, async () => {
    await modal.selectOption(option);
    await modal.continue();
  });

  await test.step(`Verify "${option}" destination is displayed`, async () => {
    switch (option) {
      case 'duplicate': {
        const duplicateModal = new DuplicateProjectModal(page);
        await duplicateModal.expectVisible();
        await duplicateModal.expectProjectsLoaded();
        break;
      }
      case 'upload': {
        const uploadPage = new UploadQuestionnairePage(page);
        await uploadPage.expectLoaded();
        break;
      }
      case 'scratch': {
        const surveyTypeModal = new SurveyTypeModal(page);
        await surveyTypeModal.expectVisible();
        break;
      }
    }
  });
}

/**
 * Fills in the survey title, description, and category/type.
 */
export async function fillSurveyDetails(
  page: Page,
  surveyTitle: string,
  surveyDescription: string,
  surveyCategory: string
): Promise<void> {
  const surveyDetailsPage = new SurveyDetailsPage(page);
  await surveyDetailsPage.fillDetails(surveyTitle, surveyDescription, surveyCategory);
}

/**
 * Navigates to the demographics section.
 */
export async function goToDemographics(page: Page): Promise<void> {
  const surveyDetailsPage = new SurveyDetailsPage(page);
  await surveyDetailsPage.goToDemographics();
}

/**
 * Creates a demographic set with the provided name and description.
 */
export async function createDemographicSet(
  page: Page,
  setName: string,
  description: string
): Promise<void> {
  const demographicsPage = new DemographicsPage(page);
  await demographicsPage.createDemographicSet(setName, description);
}

/**
 * Finalizes the survey and proceeds to payment.
 */
export async function finalizeAndPay(page: Page): Promise<void> {
  const paymentPage = new PaymentPage(page);
  await paymentPage.finalizeAndPay();
}

/**
 * Adds and configures all questions in sequence using QuestionBuilderPage.
 */
export async function addSurveyQuestions(
  page: Page,
  questions: SurveyQuestion[],
  delayMs = 1000
): Promise<void> {
  await test.step(`Add ${questions.length} survey questions`, async () => {
    const questionBuilder = new QuestionBuilderPage(page);
    const surveyDetailsPage = new SurveyDetailsPage(page);

    for (let i = 0; i < questions.length; i++) {
      await questionBuilder.fillQuestion({ ...questions[i], index: i });
      if (i < questions.length - 1) {
        await surveyDetailsPage.addNextQuestionSlot(i + 2, delayMs);
      }
    }
  });
}

/**
 * Selects an existing recent project in DuplicateProjectModal and starts duplication.
 */
export async function duplicateRecentProject(
  page: Page,
  options?: DuplicateProjectOptions
): Promise<void> {
  await test.step('Select existing project to duplicate', async () => {
    const duplicateModal = new DuplicateProjectModal(page);
    await duplicateModal.expectVisible();
    await duplicateModal.expectProjectsLoaded();

    if (options?.projectTitle) {
      const matchingCard = duplicateModal.getProjectCard(options.projectTitle);
      if ((await matchingCard.count()) > 0 || !options.fallbackToFirst) {
        await duplicateModal.selectProject(options.projectTitle);
      } else {
        await duplicateModal.selectProjectByIndex(options.index ?? 0);
      }
    } else if (options?.status) {
      await duplicateModal.selectProjectByStatus(options.status, options.index ?? 0);
    } else {
      await duplicateModal.selectProjectByIndex(options?.index ?? 0);
    }

    await duplicateModal.duplicate();
  });
}

/**
 * Executes the shared end-to-end survey creation flow:
 * start study -> (optional duplicate selection) -> details -> questions -> demographics -> finalize & pay.
 */
export async function createSurvey(page: Page, input: SurveyCreationInput): Promise<void> {
  const option = input.option ?? 'scratch';
  const startPath = input.startPath ?? '/';

  switch (option) {
    case 'excel': {
      if (!input.excelFilePath) {
        throw new Error(
          'Missing Excel file path for "excel" survey creation flow. Pass SURVEY_FILE=<path-to.xlsx>.'
        );
      }
      const modal = await openNewStudyModal(page, startPath);
      await modal.selectImportFromExcel();
      const excelPage = new ImportExcelPage(page);
      await excelPage.importExcelFile(input.excelFilePath, () => modal.continue());
      break;
    }
    case 'upload': {
      if (!input.uploadFilePath) {
        throw new Error(
          'Missing questionnaire file path for "upload" survey creation flow. Pass SURVEY_FILE=<path-to-file>.'
        );
      }
      await startNewStudy(page, 'upload', startPath);
      const uploadPage = new UploadQuestionnairePage(page);
      await uploadPage.expectLoaded();
      await uploadPage.uploadFile(input.uploadFilePath);
      await uploadPage.continue();
      break;
    }
    case 'duplicate': {
      await startNewStudy(page, 'duplicate', startPath);
      await duplicateRecentProject(page, input.duplicateOptions);
      break;
    }
    case 'scratch': {
      await startNewStudy(page, 'scratch', startPath);
      const surveyTypeModal = new SurveyTypeModal(page);
      await surveyTypeModal.chooseAndCreate(input.surveyBuildType ?? 'classic');
      break;
    }
  }

  await fillSurveyDetails(
    page,
    input.surveyDetails.surveyTitle,
    input.surveyDetails.surveyDescription,
    input.surveyDetails.surveyType
  );

  if (input.questions.length > 0) {
    await addSurveyQuestions(page, input.questions);
  }

  await goToDemographics(page);
  await createDemographicSet(
    page,
    input.demographicSet.name,
    input.demographicSet.description
  );

  if (input.finalize !== false) {
    await finalizeAndPay(page);
  }
}
