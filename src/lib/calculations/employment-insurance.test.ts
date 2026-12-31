import { describe, expect, it } from "vitest";
import { findEmploymentInsuranceBracket, findLaborInsuranceBracket } from "./bracket-lookup";
import { calculateLaborInsurance } from "./labor-insurance";
import { calculateSalaryBreakdown } from "./salary-breakdown";
import { calculateForeignTakeHome } from "./foreign-take-home";
import { averageInsuredSalary, calculateUnemploymentBenefit } from "./unemployment";

describe("2027 employment insurance split", () => {
  it.each([
    [45_800, 45_800, 1_191, 4_168],
    [45_801, 48_200, 1_195, 4_184],
    [48_200, 48_200, 1_195, 4_184],
    [48_201, 50_600, 1_200, 4_201],
  ])("handles official salary boundary %i", (salary, employmentBracket, worker, employer) => {
    expect(findLaborInsuranceBracket(salary)).toBe(45_800);
    expect(findEmploymentInsuranceBracket(salary)).toBe(employmentBracket);
    const result = calculateLaborInsurance(salary);
    expect(result).toMatchObject({ bracket: 45_800, workerShare: worker, employerShare: employer });
    expect(result.employment?.bracket).toBe(employmentBracket);
    expect(result.labor.workerShare).toBe(1099);
    expect(result.workerShare + result.employerShare + result.govShare).toBe(result.total);
  });
  it("does not regrade past months or an average to a tier", () => {
    const old = averageInsuredSalary([45_800,45_800,45_800,45_800,45_800,45_800]);
    expect(calculateUnemploymentBenefit({averageInsuredSalary:old,ageAtSeparation:35}).monthlyBenefit).toBe(27_480);
    const mixed = averageInsuredSalary([45_800,45_800,45_800,45_800,45_800,50_600]);
    expect(mixed).toBe(46_600);
    expect(calculateUnemploymentBenefit({averageInsuredSalary:mixed,ageAtSeparation:35}).monthlyBenefit).toBe(27_960);
  });
  it("rounds both employee and employer shares separately", () => {
    expect(calculateLaborInsurance(30_900)).toMatchObject({
      workerShare: 804, employerShare: 2812, labor: { workerShare: 742, employerShare: 2596 },
      employment: { workerShare: 62, employerShare: 216 },
    });
    expect(calculateLaborInsurance(40_100).workerShare).toBe(1042);
    expect(calculateLaborInsurance(43_900).workerShare).toBe(1142);
  });
  it("uses a higher employment-insurance basis but not a higher labor-insurance basis", () => {
    expect(calculateLaborInsurance(55_000)).toMatchObject({ bracket: 45_800, workerShare: 1200, employerShare: 4201 });
    expect(calculateSalaryBreakdown(55_000)).toMatchObject({ laborInsurance: 1200, laborInsuranceBracket: 45_800 });
  });
  it("preserves actual six-month insured earnings including transitional months", () => {
    const avg = averageInsuredSalary([45_800,45_800,45_800,50_600,50_600,50_600]);
    expect(avg).toBe(48_200);
    expect(calculateUnemploymentBenefit({ averageInsuredSalary: avg, ageAtSeparation: 35 }).monthlyBenefit).toBe(28_920);
    expect(calculateUnemploymentBenefit({ averageInsuredSalary: 50_600, ageAtSeparation: 35 }).monthlyBenefit).toBe(30_360);
  });
  it("retains employment insurance opt-out", () => {
    const salary = 55_000;
    expect(calculateLaborInsurance(salary, {includeEmploymentInsurance:false})).toMatchObject({ bracket: 45_800, employment: null, workerShare: 1099, employerShare: 3847 });
    expect(calculateForeignTakeHome({monthlySalary: salary,residency:"resident",employmentInsurance:false,pensionCovered:true})).toMatchObject({ laborInsurance: 1099, employmentInsurance: 0, employmentInsuranceBracket: null });
    expect(calculateForeignTakeHome({monthlySalary: salary,residency:"resident",employmentInsurance:true,pensionCovered:true}).laborInsurance).toBe(1200);
  });
});
