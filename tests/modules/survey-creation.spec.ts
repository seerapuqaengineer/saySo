import { test } from '../../fixtures/app.fixtures';
import { getSurveyModelRoute } from '../../config/routes';
import { createSurvey, SurveyCreationInput } from '../../flows/surveyCreation.flow';
import { NewStudyOption } from '../../pages/NewStudyModal';
import { SurveyBuildType } from '../../pages/SurveyTypeModal';
import { ALL_QUESTION_TYPES } from '../../test-data/surveyQuestions';

const VALID_FLOWS: NewStudyOption[] = ['scratch', 'duplicate', 'upload', 'excel'];
const VALID_BUILD_TYPES: SurveyBuildType[] = ['classic', 'ai', 'targeted'];

function resolveCliFlow(): NewStudyOption {
  const raw = (process.env.SURVEY_FLOW || 'scratch').trim().toLowerCase() as NewStudyOption;
  if (!VALID_FLOWS.includes(raw)) {
    throw new Error(
      `Invalid SURVEY_FLOW="${raw}". Expected one of: ${VALID_FLOWS.join(', ')}.`
    );
  }
  return raw;
}

function resolveCliBuildType(): SurveyBuildType {
  const raw = (process.env.SURVEY_TYPE || 'classic').trim().toLowerCase() as SurveyBuildType;
  if (!VALID_BUILD_TYPES.includes(raw)) {
    throw new Error(
      `Invalid SURVEY_TYPE="${raw}". Expected one of: ${VALID_BUILD_TYPES.join(', ')}.`
    );
  }
  return raw;
}

function buildSurveyInputFromCli(): SurveyCreationInput {
  const option = resolveCliFlow();
  const surveyBuildType = resolveCliBuildType();
  const startPath = process.env.SURVEY_MODEL
    ? getSurveyModelRoute(process.env.SURVEY_MODEL.trim())
    : '/';

  const questions =
    process.env.QUESTIONS?.trim().toLowerCase() === 'quick'
      ? [ALL_QUESTION_TYPES[0]]
      : ALL_QUESTION_TYPES;

  const filePath = process.env.SURVEY_FILE?.trim();

  return {
    option,
    surveyBuildType,
    startPath,
    ...(option === 'duplicate'
      ? {
          duplicateOptions: {
            projectTitle: process.env.DUPLICATE_PROJECT
              ? new RegExp(process.env.DUPLICATE_PROJECT.trim(), 'i')
              : undefined,
            fallbackToFirst: true,
          },
        }
      : {}),
    ...(option === 'upload' ? { uploadFilePath: filePath } : {}),
    ...(option === 'excel' ? { excelFilePath: filePath } : {}),
    surveyDetails: {
      surveyTitle: process.env.SURVEY_TITLE?.trim() || `Automated ${option} survey`,
      surveyDescription:
        process.env.SURVEY_DESCRIPTION?.trim() ||
        'End-to-end survey creation validation run',
      surveyType: process.env.SURVEY_CATEGORY?.trim() || 'Customer Feedback',
    },
    questions,
    demographicSet: {
      name: process.env.DEMOGRAPHIC_SET_NAME?.trim() || 'Default Demographics Set',
      description:
        process.env.DEMOGRAPHIC_SET_DESC?.trim() ||
        'Automated demographic profiling set',
    },
    finalize: process.env.SKIP_PAYMENT?.trim().toLowerCase() !== 'true',
  };
}

test.describe('Module: Survey Creation @surveys', () => {
  test('creates a survey end-to-end via the CLI-selected flow @e2e', async ({ page }) => {
    test.setTimeout(500_000);
    const input = buildSurveyInputFromCli();
    await createSurvey(page, input);
  });
});
