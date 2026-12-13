"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd, pct } from "@/components/en/fields";
import { estimateNonResidentAnnualWithholding, estimateResidentTax } from "@/lib/calculations/foreign-income-tax";
import { RESIDENT_TAX_2026 } from "@/data/foreign-workers";

export function IncomeTaxEstimator() {
  const [salary, setSalary] = useState("1200000");
  const [other, setOther] = useState("0");
  const [household, setHousehold] = useState("single");

  const result = useMemo(() => {
    const annual = Number.parseFloat(salary);
    if (!(annual > 0)) return null;
    const otherIncome = Math.max(0, Number.parseFloat(other) || 0);
    const married = household !== "single";
    const people = household === "single" ? 1 : household === "married" ? 2 : 3;
    const resident = estimateResidentTax({ annualSalary: annual, otherIncome, married, people });
    // Use the minimum wage of the tax year being estimated (2026: NT$29,500 → 6% line NT$44,250).
    const nr = estimateNonResidentAnnualWithholding(annual, RESIDENT_TAX_2026.taxYear);
    return { resident, nonResident: nr.tax, nrRate: nr.rate, nrThreshold: nr.threshold };
  }, [salary, other, household]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <EnInput id="tax-salary" label={`Salary for ${RESIDENT_TAX_2026.taxYear} (NT$ per year)`} type="number" inputMode="numeric" min={0} value={salary} onChange={(e) => setSalary(e.target.value)} hint="Include year-end bonuses." />
          <EnInput id="tax-other" label="Other taxable income in Taiwan (NT$)" type="number" inputMode="numeric" min={0} value={other} onChange={(e) => setOther(e.target.value)} hint="Interest, rent, freelance fees. Leave 0 if none." />
          <EnSelect
            id="tax-household"
            label="On your return (residents)"
            value={household}
            onChange={(e) => setHousehold(e.target.value)}
            options={[
              { value: "single", label: "Just me" },
              { value: "married", label: "Me and my spouse (no income)" },
              { value: "married-child", label: "Me, my spouse and one child" },
            ]}
          />
        </div>
      </Card>
      {result && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-sm font-bold text-slate-900">If you are a tax resident (183+ days)</p>
            <p className="mt-2 text-3xl font-extrabold text-brand-600" aria-live="polite">{ntd(result.resident.tax)}</p>
            <p className="text-sm text-slate-500">
              {pct(result.resident.effectiveRate)} of income · top rate {pct(result.resident.marginalRate, 0)}
            </p>
            <dl className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Income</dt><dd className="font-semibold">{ntd(result.resident.grossIncome)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Salary special deduction</dt><dd className="font-semibold">−{ntd(result.resident.salaryDeduction)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Standard deduction</dt><dd className="font-semibold">−{ntd(result.resident.standardDeduction)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Personal exemptions</dt><dd className="font-semibold">−{ntd(result.resident.exemptions)}</dd></div>
              <div className="flex justify-between gap-4 border-t border-slate-100 pt-1.5"><dt className="text-slate-700">Net taxable income</dt><dd className="font-bold">{ntd(result.resident.netTaxableIncome)}</dd></div>
            </dl>
          </Card>
          <Card>
            <p className="text-sm font-bold text-slate-900">If you are a non-resident (under 183 days)</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{ntd(result.nonResident)}</p>
            <p className="text-sm text-slate-500">{pct(result.nrRate, 0)} withheld from salary, no deductions</p>
            <p className="mt-1 text-xs text-slate-500">
              In {RESIDENT_TAX_2026.taxYear}, 6% applies to monthly pay up to {ntd(result.nrThreshold)} (1.5 × that year&apos;s minimum wage).
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Non-residents cannot claim exemptions or deductions. Salary tax withheld at source is normally the final
              tax. This assumes the same monthly salary all year and leaves out other income, which non-residents are taxed on
              separately.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}
