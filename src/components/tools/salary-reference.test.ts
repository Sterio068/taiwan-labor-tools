import { describe, expect, it } from "vitest";
import { LABOR_CONSTANTS } from "@/data/constants";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { calculateSalaryBreakdown } from "@/lib/calculations/salary-breakdown";
import { formatMoney } from "@/lib/format";
import { SALARY_REFERENCE_AMOUNTS } from "./SalaryReferenceTable";

describe("薪資計算機對照表", () => {
  it("第一列是當年度基本工資，月薪由小到大", () => {
    expect(SALARY_REFERENCE_AMOUNTS[0]).toBe(LABOR_CONSTANTS.minimumMonthlyWage);
    const sorted = [...SALARY_REFERENCE_AMOUNTS].sort((a, b) => a - b);
    expect([...SALARY_REFERENCE_AMOUNTS]).toEqual(sorted);
  });

  it("FAQ「月薪 45000 實領多少」的數字和計算機一致", () => {
    const result = calculateSalaryBreakdown(45_000, 0, 0);
    const faq = TOOL_FAQS.salary.find((item) => item.question.includes("45000"));
    expect(faq).toBeDefined();
    for (const value of [result.laborInsurance, result.nhi, result.netSalary, result.employerCost]) {
      expect(faq!.answer).toContain(formatMoney(value));
    }
  });
});
