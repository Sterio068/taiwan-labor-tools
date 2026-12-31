import { LABOR_CONSTANTS } from "@/data/constants";
import { findEmploymentInsuranceBracket, findLaborInsuranceBracket } from "./bracket-lookup";

interface InsurancePremium {
  bracket: number;
  total: number;
  workerShare: number;
  employerShare: number;
  govShare: number;
}

export interface LaborInsuranceResult extends InsurancePremium {
  /** 普通事故勞保（bracket 亦保留普通勞保級距以相容原用途）。 */
  labor: InsurancePremium;
  /** 未參加就保時為 null。 */
  employment: InsurancePremium | null;
}

export interface LaborInsuranceOptions {
  /** 是否加保就業保險（預設 true）；未參加就保者只繳普通事故保險費。 */
  includeEmploymentInsurance?: boolean;
}

/** 一般受僱者整月估算：各保險的員工與雇主負擔分別四捨五入後再合計。
 * 依勞保局 https://www.bli.gov.tw/0006443.html；政府金額為保費扣除雙方負擔的估計餘額。
 * 用整數百分比計算，避免浮點誤差造成半元進位錯誤。
 */
function premium(bracket: number, rate: number): InsurancePremium {
  const ratePercent = Math.round(rate * 100);
  const total = Math.round(bracket * ratePercent / 100);
  const workerShare = Math.round(bracket * ratePercent * Math.round(LABOR_CONSTANTS.laborInsuranceWorkerShare * 100) / 10_000);
  const employerShare = Math.round(bracket * ratePercent * Math.round(LABOR_CONSTANTS.laborInsuranceEmployerShare * 100) / 10_000);
  return { bracket, total, workerShare, employerShare, govShare: total - workerShare - employerShare };
}

/** 2027 年起普通勞保與就保依各自級距、費率計算。 */
export function calculateLaborInsurance(
  monthlySalary: number,
  options: LaborInsuranceOptions = {},
): LaborInsuranceResult {
  const labor = premium(findLaborInsuranceBracket(monthlySalary), LABOR_CONSTANTS.laborInsuranceOrdinaryRate);
  const employment = options.includeEmploymentInsurance === false
    ? null
    : premium(findEmploymentInsuranceBracket(monthlySalary), LABOR_CONSTANTS.employmentInsuranceRate);
  return {
    bracket: labor.bracket,
    total: labor.total + (employment?.total ?? 0),
    workerShare: labor.workerShare + (employment?.workerShare ?? 0),
    employerShare: labor.employerShare + (employment?.employerShare ?? 0),
    govShare: labor.govShare + (employment?.govShare ?? 0),
    labor,
    employment,
  };
}
