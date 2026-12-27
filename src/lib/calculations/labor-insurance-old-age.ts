/** 老年年金需要的最低保險年資（勞工保險條例第 58 條） */
export const OLD_AGE_ANNUITY_MIN_YEARS = 15;

export interface LaborInsuranceOldAge {
  /** 老年年金月領金額；年資未滿 15 年不能月領，為 0 */
  annuity: number;
  /** 老年一次金；年資滿 15 年不適用，為 null */
  lumpSum: number | null;
  /** 一次請領老年給付：只有 98 年 1 月 1 日前已有勞保年資、符合舊制條件的人可選；年資未滿 15 年不列 */
  legacyLumpSum: number | null;
}

/** 一次請領老年給付的月數：前 15 年每年 1 個月、之後每年 2 個月，上限 45；60 歲後年資最多再計 5 年，合計上限 50 */
export function legacyLumpSumMonths(insuredYears: number, claimAge: number): number {
  const months = (years: number) => (years <= 15 ? years : 15 + (years - 15) * 2);
  const after60 = Math.min(insuredYears, Math.max(0, claimAge - 60));
  const before60 = insuredYears - after60;
  const counted60 = Math.min(5, after60);
  return Math.min(50, Math.min(45, months(before60)) + months(before60 + counted60) - months(before60));
}

/** 勞保老年給付：依年資決定領年金或一次金。insuredSalary 為平均月投保薪資。 */
export function calculateLaborInsuranceOldAge(insuredSalary: number, insuredYears: number, claimAge: number): LaborInsuranceOldAge {
  if (insuredYears < OLD_AGE_ANNUITY_MIN_YEARS) {
    return { annuity: 0, lumpSum: Math.round(insuredSalary * insuredYears), legacyLumpSum: null };
  }
  return {
    annuity: Math.round(insuredSalary * insuredYears * 0.0155),
    lumpSum: null,
    legacyLumpSum: Math.round(insuredSalary * legacyLumpSumMonths(insuredYears, claimAge)),
  };
}
