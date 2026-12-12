import { describe, expect, it } from "vitest";
import { calculateLaborInsurance } from "./labor-insurance";
import {
  estimateResidentTax,
  nonResidentMonthlyTax,
  nonResidentWithholdingRate,
  progressiveTax,
} from "./foreign-income-tax";
import { calculateForeignTakeHome } from "./foreign-take-home";

describe("labor insurance without employment insurance", () => {
  it("keeps the default 12.5% rate", () => {
    expect(calculateLaborInsurance(30_900).total).toBe(Math.round(30_900 * 0.125));
  });

  it("uses 11.5% when employment insurance does not apply", () => {
    const li = calculateLaborInsurance(30_900, { includeEmploymentInsurance: false });
    expect(li.total).toBe(3554); // 30,900 × 11.5% = 3,553.5
    expect(li.workerShare).toBe(711);
  });

  it("caps at the top labor insurance bracket", () => {
    const li = calculateLaborInsurance(80_000, { includeEmploymentInsurance: false });
    expect(li.bracket).toBe(45_800);
    expect(li.workerShare).toBe(Math.round(Math.round(45_800 * 0.115) * 0.2));
  });
});

describe("non-resident withholding", () => {
  it("uses 6% at or below 1.5 × the 2027 minimum wage", () => {
    expect(nonResidentWithholdingRate(46_350)).toBe(0.06);
    expect(nonResidentMonthlyTax(40_000)).toBe(2_400);
  });

  it("uses 18% above the threshold", () => {
    expect(nonResidentWithholdingRate(46_351)).toBe(0.18);
    expect(nonResidentMonthlyTax(60_000)).toBe(10_800);
  });

  it("can use an earlier year's minimum wage", () => {
    expect(nonResidentWithholdingRate(45_000, 29_500)).toBe(0.18);
  });
});

describe("resident tax estimate (tax year 2026 figures)", () => {
  it("applies the progressive brackets", () => {
    expect(progressiveTax(610_000)).toBe(30_500);
    expect(progressiveTax(1_000_000)).toBe(30_500 + Math.round(390_000 * 0.12));
    expect(progressiveTax(6_000_000)).toBe(6_000_000 * 0.4 - 949_100);
  });

  it("owes nothing on a single salary of NT$464,000 a year", () => {
    // 227,000 + 101,000 + 136,000 = 464,000
    expect(estimateResidentTax({ annualSalary: 464_000 }).tax).toBe(0);
  });

  it("estimates a NT$1,200,000 salary", () => {
    const r = estimateResidentTax({ annualSalary: 1_200_000 });
    expect(r.netTaxableIncome).toBe(736_000);
    expect(r.tax).toBe(30_500 + Math.round(126_000 * 0.12));
    expect(r.marginalRate).toBe(0.12);
  });
});

describe("foreign take-home pay", () => {
  it("a non-resident migrant worker on the minimum wage", () => {
    const r = calculateForeignTakeHome({
      monthlySalary: 30_900,
      residency: "non-resident",
      employmentInsurance: false,
      pensionCovered: false,
    });
    expect(r.laborInsurance).toBe(711);
    expect(r.incomeTax).toBe(1_854);
    expect(r.pensionEmployer).toBe(0);
    expect(r.netSalary).toBe(30_900 - 711 - r.nhi - 1_854);
  });

  it("a resident professional with pension coverage", () => {
    const r = calculateForeignTakeHome({
      monthlySalary: 80_000,
      residency: "resident",
      employmentInsurance: false,
      pensionCovered: true,
      voluntaryPensionRate: 0.06,
    });
    expect(r.pensionEmployer).toBe(Math.round(80_200 * 0.06));
    expect(r.pensionVoluntary).toBe(Math.round(80_200 * 0.06));
    expect(r.incomeTaxMethod).toBe("resident-estimate");
    expect(r.netSalary).toBe(80_000 - r.totalDeductions);
  });
});
