import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { calculatePension, projectPension } from "./pension";
import { calculateLaborInsuranceOldAge, legacyLumpSumMonths } from "./labor-insurance-old-age";

const read = (file: string) => readFileSync(path.join(process.cwd(), "src", file), "utf8");

describe("勞保老年給付", () => {
  it("年資滿 15 年領年金，不列老年一次金", () => {
    expect(calculateLaborInsuranceOldAge(45_800, 30, 60)).toEqual({ annuity: 21_297, lumpSum: null, legacyLumpSum: 2_061_000 });
    expect(calculateLaborInsuranceOldAge(45_800, 15, 60).lumpSum).toBeNull();
  });

  it("年資未滿 15 年領老年一次金，不能月領", () => {
    expect(calculateLaborInsuranceOldAge(36_300, 14, 65)).toEqual({ annuity: 0, lumpSum: 508_200, legacyLumpSum: null });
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
