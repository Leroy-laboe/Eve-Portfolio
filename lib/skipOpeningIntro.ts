/** sessionStorage : retour portfolio → ne pas rejouer OpeningAnimation sur la home. */
export const SKIP_OPENING_INTRO_FROM_PROJECT_KEY = "eve_portfolio_skip_opening_from_project";

export function setSkipOpeningIntroFromProject() {
  try {
    sessionStorage.setItem(SKIP_OPENING_INTRO_FROM_PROJECT_KEY, "1");
  } catch {
    /* private mode / désactivé */
  }
}
