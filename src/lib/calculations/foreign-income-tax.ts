import {
  NON_RESIDENT_WITHHOLDING,
  RESIDENT_TAX_2026,
  minimumMonthlyWageForYear,
  nonResidentReducedRateThreshold,
} from "@/data/foreign-workers";

export type TaxResidency = "resident" | "non-resident";

/** Progressive tax on net taxable income using the tax-year-2026 brackets. */
export function progressiveTax(netTaxableIncome: number): number {
  let remaining = Math.max(0, netTaxableIncome);
  let lowerBound = 0;
  let tax = 0;
  for (const bracket of RESIDENT_TAX_2026.brackets) {
    const width = bracket.upTo - lowerBound;
    const taxable = Math.min(remaining, width);
    tax += taxable * bracket.rate;
    remaining -= taxable;
    lowerBound = bracket.upTo;
    if (remaining <= 0) break;
  }
  return Math.round(tax);
}

export interface ResidentTaxInput {
  annualSalary: number;
  /** Voluntary labor-pension contributions are excluded from taxable salary. */
  annualVoluntaryPension?: number;
  /** Other taxable income such as interest, rent or freelance fees (already net of their own costs). */
  otherIncome?: number;
  /** Number of people on the return: taxpayer plus spouse and dependents. */
  people?: number;
  married?: boolean;
}

export interface ResidentTaxResult {
  grossIncome: number;
  exemptions: number;
  standardDeduction: number;
  salaryDeduction: number;
  netTaxableIncome: number;
  tax: number;
  effectiveRate: number;
  marginalRate: number;
}

/**
 * Simplified resident estimate: standard deduction, salary special deduction and personal exemptions.
 * It leaves out itemised deductions, the basic-living-expense difference, other special deductions
 * and credits for tax already withheld.
 */
export function estimateResidentTax({
  annualSalary,
  annualVoluntaryPension = 0,
  otherIncome = 0,
  people = 1,
  married = false,
}: ResidentTaxInput): ResidentTaxResult {
  const taxableSalary = Math.max(0, annualSalary - annualVoluntaryPension);
  // The salary special deduction is per salary earner; this estimate models one salary.
  const salaryDeduction = Math.min(taxableSalary, RESIDENT_TAX_2026.salarySpecialDeduction);
  const exemptions = RESIDENT_TAX_2026.personalExemption * Math.max(1, people);
  const standardDeduction = married
    ? RESIDENT_TAX_2026.standardDeductionMarried
    : RESIDENT_TAX_2026.standardDeductionSingle;
  const grossIncome = taxableSalary + Math.max(0, otherIncome);
  const netTaxableIncome = Math.max(0, grossIncome - salaryDeduction - exemptions - standardDeduction);
  const tax = progressiveTax(netTaxableIncome);

  let marginalRate: number = RESIDENT_TAX_2026.brackets[0].rate;
  let lower = 0;
  for (const bracket of RESIDENT_TAX_2026.brackets) {
    if (netTaxableIncome > lower) marginalRate = bracket.rate;
    lower = bracket.upTo;
  }

  return {
    grossIncome,
    exemptions,
    standardDeduction,
    salaryDeduction,
    netTaxableIncome,
    tax,
    effectiveRate: grossIncome > 0 ? tax / grossIncome : 0,
    marginalRate: netTaxableIncome > 0 ? marginalRate : 0,
  };
}

/** Withholding rate a non-resident employee's monthly salary is taxed at. */
export function nonResidentWithholdingRate(
  monthlySalary: number,
  minimumMonthlyWage?: number,
): number {
  return monthlySalary <= nonResidentReducedRateThreshold(minimumMonthlyWage)
    ? NON_RESIDENT_WITHHOLDING.reducedRate
    : NON_RESIDENT_WITHHOLDING.standardRate;
}

export function nonResidentMonthlyTax(monthlySalary: number, minimumMonthlyWage?: number): number {
  return Math.round(Math.max(0, monthlySalary) * nonResidentWithholdingRate(monthlySalary, minimumMonthlyWage));
}

export interface NonResidentAnnualEstimate {
  monthlySalary: number;
  rate: number;
  /** Monthly salary at or below which 6% applies in that tax year. */
  threshold: number;
  tax: number;
}

/**
 * Non-resident salary withholding for a whole tax year, assuming the same salary every month.
 * The 6%/18% line follows the minimum wage of that tax year.
 */
export function estimateNonResidentAnnualWithholding(
  annualSalary: number,
  taxYear: number = RESIDENT_TAX_2026.taxYear,
): NonResidentAnnualEstimate {
  const annual = Math.max(0, annualSalary);
  const monthlySalary = annual / 12;
  const minimumWage = minimumMonthlyWageForYear(taxYear);
  const rate = nonResidentWithholdingRate(monthlySalary, minimumWage);
  return {
    monthlySalary,
    rate,
    threshold: nonResidentReducedRateThreshold(minimumWage),
    tax: Math.round(annual * rate),
  };
}
