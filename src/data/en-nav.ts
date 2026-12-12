export interface EnNavItem {
  href: string;
  label: string;
  short: string;
  description: string;
}

/** Pages in the English section, in reading order. */
export const EN_PAGES: EnNavItem[] = [
  {
    href: "/en/take-home-pay",
    label: "Take-home pay calculator",
    short: "Pay",
    description:
      "Gross salary to net pay for foreign employees: labor insurance, NHI, pension and income tax withheld.",
  },
  {
    href: "/en/labor-insurance",
    label: "Labor insurance, NHI and pension",
    short: "Insurance",
    description:
      "Which schemes cover you as a foreigner, what each costs you a month, and the 2026 changes for professionals.",
  },
  {
    href: "/en/income-tax",
    label: "Income tax for foreigners",
    short: "Tax",
    description:
      "The 183-day rule, the 6% and 18% withholding rates, and a resident tax estimate with tax-year 2026 figures.",
  },
  {
    href: "/en/minimum-wage",
    label: "Minimum wage 2027",
    short: "Wage",
    description: "NT$30,900 a month and NT$205 an hour from 1 January 2027, who it covers and who it does not.",
  },
  {
    href: "/en/overtime",
    label: "Overtime pay calculator",
    short: "Overtime",
    description: "Weekday, rest-day and national-holiday overtime under Article 24 of the Labor Standards Act.",
  },
  {
    href: "/en/annual-leave",
    label: "Annual leave calculator",
    short: "Leave",
    description: "Paid annual leave days by length of service, from 3 days after six months to 30 days.",
  },
  {
    href: "/en/severance",
    label: "Severance pay calculator",
    short: "Severance",
    description: "Severance under the new pension system: half a month's average wage per year, up to six months.",
  },
];

/** English page → Chinese page covering the same topic, for hreflang. Pages not listed have no Chinese pair. */
export const EN_ZH_PAIRS: Record<string, string> = {
  "/en": "/",
  "/en/take-home-pay": "/tools/salary",
  "/en/labor-insurance": "/tools/insurance-premium",
  "/en/minimum-wage": "/minimum-wage",
  "/en/overtime": "/tools/overtime",
  "/en/annual-leave": "/tools/annual-leave",
  "/en/severance": "/tools/severance",
};

/** Every indexable English path, for the sitemap. */
export const EN_SITEMAP_PATHS = ["/en", ...EN_PAGES.map((p) => p.href), "/en/about"];
