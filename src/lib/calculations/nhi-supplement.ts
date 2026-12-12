import { LABOR_CONSTANTS } from "@/data/constants";

/**
 * 二代健保補充保險費（保險對象部分）
 *
 * 依據：全民健康保險法第 31 條、健保署「補充保險費計算公式」、
 * 《全民健康保險扣取及繳納補充保險費實務手冊》115.01 版。
 * - 費率 2.11%（110 年 1 月 1 日起）
 * - 獎金：所屬投保單位給付，全年累計逾「給付當月投保金額 4 倍」部分
 * - 兼職薪資：非所屬投保單位給付，單次給付達最低工資（最低工資法第 18 條：
 *   其他法規所定基本工資適用最低工資）
 * - 執行業務收入、股利、利息、租金：單次給付達 2 萬元
 * - 各項單次給付逾 1,000 萬元之部分免扣
 * - 保險費以元為單位，角以下四捨五入
 */

export type NhiSupplementIncomeType =
  | "bonus"
  | "part-time"
  | "professional"
  | "dividend"
  | "interest"
  | "rent";

export const NHI_SUPPLEMENT_INCOME_LABELS: Record<NhiSupplementIncomeType, string> = {
  bonus: "高額獎金（所屬投保單位發給）",
  "part-time": "兼職薪資（非投保單位發給）",
  professional: "執行業務收入",
  dividend: "股利所得",
  interest: "利息所得",
  rent: "租金收入",
};

export interface NhiSupplementResult {
  incomeType: NhiSupplementIncomeType;
  /** 本次給付金額 */
  payment: number;
  /** 起扣門檻：獎金為投保金額 × 4，其餘為單次給付起扣點 */
  threshold: number;
  /** 實際計費的金額（費基） */
  base: number;
  /** 補充保險費（元，四捨五入） */
  premium: number;
  /** 是否需要扣取 */
  charged: boolean;
  /** 費基是否因單次 1,000 萬元上限被截斷 */
  capped: boolean;
}

export interface BonusSupplementResult extends NhiSupplementResult {
  incomeType: "bonus";
  insuredAmount: number;
  previousBonusesThisYear: number;
  /** 含本次在內的當年度累計獎金 */
  cumulativeBonuses: number;
  /** 累計超過 4 倍投保金額的部分 */
  excessOverThreshold: number;
}

/** 補充保費 = 費基 × 2.11%，以整數運算避免浮點誤差後四捨五入到元 */
export function supplementPremium(base: number): number {
  const rateBasisPoints = Math.round(LABOR_CONSTANTS.nhiSupplementRate * 10_000);
  return Math.round((base * rateBasisPoints) / 10_000);
}

/** 兼職薪資起扣點：給付年度的月最低工資 */
export function partTimeThreshold(paymentYear: number = LABOR_CONSTANTS.year): number {
  return paymentYear <= LABOR_CONSTANTS.previousYear
    ? LABOR_CONSTANTS.previousMinimumMonthlyWage
    : LABOR_CONSTANTS.minimumMonthlyWage;
}

/**
 * 高額獎金補充保費
 * 累計超過 4 倍投保金額之獎金 = 給付時當年度累計獎金 − 給付時投保金額 × 4
 * 費基 = min(本次獎金, 累計超過部分)，單次以 1,000 萬元為限
 */
export function calculateBonusSupplement(input: {
  insuredAmount: number;
  previousBonusesThisYear?: number;
  payment: number;
}): BonusSupplementResult {
  const insuredAmount = Math.max(0, input.insuredAmount);
  const previous = Math.max(0, input.previousBonusesThisYear ?? 0);
  const payment = Math.max(0, input.payment);

  const threshold = insuredAmount * LABOR_CONSTANTS.nhiSupplementBonusMultiple;
  const cumulativeBonuses = previous + payment;
  const excessOverThreshold = Math.max(0, cumulativeBonuses - threshold);
  const uncappedBase = Math.min(payment, excessOverThreshold);
  const base = Math.min(uncappedBase, LABOR_CONSTANTS.nhiSupplementPerPaymentCap);

  return {
    incomeType: "bonus",
    payment,
    threshold,
    base,
    premium: supplementPremium(base),
    charged: base > 0,
    capped: uncappedBase > base,
    insuredAmount,
    previousBonusesThisYear: previous,
    cumulativeBonuses,
    excessOverThreshold,
  };
}

/**
 * 單次給付型項目（兼職薪資、執行業務、股利、利息、租金）
 * 未達起扣點免扣；達起扣點以全額計費，單次給付逾 1,000 萬元之部分免扣。
 */
export function calculateSingleSupplement(
  incomeType: Exclude<NhiSupplementIncomeType, "bonus">,
  payment: number,
  paymentYear: number = LABOR_CONSTANTS.year,
): NhiSupplementResult {
  const amount = Math.max(0, payment);
  const threshold =
    incomeType === "part-time"
      ? partTimeThreshold(paymentYear)
      : LABOR_CONSTANTS.nhiSupplementSingleThreshold;
  const charged = amount > 0 && amount >= threshold;
  const base = charged ? Math.min(amount, LABOR_CONSTANTS.nhiSupplementPerPaymentCap) : 0;

  return {
    incomeType,
    payment: amount,
    threshold,
    base,
    premium: supplementPremium(base),
    charged,
    capped: charged && amount > base,
  };
}
