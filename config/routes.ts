export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  surveys: {
    basic: '/surveys/basic-survey',
    newsletter: '/surveys/newsletter-survey',
    engage: '/surveys/engage-survey',
    checkin: '/surveys/checkin-survey',
    profile: '/surveys/profile-survey',
    newUserJourney: '/surveys/new-user-journey',
  },
} as const;

export const SURVEY_MODEL_ROUTES = {
  'Basic Survey': ROUTES.surveys.basic,
  'Newsletter Survey': ROUTES.surveys.newsletter,
  'Engage Survey': ROUTES.surveys.engage,
  'Checkin Survey': ROUTES.surveys.checkin,
  'Profile Survey': ROUTES.surveys.profile,
  'New User Journey': ROUTES.surveys.newUserJourney,
} as const;

export type SurveyModelName = keyof typeof SURVEY_MODEL_ROUTES;

export function getSurveyModelRoute(modelName: string): string {
  if (!modelName) {
    return ROUTES.dashboard;
  }
  const route = SURVEY_MODEL_ROUTES[modelName as SurveyModelName];
  if (!route) {
    throw new Error(`Unknown survey model: "${modelName}"`);
  }
  return route;
}
