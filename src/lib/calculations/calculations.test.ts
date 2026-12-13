import { describe, expect, it } from "vitest";

import { LABOR_CONSTANTS } from "@/data/constants";
import { calculateAnnualLeave } from "./annual-leave";
import { findNhiBracket, findPensionBracket } from "./bracket-lookup";
import { calculateNhi } from "./nhi";
import { calculateOvertime } from "./overtime";
import { calculateSalaryBreakdown } from "./salary-breakdown";
import { calculateSeverance } from "./severance";

describe("labor calculation regressions", () => {
  it("uses the 2027 minimum monthly wage and brackets for salary breakdown", () => {
    // 116 年 1 月 1 日起：月最低工資 30,900 元、時最低工資 205 元；勞保、健保、勞退第 1 級 30,900 元
    expect(LABOR_CONSTANTS.year).toBe(2027);
    expect(LABOR_CONSTANTS.minimumMonthlyWage).toBe(30_900);
    expect(LABOR_CONSTANTS.minimumHourlyWage).toBe(205);
    expect(LABOR_CONSTANTS.laborInsuranceBrackets[0]).toBe(30_900);
    expect(LABOR_CONSTANTS.laborInsuranceBrackets).not.toContain(30_300);
    expect(LABOR_CONSTANTS.nhiBrackets[0]).toBe(30_900);
    expect(LABOR_CONSTANTS.pensionBrackets).toContain(30_900);
    expect(LABOR_CONSTANTS.pensionBrackets).not.toContain(30_300);
    // 勞保局 116 年公告：勞保費率 13%（含就保 1%）、勞退 62 級、健保最高 313,000 元
    expect(LABOR_CONSTANTS.laborInsuranceRate).toBe(0.13);
    expect(LABOR_CONSTANTS.pensionBrackets).toHaveLength(62);
    expect(LABOR_CONSTANTS.pensionBrackets.indexOf(30_900)).toBe(25); // 第 26 級
    expect(LABOR_CONSTANTS.pensionBrackets).toContain(15_840);
    expect(LABOR_CONSTANTS.pensionBrackets).toContain(28_590);
    expect(LABOR_CONSTANTS.pensionBrackets).not.toContain(15_000);
    expect(LABOR_CONSTANTS.nhiBrackets).toHaveLength(57);
    expect(LABOR_CONSTANTS.nhiBrackets.at(-1)).toBe(313_000);
    expect(LABOR_CONSTANTS.nhiBrackets).toContain(204_500);

    const result = calculateSalaryBreakdown(30_900, 1, 0.06);

    expect(result).toMatchObject({
      grossSalary: 30_900,
      laborInsuranceBracket: 30_900,
      laborInsurance: 803,
      nhiBracket: 30_900,
      nhi: 958,
      nhiDependents: 1,
      pensionBracket: 30_900,
      pensionEmployer: 1_854,
      pensionWorker: 1_854,
      totalDeductions: 3_615,
      netSalary: 27_285,
      employerCost: 37_061,
    });
  });

  it("applies the 2027 NHI premium formula at the lowest and labor-insurance-cap brackets", () => {
    // 30,900 × 5.17% = 1,598；個人 30% = 479；雇主 × 60% × (1 + 0.56) = 1,495
    expect(calculateNhi(30_900, 0)).toMatchObject({ workerShare: 479, employerShare: 1_495 });
    expect(calculateNhi(45_800, 0)).toMatchObject({ workerShare: 710, employerShare: 2_216 });
  });

  it("calculates weekday overtime with first-two-hour and after-two-hour rates", () => {
    const result = calculateOvertime(29_500, 3, "weekday");

    expect(result.hourlyBase).toBeCloseTo(29_500 / 240, 5);
    expect(result.billedHours).toBe(3);
    expect(result.overtimePay).toBe(533);
    expect(result.breakdown).toEqual([
      {
        hours: 2,
        billedHours: 2,
        rate: 4 / 3,
        pay: 328,
        label: "前 2 小時",
      },
      {
        hours: 1,
        billedHours: 1,
        rate: 5 / 3,
        pay: 205,
        label: "第 3 小時起",
      },
    ]);
  });

  it("bills rest-day overtime by actual hours (no 4/8/12 rule since 2018)", () => {
    // 臺中市政府勞工局問答：月薪 36,000、時薪 150，休息日 1 / 6 / 10 小時另再加給 200 / 1,400 / 2,700
    expect(calculateOvertime(36_000, 1, "rest-day").overtimePay).toBe(200);
    expect(calculateOvertime(36_000, 6, "rest-day").overtimePay).toBe(1_400);
    const tenHours = calculateOvertime(36_000, 10, "rest-day");
    expect(tenHours.overtimePay).toBe(2_700);
    expect(tenHours.billedHours).toBe(10);
    expect(tenHours.breakdown.map((row) => row.rate)).toEqual([4 / 3, 5 / 3, 8 / 3]);
  });

  it("pays one extra day's wage for national-holiday work within 8 hours", () => {
    // 勞動部：月薪 36,000，國定假日出勤 8 小時以內，月薪之外另加給 1 日工資 1,200 元
    expect(calculateOvertime(36_000, 2, "holiday").overtimePay).toBe(1_200);
    expect(calculateOvertime(36_000, 8, "holiday").overtimePay).toBe(1_200);
    // 第 9–10 小時依第 24 條第 1 項加給 1/3：150 × 4/3 × 2 = 400
    const tenHours = calculateOvertime(36_000, 10, "holiday");
    expect(tenHours.overtimePay).toBe(1_600);
    expect(tenHours.breakdown[0]).toMatchObject({ rate: 1, pay: 1_200, billedHours: 8 });
  });

  it("pays hours after eight on an Article 40 regular day off at double the hourly base", () => {
    // 月薪 36,000（時薪 150）：例假出勤 9 小時 = 1 日工資 1,200 + 150 × 2 × 1 = 1,500
    const nineHours = calculateOvertime(36_000, 9, "national-holiday");
    expect(nineHours.overtimePay).toBe(1_500);
    expect(calculateOvertime(36_000, 12, "national-holiday").overtimePay).toBe(2_400);
    expect(calculateOvertime(36_000, 6, "national-holiday").overtimePay).toBe(1_200);
  });

  it("caps weekday overtime at four hours per day", () => {
    const result = calculateOvertime(36_000, 6, "weekday");
    expect(result.billedHours).toBe(4);
    expect(result.overtimePay).toBe(900);
    expect(result.note).toContain("12 小時");
  });

  it("caps new-system severance at six months and preserves old-system accrual", () => {
    expect(calculateSeverance("new", 60_000, 13, 0)).toMatchObject({
      system: "new",
      months: 6,
      amount: 360_000,
      avgSalary: 60_000,
      yearsOfService: 13,
    });

    expect(calculateSeverance("new", 50_000, 3, 6)).toMatchObject({
      system: "new",
      months: 1.75,
      amount: 87_500,
      yearsOfService: 3.5,
    });

    expect(calculateSeverance("old", 50_000, 3, 6)).toMatchObject({
      system: "old",
      months: 3.5,
      amount: 175_000,
      yearsOfService: 3.5,
    });
  });

  it("adds one day per year from 10 years of service, capped at 30 days", () => {
    const start = new Date("2010-01-01T00:00:00+08:00");
    // 滿 10 年的週年當天就適用 16 天
    expect(calculateAnnualLeave(start, new Date("2020-01-01T00:00:00+08:00")).days).toBe(16);
    expect(calculateAnnualLeave(start, new Date("2019-12-31T00:00:00+08:00")).days).toBe(15);
    expect(calculateAnnualLeave(start, new Date("2015-01-02T00:00:00+08:00")).days).toBe(15);
    expect(calculateAnnualLeave(new Date("1990-01-01T00:00:00+08:00"), new Date("2026-01-02T00:00:00+08:00")).days).toBe(30);
    // 滿 6 個月當天取得 3 天
    expect(calculateAnnualLeave(new Date("2026-01-15T00:00:00+08:00"), new Date("2026-07-15T00:00:00+08:00")).days).toBe(3);
    expect(calculateAnnualLeave(new Date("2026-01-15T00:00:00+08:00"), new Date("2026-07-14T00:00:00+08:00")).days).toBe(0);
  });
});

describe("2027 official bracket tables", () => {
  it("raises NHI above 219,500 up to the 313,000 cap", () => {
    expect(findNhiBracket(200_000)).toBe(204_500);
    expect(findNhiBracket(250_000)).toBe(254_300);
    expect(findNhiBracket(400_000)).toBe(313_000);
    expect(calculateNhi(300_000, 0).workerShare).toBe(Math.round(303_000 * 0.0517 * 0.3));
  });

  it("uses the Bureau of Labor Insurance 2027 pension table for part-time wages", () => {
    expect(findPensionBracket(15_000)).toBe(15_840);
    expect(findPensionBracket(18_000)).toBe(19_047);
    expect(findPensionBracket(28_000)).toBe(28_590);
  });
});
