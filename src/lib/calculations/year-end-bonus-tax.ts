import { LABOR_CONSTANTS } from "@/data/constants";
import { calculateBonusSupplement, type BonusSupplementResult } from "./nhi-supplement";

/**
 * 年終獎金扣繳試算
 *
 * 所得稅：薪資所得扣繳辦法第 6 條第 2 項，非每月給付之薪資按給付額扣取 5%；
 * 第 7 條：每次給付金額未達「薪資所得扣繳稅額表」無配偶及受扶養親屬者之起扣點者免扣。
 * 起扣點由財政部每年公告（115 年度 90,501 元）。
 * 扣繳是預扣，隔年 5 月申報綜合所得稅時多退少補。
 *
 * 二代健保：年終屬獎金，全年累計逾給付當月健保投保金額 4 倍部分扣 2.11%。
 */

export interface YearEndBonusWithholdingResult {
  bonus: number;
  taxThreshold: number;
  taxThresholdYear: number;
  taxWithheld: number;
  isTaxWithheld: boolean;
  nhi: BonusSupplementResult;
  totalDeductions: number;
  netBonus: number;
}

/** 非每月給付薪資的 5% 扣繳稅額（試算以元為單位，元以下不計） */
export function nonFixedSalaryWithholding(payment: number): number {
  const amount = Math.max(0, payment);
  if (amount < LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold) return 0;
  const ratePercent = Math.round(LABOR_CONSTANTS.nonFixedSalaryWithholdingRate * 100);
  return Math.floor((amount * ratePercent) / 100);
}

export function calculateYearEndBonusWithholding(input: {
  bonus: number;
  nhiInsuredAmount: number;
  previousBonusesThisYear?: number;
}): YearEndBonusWithholdingResult {
  const bonus = Math.max(0, input.bonus);
  const taxWithheld = nonFixedSalaryWithholding(bonus);
  const nhi = calculateBonusSupplement({
    insuredAmount: input.nhiInsuredAmount,
    previousBonusesThisYear: input.previousBonusesThisYear,
    payment: bonus,
  });
  const totalDeductions = taxWithheld + nhi.premium;

  return {
    bonus,
    taxThreshold: LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold,
    taxThresholdYear: LABOR_CONSTANTS.nonFixedSalaryWithholdingThresholdYear,
    taxWithheld,
    isTaxWithheld: taxWithheld > 0,
    nhi,
    totalDeductions,
    netBonus: bonus - totalDeductions,
  };
}
