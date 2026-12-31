/**
 * Public programme copy and registration settings. Adjust fields here without touching form UI code.
 */
export const siteConfig = {
  programme: {
    /** Display label for the upcoming cohort dates */
    cohortDatesLabel: "January to June 2027",
    weeks: 25,
    places: 15,
    /** Shown on Join / Home eligibility copy */
    eligibilityAgeText: "aged 18+",
  },
  /**
   * ISO date (YYYY-MM-DD) after which the interest form closes, or null to stay open.
   * Override with env INTEREST_REGISTRATION_CLOSING_DATE on the server when set.
   */
  interestRegistrationClosingDate: null as string | null,
  interestFormFields: [
    { name: "name", label: "Full name", type: "text", required: true },
    { name: "email", label: "Email address", type: "email", required: true },
    { name: "phone", label: "Phone number", type: "tel", required: true },
    { name: "postcode", label: "Postcode", type: "text", required: true },
    {
      name: "reason",
      label: "Why would you like to join the programme?",
      type: "textarea",
      required: true,
    },
  ] as const,
  alumni2026: {
    evaluationReportUrl:
      "https://www.saathihouse.org/women-leading-change",
  },
};

export type InterestFieldName = (typeof siteConfig.interestFormFields)[number]["name"];