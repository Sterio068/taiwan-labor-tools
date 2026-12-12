import { LABOR_CONSTANTS } from "@/data/constants";
import { findLaborInsuranceBracket } from "./bracket-lookup";

export interface LaborInsuranceResult {
  bracket: number;
  total: number;
  workerShare: number;
  employerShare: number;
  govShare: number;
}

export interface LaborInsuranceOptions {
  /**
   * 是否加保就業保險（預設 true）。
   * 未與國人結婚、也非永居外國專業人才的外籍勞工不參加就保，只繳普通事故保險費（12.5% − 1%）。
   */
  includeEmploymentInsurance?: boolean;
}

/**
 * 勞保保費計算
 * 公式：投保薪資 × 費率 × 負擔比例
 */
export function calculateLaborInsurance(
  monthlySalary: number,
  options: LaborInsuranceOptions = {},
): LaborInsuranceResult {
  const bracket = findLaborInsuranceBracket(monthlySalary);
  const rate =
    options.includeEmploymentInsurance === false
      ? // 以千分比相減，避免 0.125 − 0.01 的浮點誤差影響四捨五入
        (LABOR_CONSTANTS.laborInsuranceRate * 1000 - LABOR_CONSTANTS.employmentInsuranceRate * 1000) / 1000
      : LABOR_CONSTANTS.laborInsuranceRate;
  const total = Math.round(bracket * rate);
  const workerShare = Math.round(total * LABOR_CONSTANTS.laborInsuranceWorkerShare);
  const employerShare = Math.round(total * LABOR_CONSTANTS.laborInsuranceEmployerShare);
  const govShare = total - workerShare - employerShare;

  return { bracket, total, workerShare, employerShare, govShare };
}
