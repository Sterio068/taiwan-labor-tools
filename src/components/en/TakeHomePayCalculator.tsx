"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd, pct } from "@/components/en/fields";
import { calculateForeignTakeHome } from "@/lib/calculations/foreign-take-home";
import type { TaxResidency } from "@/lib/calculations/foreign-income-tax";
import { nonResidentReducedRateThreshold } from "@/data/foreign-workers";
import { trackEvent } from "@/lib/analytics";

export type WorkerStatus = "migrant" | "professional" | "professional-pr" | "spouse" | "pr-other";

export const WORKER_STATUS_OPTIONS: { value: WorkerStatus; label: string; ei: boolean; pension: boolean }[] = [
  { value: "migrant", label: "Migrant worker (factory, construction, care institution, farming)", ei: false, pension: false },
  { value: "professional", label: "Foreign professional (white-collar work permit, Gold Card)", ei: false, pension: true },
  { value: "professional-pr", label: "Foreign professional with permanent residency (APRC)", ei: true, pension: true },
  { value: "spouse", label: "Married to a Taiwanese national, with a residence permit", ei: true, pension: true },
  { value: "pr-other", label: "Other permanent resident (APRC)", ei: false, pension: true },
];

export function TakeHomePayCalculator() {
  const [salary, setSalary] = useState("50000");
  const [status, setStatus] = useState<WorkerStatus>("professional");
  const [residency, setResidency] = useState<TaxResidency>("resident");
  const [voluntary, setVoluntary] = useState("0");
  const [dependents, setDependents] = useState("0");

  const statusInfo = WORKER_STATUS_OPTIONS.find((o) => o.value === status) ?? WORKER_STATUS_OPTIONS[0];
  const monthly = Number.parseInt(salary, 10);
  const valid = Number.isFinite(monthly) && monthly > 0;

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateForeignTakeHome({
      monthlySalary: monthly,
      residency,
      employmentInsurance: statusInfo.ei,
      pensionCovered: statusInfo.pension,
      voluntaryPensionRate: statusInfo.pension ? Number(voluntary) / 100 : 0,
      nhiDependents: Number(dependents),
    });
  }, [valid, monthly, residency, statusInfo, voluntary, dependents]);

  const taxNote = result
    ? result.incomeTaxMethod === "non-resident-6"
      ? `Non-residents earning ${ntd(nonResidentReducedRateThreshold())} a month or less have 6% withheld. This is usually the final tax.`
      : result.incomeTaxMethod === "non-resident-18"
        ? `Non-residents earning more than ${ntd(nonResidentReducedRateThreshold())} a month have 18% withheld. This is usually the final tax.`
        : "Residents: a monthly share of the estimated annual tax for a single filer, using tax-year 2026 deductions. Your employer may withhold more or less each month; the difference is settled when you file in May."
    : "";

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <EnInput
            id="thp-salary"
            label="Monthly salary before deductions (NT$)"
            type="number"
            inputMode="numeric"
            min={0}
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            onBlur={() => trackEvent("tool_completed", { tool_id: "en_take_home_pay" })}
            hint="Base pay plus fixed monthly allowances."
          />
          <EnSelect
            id="thp-status"
            label="Your situation"
            value={status}
            onChange={(e) => setStatus(e.target.value as WorkerStatus)}
            options={WORKER_STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
            hint={`Employment insurance: ${statusInfo.ei ? "yes" : "no"} · Labor pension account: ${statusInfo.pension ? "yes" : "no"}`}
          />
          <EnSelect
            id="thp-residency"
            label="Days in Taiwan this calendar year"
            value={residency}
            onChange={(e) => setResidency(e.target.value as TaxResidency)}
            options={[
              { value: "resident", label: "183 days or more (tax resident)" },
              { value: "non-resident", label: "Fewer than 183 days (non-resident)" },
            ]}
          />
          <EnSelect
            id="thp-dependents"
            label="Dependents on your NHI"
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
            options={["0", "1", "2", "3"].map((v) => ({ value: v, label: v === "0" ? "None" : v }))}
            hint="Each dependent adds one more employee share. More than three are charged as three."
          />
          <EnSelect
            id="thp-voluntary"
            label="Your voluntary pension contribution"
            value={statusInfo.pension ? voluntary : "0"}
            disabled={!statusInfo.pension}
            onChange={(e) => setVoluntary(e.target.value)}
            options={["0", "1", "2", "3", "4", "5", "6"].map((v) => ({ value: v, label: v === "0" ? "None" : `${v}%` }))}
            hint={statusInfo.pension ? "Optional, up to 6%. It is excluded from your taxable salary." : "Only available if you are covered by the labor pension scheme."}
          />
        </div>
      </Card>

      {result && (
        <Card>
          <div className="mb-6 border-b border-slate-100 pb-6 text-center">
            <p className="mb-1 text-sm text-slate-500">Estimated take-home pay per month</p>
            <p className="text-4xl font-extrabold text-brand-600 md:text-5xl" aria-live="polite">
              {ntd(result.netSalary)}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Monthly deductions</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 text-left font-medium text-slate-500">Item</th>
                  <th scope="col" className="py-2 text-right font-medium text-slate-500">Basis</th>
                  <th scope="col" className="py-2 text-right font-medium text-slate-500">You pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 text-slate-700">Gross salary</td>
                  <td className="py-2.5 text-right text-slate-500">—</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">{ntd(result.grossSalary)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">Labor insurance ({pct(result.laborInsuranceRate)} × 20%)</td>
                  <td className="py-2.5 text-right text-slate-500">{ntd(result.laborInsuranceBracket)}</td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">−{ntd(result.laborInsurance)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">National Health Insurance</td>
                  <td className="py-2.5 text-right text-slate-500">{ntd(result.nhiBracket)}</td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">−{ntd(result.nhi)}</td>
                </tr>
                {result.pensionVoluntary > 0 && (
                  <tr>
                    <td className="py-2.5 text-slate-700">Voluntary pension contribution</td>
                    <td className="py-2.5 text-right text-slate-500">—</td>
                    <td className="py-2.5 text-right font-semibold text-danger-600">−{ntd(result.pensionVoluntary)}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2.5 text-slate-700">Income tax</td>
                  <td className="py-2.5 text-right text-slate-500">
                    {result.incomeTaxMethod === "non-resident-6" ? "6%" : result.incomeTaxMethod === "non-resident-18" ? "18%" : "estimate"}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">−{ntd(result.incomeTax)}</td>
                </tr>
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">Take-home pay</td>
                  <td className="py-2.5 text-right text-slate-500">—</td>
                  <td className="py-2.5 text-right text-lg font-extrabold text-brand-600">{ntd(result.netSalary)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <dl className="mt-6 grid gap-3 rounded-[12px] bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Employer pension contribution to your account</dt>
              <dd className="font-bold text-slate-900">{result.pensionEmployer > 0 ? `${ntd(result.pensionEmployer)} a month` : "Not covered"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Your total cost to the employer</dt>
              <dd className="font-bold text-slate-900">{ntd(result.employerCost)} a month</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-6 text-slate-600">{taxNote}</p>
        </Card>
      )}
    </div>
  );
}
