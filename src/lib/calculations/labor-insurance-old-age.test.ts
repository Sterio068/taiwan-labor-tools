import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { calculatePension, projectPension } from "./pension";
import {
  annuityQualifyingAge,
  calculateLaborInsuranceOldAge,
  claimAdjustmentRate,
  estimateBirthRocYear,
  legacyLumpSumMonths,
  lumpSumYears,
  parseWholeYears,
  statutoryClaimAge,
} from "./labor-insurance-old-age";

const read = (file: string) => readFileSync(path.join(process.cwd(), "src", file), "utf8");

describe("勞保老年給付", () => {
  it("年資滿 15 年領年金，不列老年一次金", () => {
    expect(calculateLaborInsuranceOldAge(45_800, 30, 65)).toEqual({
      annuity: 21_297,
      adjustmentRate: 0,
      lumpSum: null,
      legacyLumpSum: 2_061_000,
    });
    expect(calculateLaborInsuranceOldAge(45_800, 15, 60).lumpSum).toBeNull();
  });

  it("年資未滿 15 年領老年一次金，不能月領", () => {
    expect(calculateLaborInsuranceOldAge(36_300, 14, 65)).toEqual({
      annuity: 0,
      adjustmentRate: 0,
      lumpSum: 508_200,
      legacyLumpSum: null,
    });
  });

  it("一次請領老年給付月數：60 歲前上限 45，60 歲後最多再計 5 年、合計上限 50", () => {
    expect(legacyLumpSumMonths(15, 60)).toBe(15);
    expect(legacyLumpSumMonths(25, 60)).toBe(35);
    expect(legacyLumpSumMonths(40, 60)).toBe(45);
    expect(legacyLumpSumMonths(25, 65)).toBe(35);
    expect(legacyLumpSumMonths(40, 65)).toBe(50);
    expect(legacyLumpSumMonths(30, 70)).toBe(35);
  });
});

describe("提前請領老年年金的減給", () => {
  it.each([
    [60, 17_038],
    [61, 17_889],
    [62, 18_741],
    [63, 19_593],
    [64, 20_445],
    [65, 21_297],
  ])("法定 65 歲、%s 歲請領，月領 %s 元", (claimAge, annuity) => {
    expect(calculateLaborInsuranceOldAge(45_800, 30, claimAge, 65).annuity).toBe(annuity);
  });

  it("未滿 1 年依實際月數按比例，最多減 20%", () => {
    expect(claimAdjustmentRate(62.75, 65)).toBeCloseTo(-0.09, 10); // 提前 2 年 3 個月
    expect(claimAdjustmentRate(65 - 1 / 12, 65)).toBeCloseTo(-0.0032, 10); // 提前 1 個月，1/12 年取 0.08
    expect(claimAdjustmentRate(65 + 2 / 12, 65)).toBeCloseTo(0.0068, 10); // 延後 2 個月，2/12 年取 0.17
    expect(claimAdjustmentRate(59, 65)).toBeCloseTo(-0.2, 10);
  });

  it("年資未滿 15 年領老年一次金，不減給", () => {
    expect(calculateLaborInsuranceOldAge(45_800, 14, 60, 65)).toEqual({
      annuity: 0,
      adjustmentRate: 0,
      lumpSum: 641_200,
      legacyLumpSum: null,
    });
  });

  it("依出生年次決定法定請領年齡", () => {
    expect([45, 46, 47, 48, 49, 50, 51, 60].map(statutoryClaimAge)).toEqual([60, 60, 61, 62, 63, 64, 65, 65]);
  });
});

describe("延後請領老年年金的增給", () => {
  it.each([
    [66, 22_149],
    [68, 23_853],
    [70, 25_556],
  ])("法定 65 歲、%s 歲請領，月領 %s 元", (claimAge, annuity) => {
    expect(calculateLaborInsuranceOldAge(45_800, 30, claimAge, 65).annuity).toBe(annuity);
  });

  it("未滿 1 年依實際月數按比例，最多增 20%", () => {
    expect(claimAdjustmentRate(65.5, 65)).toBeCloseTo(0.02, 10);
    expect(claimAdjustmentRate(70, 63)).toBeCloseTo(0.2, 10);
  });
});

describe("延後增給從年齡與年資都符合起算", () => {
  it("70 歲才滿 15 年，不增給", () => {
    expect(annuityQualifyingAge(15, 70, 65)).toBe(70);
    expect(calculateLaborInsuranceOldAge(45_800, 15, 70, 65)).toMatchObject({ annuity: 10_649, adjustmentRate: 0 });
  });

  it("69 歲滿 15 年、70 歲請領，只增給 1 年 4%", () => {
    expect(calculateLaborInsuranceOldAge(45_800, 16, 70, 65).annuity).toBe(11_813);
  });

  it("提前請領仍看法定年齡，不受何時滿 15 年影響", () => {
    expect(claimAdjustmentRate(60, 65)).toBeCloseTo(-0.2, 10);
    expect(calculateLaborInsuranceOldAge(45_800, 15, 60, 65).annuity).toBe(8_519);
  });
});

describe("老年一次金年資", () => {
  it("60 歲後最多計 5 年", () => {
    expect(lumpSumYears(14, 70)).toBe(9);
    expect(calculateLaborInsuranceOldAge(45_800, 14, 70, 65).lumpSum).toBe(412_200);
    expect(lumpSumYears(14, 65)).toBe(14);
    expect(lumpSumYears(3, 70)).toBe(3);
  });
});

describe("60 歲後曾中斷加保", () => {
  it("一次金用實際的 60 歲後年資", () => {
    // 64 歲已有 10 年（60 歲後 1 年），68 歲請領：60 歲後共 5 年，14 年全計
    expect(calculateLaborInsuranceOldAge(45_800, 14, 68, 65, 5).lumpSum).toBe(641_200);
    expect(calculateLaborInsuranceOldAge(45_800, 14, 68, 65).lumpSum).toBe(503_800);
    expect(lumpSumYears(14, 68, 7)).toBe(12);
    expect(lumpSumYears(14, 68, 0)).toBe(14);
  });

  it("一次請領老年給付也用實際的 60 歲後年資", () => {
    expect(legacyLumpSumMonths(30, 70, 0)).toBe(45);
    expect(legacyLumpSumMonths(30, 70, 10)).toBe(legacyLumpSumMonths(30, 70));
  });
});

describe("年資輸入", () => {
  it("只收 0 以上的整數年", () => {
    expect(parseWholeYears("0")).toBe(0);
    expect(parseWholeYears(" 13 ")).toBe(13);
    for (const text of ["13.5", "-1", "1e1", "abc", ""]) expect(parseWholeYears(text)).toBeNull();
  });
});

describe("推算出生年次", () => {
  it("用試算當天的年度", () => {
    expect(estimateBirthRocYear(65, new Date(2026, 11, 27))).toBe(50);
    expect(estimateBirthRocYear(65, new Date(2027, 0, 2))).toBe(51);
  });
});

describe("退休規劃工具畫面", () => {
  const planner = read("components/tools/RetirementPlanner.tsx");

  it("年資留空才用預設，填 0 不會被當成沒填", () => {
    expect(planner).toContain('insuranceYears.trim() === ""');
    expect(planner).not.toContain("parseInt(insuranceYears) ||");
  });

  it("驗證前先清掉舊結果，滿 60 歲才問 60 歲後年資", () => {
    expect(planner.indexOf("setResult(null)")).toBeGreaterThan(-1);
    expect(planner.indexOf("setResult(null)")).toBeLessThan(planner.indexOf('setError("年齡須'));
    expect(planner).toContain("parseInt(currentAge) > 60 && (");
  });

  it("延後請領年金一律註明加給比例假設持續加保，不看有沒有填 60 歲後年資", () => {
    expect(planner).toContain("延後請領的加給比例假設你持續加保");
    expect(planner).toContain("{result.laborInsuranceLumpSum === null && result.retireAge > result.statutoryAge && (");
  });

  it("勞退試算的主要結果和複製文字都叫每月分攤估算", () => {
    const pension = read("components/tools/PensionCalculator.tsx");
    expect(pension).not.toContain("預估每月退休金");
    expect(pension.split("每月分攤估算").length).toBe(3);
  });

  it("註明國保併計與勞退 15 年資格", () => {
    expect(planner).toContain("沒有納入國保年資併計");
    expect(planner).toContain("提繳年資滿 15 年才能選月退休金");
  });
});

describe("文章與指南的老年給付說法", () => {
  const payout = read("content/articles/labor-insurance-payout.mdx");
  const guide = read("app/guides/retirement/page.tsx");

  it("一次請領的平均投保薪資是退保前 3 年，不是最高 3 年", () => {
    expect(payout).toContain("退保當月起前 3 年");
    expect(payout).not.toContain("**最高 3 年**");
  });

  it("老年一次金只給年資未滿 15 年的人", () => {
    expect(payout).toContain("未滿 15 年領老年一次金");
    expect(guide).toContain("未滿 15 年領「老年一次金」");
    expect(guide).not.toContain("或「老年一次金」一次領");
  });
});

describe("月薪 50,000 元的勞退自提範例", () => {
  it("用 50,600 級距計算", () => {
    const monthly = calculatePension(50_000, 0.06).workerVoluntary;
    expect(monthly).toBe(3_036);
    expect(monthly * 12).toBe(36_432);
    const article = read("content/articles/salary-tax-guide-2026.mdx");
    for (const text of ["3,036", "36,432", "4,372", "7,286"]) expect(article).toContain(text);
  });

  it("退休指南的範例與計算器一致", () => {
    expect(projectPension(45_000, 35, 65, 0.03, 0).monthlyPension).toBe(5_560);
    expect(calculatePension(60_000, 0.06).workerVoluntary * 12).toBe(43_776);
  });
});
