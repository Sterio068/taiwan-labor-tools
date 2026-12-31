/**
 * Rules and figures used by the English section (/en) for foreign employees in Taiwan.
 * Every figure below is tied to an official source in FOREIGN_WORKER_SOURCES.
 * Labour-insurance, NHI, pension and minimum-wage figures come from LABOR_CONSTANTS.
 */
import { LABOR_CONSTANTS } from "@/data/constants";

/** Individual income tax — figures announced by the Ministry of Finance on 2025-11-27
 *  for tax year 2026 (returns filed in May 2027). */
export const RESIDENT_TAX_2026 = {
  taxYear: 2026,
  filingMonth: "May 2027",
  personalExemption: 101_000,
  personalExemptionAge70: 151_500,
  standardDeductionSingle: 136_000,
  standardDeductionMarried: 272_000,
  salarySpecialDeduction: 227_000,
  brackets: [
    { upTo: 610_000, rate: 0.05 },
    { upTo: 1_380_000, rate: 0.12 },
    { upTo: 2_770_000, rate: 0.2 },
    { upTo: 5_190_000, rate: 0.3 },
    { upTo: Infinity, rate: 0.4 },
  ],
} as const;

/** Previous year (tax year 2025, filed May 2026), as printed on the National Taxation Bureau's English page. */
export const RESIDENT_TAX_2025 = {
  taxYear: 2025,
  personalExemption: 97_000,
  standardDeductionSingle: 131_000,
  salarySpecialDeduction: 218_000,
  bracketTops: [590_000, 1_330_000, 2_660_000, 4_980_000],
} as const;

/** Non-resident salary withholding (Income Tax Act withholding rules for non-residents). */
export const NON_RESIDENT_WITHHOLDING = {
  standardRate: 0.18,
  reducedRate: 0.06,
  /** The reduced 6% rate applies when the full monthly salary is at or below 1.5 × the monthly minimum wage. */
  reducedRateMultiple: 1.5,
} as const;

export const RESIDENCY_DAYS = 183;

/**
 * Monthly minimum wage in force during each tax year the English calculators cover.
 * Non-resident withholding (6% vs 18%) depends on the minimum wage of the year the salary is paid,
 * so a tax-year-2026 estimate must use 2026's NT$29,500 (threshold NT$44,250), not 2027's NT$30,900.
 */
export const MINIMUM_MONTHLY_WAGE_BY_YEAR: Readonly<Record<number, number>> = {
  [LABOR_CONSTANTS.previousYear]: LABOR_CONSTANTS.previousMinimumMonthlyWage,
  [LABOR_CONSTANTS.year]: LABOR_CONSTANTS.minimumMonthlyWage,
};

export function minimumMonthlyWageForYear(year: number): number {
  const wage = MINIMUM_MONTHLY_WAGE_BY_YEAR[year];
  if (wage === undefined) {
    throw new Error(`No minimum monthly wage recorded for ${year}`);
  }
  return wage;
}

export function nonResidentReducedRateThreshold(
  minimumMonthlyWage: number = LABOR_CONSTANTS.minimumMonthlyWage,
): number {
  return minimumMonthlyWage * NON_RESIDENT_WITHHOLDING.reducedRateMultiple;
}

export interface OfficialSourceEn {
  label: string;
  publisher: string;
  url: string;
  checked: string;
}

export const FOREIGN_WORKER_SOURCES = {
  alienTax: {
    label: "Instructions for alien individual income tax (residency, withholding, deductions)",
    publisher: "National Taxation Bureau, Ministry of Finance",
    url: "https://www.etax.nat.gov.tw/etwmain/en/announcement/alien-individual-income-tax/instructions",
    checked: "2026-12-12",
  },
  taxYear2026: {
    label: "Announcement of 2026 exemption, deductions and tax brackets (Chinese)",
    publisher: "Taxation Administration, Ministry of Finance",
    url: "https://www.dot.gov.tw/multiplehtml/06afbfc0e60e4ccb88f3f7f956aaacc7",
    checked: "2026-12-12",
  },
  nonResidentThreshold2026: {
    label: "2026 non-resident salary withholding: 6% up to NT$44,250 a month (Chinese)",
    publisher: "Kaohsiung National Tax Administration, Ministry of Finance",
    url: "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=dd1c8e641b594e6da94a69d613e4947f",
    checked: "2026-12-13",
  },
  laborInsuranceRate2027: {
    label: "Labor insurance rate rises from 12.5% to 13% (12% after the 1% employment insurance share) from 1 January 2027 (Chinese)",
    publisher: "Bureau of Labor Insurance, Ministry of Labor",
    url: "https://www.bli.gov.tw/0110324.html",
    checked: "2026-12-13",
  },
  employmentInsuranceBrackets2027: {
    label: "Employment insurance salary brackets from 1 January 2027 (Chinese)",
    publisher: "Bureau of Labor Insurance, Ministry of Labor",
    url: "https://www.bli.gov.tw/Files/26857",
    checked: "2026-12-31",
  },
  employmentInsuranceRounding: {
    label: "Employment insurance premium calculation and separate rounding (Chinese)",
    publisher: "Bureau of Labor Insurance, Ministry of Labor",
    url: "https://www.bli.gov.tw/0006443.html",
    checked: "2026-12-31",
  },
  minimumWage2027: {
    label: "Minimum wage rises to NT$30,900 a month and NT$205 an hour from 1 January 2027 (Chinese)",
    publisher: "Ministry of Labor",
    url: "https://www.mol.gov.tw/1607/1632/1633/99195/",
    checked: "2026-12-12",
  },
  employmentInsuranceForeign: {
    label: "Who is covered by employment insurance",
    publisher: "Ministry of Labor",
    url: "https://english.mol.gov.tw/6386/6423/6426/6517/",
    checked: "2026-12-12",
  },
  employmentInsurancePr2026: {
    label: "Foreign professionals with permanent residency can join employment insurance from 2026 (Chinese)",
    publisher: "Ministry of Labor",
    url: "https://www.mol.gov.tw/1607/1632/1633/89938/",
    checked: "2026-12-12",
  },
  pensionForeignProfessionals: {
    label: "Labor pension for foreign professionals from 1 January 2026, Q&A (Chinese)",
    publisher: "Ministry of Labor",
    url: "https://www.mol.gov.tw/1607/28690/2282/2302/2316/86977/",
    checked: "2026-12-12",
  },
  nhiForeigners: {
    label: "NHI enrollment for foreign nationals with an ARC",
    publisher: "National Health Insurance Administration",
    url: "https://www.nhi.gov.tw/en/np-24-2.html",
    checked: "2026-12-12",
  },
  nhiEmployees: {
    label: "Employees enroll in NHI from the date of employment",
    publisher: "National Health Insurance Administration",
    url: "https://www.nhi.gov.tw/en/cp-1169-2d460-8-2.html",
    checked: "2026-12-12",
  },
  severanceSystems: {
    label: "How severance differs under the Labor Standards Act and the Labor Pension Act, Q&A (Chinese)",
    publisher: "Ministry of Labor",
    url: "https://www.mol.gov.tw/1607/28690/2282/2302/2310/86392/",
    checked: "2026-12-12",
  },
  minimumWageExclusions: {
    label: "Taiwan's 2027 minimum wage and the workers it leaves out",
    publisher: "Focus Taiwan (Central News Agency)",
    url: "https://focustaiwan.tw/society/202609240018",
    checked: "2026-12-12",
  },
  laborStandardsAct: {
    label: "Labor Standards Act, official text (Chinese)",
    publisher: "Ministry of Labor law database",
    url: "https://laws.mol.gov.tw/FLAW/FLAWDAT01.aspx?id=FL014930",
    checked: "2026-10-19",
  },
  laborStandardsActRules24_1: {
    label: "Enforcement Rules of the Labor Standards Act, Article 24-1: pay for unused annual leave (Chinese)",
    publisher: "Ministry of Justice law database",
    url: "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=N0030002&flno=24-1",
    checked: "2026-12-20",
  },
  laborPensionAct: {
    label: "Labor Pension Act, official text (Chinese)",
    publisher: "Ministry of Labor law database",
    url: "https://laws.mol.gov.tw/FLAW/FLAWDAT01.aspx?id=FL030634",
    checked: "2026-10-19",
  },
} satisfies Record<string, OfficialSourceEn>;

/** Date the English pages were last checked against the sources above. */
export const EN_LAST_CHECKED = "12 December 2026";
export const EN_LAST_CHECKED_ISO = "2026-12-12";
