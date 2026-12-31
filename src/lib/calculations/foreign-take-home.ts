import { LABOR_CONSTANTS } from "@/data/constants";
import { calculateLaborInsurance } from "./labor-insurance";
import { calculateNhi } from "./nhi";
import { calculatePension } from "./pension";
import {
  estimateResidentTax,
  nonResidentMonthlyTax,
  nonResidentWithholdingRate,
  type TaxResidency,
} from "./foreign-income-tax";

export interface ForeignTakeHomeInput {
  monthlySalary: number;
  residency: TaxResidency;
  /** Employment insurance applies to foreign spouses of Taiwanese nationals and, from 2026, permanent-resident foreign professionals. */
  employmentInsurance: boolean;
  /** Covered by the Labor Pension Act's individual-account scheme. */
  pensionCovered: boolean;
  /** 0 to 0.06, only used when pensionCovered is true. */
  voluntaryPensionRate?: number;
  /** NHI dependents enrolled under the employee, 0 to 3. */
  nhiDependents?: number;
}

export interface ForeignTakeHomeResult {
  grossSalary: number;
  laborInsurance: number;
  laborInsuranceBracket: number;
  laborInsuranceOrdinary: number;
  employmentInsurance: number;
  employmentInsuranceBracket: number | null;
  laborInsuranceRate: number;
  nhi: number;
  nhiBracket: number;
  pensionVoluntary: number;
  pensionEmployer: number;
  incomeTax: number;
  incomeTaxMethod: "non-resident-6" | "non-resident-18" | "resident-estimate";
  totalDeductions: number;
  netSalary: number;
  employerCost: number;
}

export function calculateForeignTakeHome({
  monthlySalary,
  residency,
  employmentInsurance,
  pensionCovered,
  voluntaryPensionRate = 0,
  nhiDependents = 0,
}: ForeignTakeHomeInput): ForeignTakeHomeResult {
  const salary = Math.max(0, monthlySalary);
  const li = calculateLaborInsurance(salary, { includeEmploymentInsurance: employmentInsurance });
  const nhi = calculateNhi(salary, nhiDependents);
  const pension = calculatePension(salary, pensionCovered ? voluntaryPensionRate : 0);
  const pensionVoluntary = pensionCovered ? pension.workerVoluntary : 0;
  const pensionEmployer = pensionCovered ? pension.employerContribution : 0;

  let incomeTax: number;
  let incomeTaxMethod: ForeignTakeHomeResult["incomeTaxMethod"];
  if (residency === "non-resident") {
    incomeTax = nonResidentMonthlyTax(salary);
    incomeTaxMethod =
      nonResidentWithholdingRate(salary) === 0.06 ? "non-resident-6" : "non-resident-18";
  } else {
    const annual = estimateResidentTax({
      annualSalary: salary * 12,
      annualVoluntaryPension: pensionVoluntary * 12,
    });
    incomeTax = Math.round(annual.tax / 12);
    incomeTaxMethod = "resident-estimate";
  }

  const totalDeductions = li.workerShare + nhi.workerShareWithDependents + pensionVoluntary + incomeTax;

  return {
    grossSalary: salary,
    laborInsurance: li.workerShare,
    laborInsuranceBracket: li.bracket,
    laborInsuranceOrdinary: li.labor.workerShare,
    employmentInsurance: li.employment?.workerShare ?? 0,
    employmentInsuranceBracket: li.employment?.bracket ?? null,
    laborInsuranceRate: employmentInsurance
      ? LABOR_CONSTANTS.laborInsuranceRate
      : LABOR_CONSTANTS.laborInsuranceOrdinaryRate,
    nhi: nhi.workerShareWithDependents,
    nhiBracket: nhi.bracket,
    pensionVoluntary,
    pensionEmployer,
    incomeTax,
    incomeTaxMethod,
    totalDeductions,
    netSalary: salary - totalDeductions,
    employerCost: salary + li.employerShare + nhi.employerShare + pensionEmployer,
  };
}
