import { describe, expect, it } from "vitest";

import { LABOR_CONSTANTS } from "@/data/constants";
import {
  calculateBonusSupplement,
  calculateSingleSupplement,
  partTimeThreshold,
  supplementPremium,
} from "./nhi-supplement";
import { calculateUnemploymentBenefit, averageInsuredSalary } from "./unemployment";
import { calculateYearEndBonusWithholding, nonFixedSalaryWithholding } from "./year-end-bonus-tax";

describe("二代健保補充保費", () => {
  it("uses the 2.11% rate and rounds to the nearest dollar", () => {
    expect(LABOR_CONSTANTS.nhiSupplementRate).toBe(0.0211);
    // 35,000 × 2.11% = 738.5 → 739（整數運算，避免浮點誤差捨成 738）
    expect(supplementPremium(35_000)).toBe(739);
    expect(supplementPremium(16_800)).toBe(354); // 354.48
  });

  it("charges only the part of cumulative bonuses above 4× the insured amount", () => {
    // 投保金額 45,800 × 4 = 183,200；獎金 200,000 → 超過 16,800 × 2.11% = 354.48 → 354
    const result = calculateBonusSupplement({ insuredAmount: 45_800, payment: 200_000 });
    expect(result).toMatchObject({
      threshold: 183_200,
      excessOverThreshold: 16_800,
      base: 16_800,
      premium: 354,
      charged: true,
      capped: false,
    });

    // 投保金額 30,900 × 4 = 123,600，獎金 100,000 未超過 → 0
    expect(calculateBonusSupplement({ insuredAmount: 30_900, payment: 100_000 })).toMatchObject({
      base: 0,
      premium: 0,
      charged: false,
    });
  });

  it("matches the NHI handbook worked examples (115.01 版)", () => {
    // 案例：投保金額 318,000，4 倍 = 1,272,000
    const midYear = calculateBonusSupplement({ insuredAmount: 318_000, payment: 5_000_000 });
    expect(midYear.base).toBe(3_728_000);
    expect(midYear.premium).toBe(78_661); // 3,728,000 × 2.11% = 78,660.8

    // 年終 6,500,000，累計 11,500,000，超過 10,228,000 > 本次 → 以本次 6,500,000 計
    const yearEnd = calculateBonusSupplement({
      insuredAmount: 318_000,
      previousBonusesThisYear: 5_000_000,
      payment: 6_500_000,
    });
    expect(yearEnd.excessOverThreshold).toBe(10_228_000);
    expect(yearEnd.base).toBe(6_500_000);
    expect(yearEnd.premium).toBe(137_150);

    // 投保金額調為 40,100：累計 335,000 − 160,400 = 174,600 < 本次 185,000
    const adjusted = calculateBonusSupplement({
      insuredAmount: 40_100,
      previousBonusesThisYear: 150_000,
      payment: 185_000,
    });
    expect(adjusted.base).toBe(174_600);
    expect(adjusted.premium).toBe(3_684); // 3,684.06
  });

  it("caps a single bonus payment's base at 10 million", () => {
    const result = calculateBonusSupplement({ insuredAmount: 30_900, payment: 20_000_000 });
    expect(result.excessOverThreshold).toBe(19_876_400);
    expect(result.base).toBe(10_000_000);
    expect(result.premium).toBe(211_000);
    expect(result.capped).toBe(true);
  });

  it("uses the payment year's minimum wage as the part-time threshold", () => {
    expect(partTimeThreshold(2027)).toBe(30_900);
    expect(partTimeThreshold(2026)).toBe(29_500);

    // 達起扣點以全額計：30,900 × 2.11% = 651.99 → 652
    expect(calculateSingleSupplement("part-time", 30_900, 2027)).toMatchObject({
      threshold: 30_900,
      base: 30_900,
      premium: 652,
      charged: true,
    });
    expect(calculateSingleSupplement("part-time", 30_899, 2027).premium).toBe(0);
    // 2026 年給付 29,500 → 622.45 → 622
    expect(calculateSingleSupplement("part-time", 29_500, 2026).premium).toBe(622);
  });

  it("uses a 20,000 single-payment threshold and 10 million cap for other items", () => {
    expect(calculateSingleSupplement("rent", 19_999).premium).toBe(0);
    expect(calculateSingleSupplement("rent", 20_000).premium).toBe(422);
    expect(calculateSingleSupplement("rent", 50_000).premium).toBe(1_055);
    expect(calculateSingleSupplement("interest", 25_000).premium).toBe(528); // 527.5
    expect(calculateSingleSupplement("professional", 80_000).premium).toBe(1_688);

    const dividend = calculateSingleSupplement("dividend", 15_000_000);
    expect(dividend.base).toBe(10_000_000);
    expect(dividend.premium).toBe(211_000);
    expect(dividend.capped).toBe(true);
  });
});

describe("年終獎金扣繳試算", () => {
  it("uses the 115 年度 withholding threshold of 90,501", () => {
    expect(LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold).toBe(90_501);
    expect(LABOR_CONSTANTS.nonFixedSalaryWithholdingThresholdYear).toBe(2026);
    expect(nonFixedSalaryWithholding(90_500)).toBe(0);
    expect(nonFixedSalaryWithholding(90_501)).toBe(4_525); // 4,525.05，元以下不計
  });

  it("matches the 高雄國稅局 example: 80,000 not withheld, 100,000 withholds 5,000", () => {
    expect(nonFixedSalaryWithholding(80_000)).toBe(0);

    const result = calculateYearEndBonusWithholding({ bonus: 100_000, nhiInsuredAmount: 45_800 });
    expect(result.taxWithheld).toBe(5_000);
    expect(result.nhi.premium).toBe(0); // 100,000 < 183,200
    expect(result.netBonus).toBe(95_000);
  });

  it("combines 5% withholding with the bonus supplement premium", () => {
    // 年終 200,000、投保金額 45,800：稅 10,000；補充保費 354；實領 189,646
    const result = calculateYearEndBonusWithholding({ bonus: 200_000, nhiInsuredAmount: 45_800 });
    expect(result).toMatchObject({
      taxWithheld: 10_000,
      totalDeductions: 10_354,
      netBonus: 189_646,
    });
    expect(result.nhi.premium).toBe(354);

    // 年中已領 60,000 獎金：累計 260,000 − 183,200 = 76,800 → 1,620.48 → 1,620
    const withEarlier = calculateYearEndBonusWithholding({
      bonus: 200_000,
      nhiInsuredAmount: 45_800,
      previousBonusesThisYear: 60_000,
    });
    expect(withEarlier.nhi.base).toBe(76_800);
    expect(withEarlier.nhi.premium).toBe(1_620);
    expect(withEarlier.netBonus).toBe(200_000 - 10_000 - 1_620);
  });
});

describe("失業給付試算", () => {
  it("pays 60% of the average insured salary for 6 months", () => {
    const result = calculateUnemploymentBenefit({ averageInsuredSalary: 36_300, ageAtSeparation: 30 });
    expect(result).toMatchObject({
      baseMonthly: 21_780,
      monthlyBenefit: 21_780,
      ratePercent: 60,
      maxMonths: 6,
      maxTotal: 130_680,
    });
  });

  it("adds 10% per dependent up to 20% and extends to 9 months at age 45", () => {
    const oneDependent = calculateUnemploymentBenefit({
      averageInsuredSalary: 36_300,
      ageAtSeparation: 30,
      dependents: 1,
    });
    expect(oneDependent.monthlyBenefit).toBe(25_410);
    expect(oneDependent.dependentAllowance).toBe(3_630);

    const top = calculateUnemploymentBenefit({
      averageInsuredSalary: 45_800,
      ageAtSeparation: 50,
      dependents: 3,
    });
    expect(top).toMatchObject({
      countedDependents: 2,
      ratePercent: 80,
      monthlyBenefit: 36_640,
      maxMonths: 9,
      maxTotal: 329_760,
    });
  });

  it("extends to 9 months with a disability certificate and caps at the top insured salary", () => {
    expect(
      calculateUnemploymentBenefit({
        averageInsuredSalary: 30_900,
        ageAtSeparation: 30,
        hasDisabilityCertificate: true,
      }).maxMonths,
    ).toBe(9);
    expect(calculateUnemploymentBenefit({ averageInsuredSalary: 30_900, ageAtSeparation: 44 }).maxMonths).toBe(6);

    const capped = calculateUnemploymentBenefit({ averageInsuredSalary: 60_000, ageAtSeparation: 30 });
    expect(capped.cappedAverage).toBe(45_800);
    expect(capped.isCapped).toBe(true);
    expect(capped.monthlyBenefit).toBe(27_480);
  });

  it("averages six monthly insured salaries", () => {
    const average = averageInsuredSalary([42_000, 42_000, 42_000, 45_800, 45_800, 45_800]);
    expect(average).toBe(43_900);
    expect(calculateUnemploymentBenefit({ averageInsuredSalary: average, ageAtSeparation: 35 }).monthlyBenefit).toBe(
      26_340,
    );
  });
});
