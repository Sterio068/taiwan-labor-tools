/** 老年年金需要的最低保險年資（勞工保險條例第 58 條） */
export const OLD_AGE_ANNUITY_MIN_YEARS = 15;

/** 提前請領每年減給 4%、延後請領每年增給 4%，都最多 5 年（勞工保險條例第 58 條之 2） */
export const CLAIM_ADJUSTMENT_PER_YEAR = 0.04;
export const CLAIM_ADJUSTMENT_MAX_MONTHS = 60;

/** 老年年金法定請領年齡：民國 46 年以前出生 60 歲，之後每晚 1 年加 1 歲，51 年以後 65 歲 */
export function statutoryClaimAge(birthRocYear: number): number {
  return Math.min(65, Math.max(60, 60 + birthRocYear - 46));
}

/** 依試算當年與目前年齡推算民國出生年次；今年生日還沒到的人，實際年次會早 1 年 */
export function estimateBirthRocYear(age: number, today: Date): number {
  return today.getFullYear() - 1911 - age;
}

/**
 * 年齡和 15 年年資都符合、可以開始請領全額年金的年齡（假設到請領前都持續加保）。
 * 延後增給要從這時起算，不是單看法定年齡。
 */
export function annuityQualifyingAge(insuredYears: number, claimAge: number, statutoryAge: number): number {
  return Math.max(statutoryAge, claimAge - (insuredYears - OLD_AGE_ANNUITY_MIN_YEARS));
}

/** 只收 0 以上的整數年資；小數、負數或其他文字回傳 null */
export function parseWholeYears(text: string): number | null {
  return /^\d+$/.test(text.trim()) ? Number(text.trim()) : null;
}

/** 60 歲以後的保險年資；沒有指定時，假設 60 歲到請領前都持續加保 */
function insuredYearsAfter60(insuredYears: number, claimAge: number, yearsAfter60?: number): number {
  return Math.min(insuredYears, Math.max(0, yearsAfter60 ?? claimAge - 60));
}

/** 老年一次金的年資：60 歲以後的保險年資最多計 5 年（勞工保險條例第 59 條） */
export function lumpSumYears(insuredYears: number, claimAge: number, yearsAfter60?: number): number {
  const after60 = insuredYearsAfter60(insuredYears, claimAge, yearsAfter60);
  return insuredYears - after60 + Math.min(5, after60);
}

/**
 * 提前請領的減給比例（負數）或延後請領的增給比例（正數），例如提前 5 年是 -0.2、延後 5 年是 0.2。
 * 未滿 1 年依實際月數按比例計算，年數取到小數第二位（勞工保險條例施行細則第 45、79 條），所以 claimAge 可以帶小數，例如 62 歲 9 個月是 62.75。
 */
export function claimAdjustmentRate(claimAge: number, qualifyingAge: number): number {
  const months = Math.round((claimAge - qualifyingAge) * 12);
  const counted = Math.min(CLAIM_ADJUSTMENT_MAX_MONTHS, Math.max(-CLAIM_ADJUSTMENT_MAX_MONTHS, months));
  const years = (Math.sign(counted) * Math.round((Math.abs(counted) * 100) / 12)) / 100;
  return years * CLAIM_ADJUSTMENT_PER_YEAR;
}

export interface LaborInsuranceOldAge {
  /** 老年年金月領金額，已計入提前減給或延後增給；年資未滿 15 年不能月領，為 0 */
  annuity: number;
  /** 減給或增給比例，例如 -0.2、0.2；不適用時為 0 */
  adjustmentRate: number;
  /** 老年一次金；年資滿 15 年不適用，為 null */
  lumpSum: number | null;
  /** 一次請領老年給付：只有 98 年 1 月 1 日前已有勞保年資、符合舊制條件的人可選；年資未滿 15 年不列 */
  legacyLumpSum: number | null;
}

/** 一次請領老年給付的月數：前 15 年每年 1 個月、之後每年 2 個月，上限 45；60 歲後年資最多再計 5 年，合計上限 50 */
export function legacyLumpSumMonths(insuredYears: number, claimAge: number, yearsAfter60?: number): number {
  const months = (years: number) => (years <= 15 ? years : 15 + (years - 15) * 2);
  const after60 = insuredYearsAfter60(insuredYears, claimAge, yearsAfter60);
  const before60 = insuredYears - after60;
  const counted60 = Math.min(5, after60);
  return Math.min(50, Math.min(45, months(before60)) + months(before60 + counted60) - months(before60));
}

/** 勞保老年給付：依年資決定領年金或一次金。insuredSalary 為平均月投保薪資，yearsAfter60 是到請領時 60 歲以後的保險年資。 */
export function calculateLaborInsuranceOldAge(
  insuredSalary: number,
  insuredYears: number,
  claimAge: number,
  statutoryAge = 65,
  yearsAfter60?: number,
): LaborInsuranceOldAge {
  if (insuredYears < OLD_AGE_ANNUITY_MIN_YEARS) {
    return { annuity: 0, adjustmentRate: 0, lumpSum: Math.round(insuredSalary * lumpSumYears(insuredYears, claimAge, yearsAfter60)), legacyLumpSum: null };
  }
  // 還沒到法定年齡就請領看提前多久；到了法定年齡後，從年齡與年資都符合起算延後多久
  const adjustmentRate = claimAdjustmentRate(
    claimAge,
    claimAge < statutoryAge ? statutoryAge : annuityQualifyingAge(insuredYears, claimAge, statutoryAge),
  );
  return {
    annuity: Math.round(insuredSalary * insuredYears * 0.0155 * (1 + adjustmentRate)),
    adjustmentRate,
    lumpSum: null,
    legacyLumpSum: Math.round(insuredSalary * legacyLumpSumMonths(insuredYears, claimAge, yearsAfter60)),
  };
}
