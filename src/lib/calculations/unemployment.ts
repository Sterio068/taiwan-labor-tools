import { LABOR_CONSTANTS } from "@/data/constants";

/**
 * 就業保險失業給付試算
 *
 * 就業保險法第 16 條：按退保當月起前 6 個月平均月投保薪資 60% 按月發給，最長 6 個月；
 * 退保時年滿 45 歲或領有身心障礙證明者，最長 9 個月。
 * 第 19 條之 1：每 1 名無工作收入之受扶養眷屬加給 10%，最多計至 20%。
 * 平均月投保薪資 = 最近 6 個月月投保薪資合計 ÷ 6（勞保局失業給付試算說明）。
 * 月投保薪資依就業保險投保薪資分級表申報（2027 年起最高 50,600 元）。實際平均保留各月原級距。
 */

export interface UnemploymentBenefitInput {
  averageInsuredSalary: number;
  ageAtSeparation: number;
  hasDisabilityCertificate?: boolean;
  dependents?: number;
}

export interface UnemploymentBenefitResult {
  averageInsuredSalary: number;
  /** 套用投保薪資上限後的平均月投保薪資 */
  cappedAverage: number;
  isCapped: boolean;
  baseMonthly: number;
  countedDependents: number;
  dependentAllowance: number;
  monthlyBenefit: number;
  /** 合計給付比例（60%、70% 或 80%） */
  ratePercent: number;
  maxMonths: number;
  isExtended: boolean;
  maxTotal: number;
}

/** 2027 年就業保險月投保薪資上限；並非每個離職者都適用此平均。 */
export const EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY =
  LABOR_CONSTANTS.employmentInsuranceBrackets[LABOR_CONSTANTS.employmentInsuranceBrackets.length - 1];

/** 6 個月月投保薪資合計 ÷ 6 */
export function averageInsuredSalary(monthlyInsuredSalaries: readonly number[]): number {
  if (monthlyInsuredSalaries.length === 0) return 0;
  const total = monthlyInsuredSalaries.reduce((sum, value) => sum + Math.max(0, value), 0);
  return total / monthlyInsuredSalaries.length;
}

export function calculateUnemploymentBenefit(
  input: UnemploymentBenefitInput,
): UnemploymentBenefitResult {
  const average = Math.max(0, input.averageInsuredSalary);
  const cappedAverage = Math.min(average, EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY);
  const countedDependents = Math.min(
    Math.max(0, Math.floor(input.dependents ?? 0)),
    LABOR_CONSTANTS.unemploymentDependentMaxCount,
  );

  const basePercent = Math.round(LABOR_CONSTANTS.unemploymentBenefitRate * 100);
  const dependentPercent = Math.round(LABOR_CONSTANTS.unemploymentDependentRate * 100);
  const ratePercent = basePercent + dependentPercent * countedDependents;

  const baseMonthly = Math.round((cappedAverage * basePercent) / 100);
  const monthlyBenefit = Math.round((cappedAverage * ratePercent) / 100);
  const dependentAllowance = monthlyBenefit - baseMonthly;

  const isExtended =
    input.ageAtSeparation >= LABOR_CONSTANTS.unemploymentBenefitExtendedAge ||
    Boolean(input.hasDisabilityCertificate);
  const maxMonths = isExtended
    ? LABOR_CONSTANTS.unemploymentBenefitExtendedMonths
    : LABOR_CONSTANTS.unemploymentBenefitMonths;

  return {
    averageInsuredSalary: average,
    cappedAverage,
    isCapped: average > cappedAverage,
    baseMonthly,
    countedDependents,
    dependentAllowance,
    monthlyBenefit,
    ratePercent,
    maxMonths,
    isExtended,
    maxTotal: monthlyBenefit * maxMonths,
  };
}
