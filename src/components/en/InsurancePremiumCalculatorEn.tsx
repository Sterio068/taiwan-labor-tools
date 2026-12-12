"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd } from "@/components/en/fields";
import { calculateLaborInsurance } from "@/lib/calculations/labor-insurance";
import { calculateNhi } from "@/lib/calculations/nhi";
import { calculatePension } from "@/lib/calculations/pension";
import { WORKER_STATUS_OPTIONS, type WorkerStatus } from "@/components/en/TakeHomePayCalculator";

export function InsurancePremiumCalculatorEn() {
  const [salary, setSalary] = useState("36000");
  const [status, setStatus] = useState<WorkerStatus>("migrant");
  const info = WORKER_STATUS_OPTIONS.find((o) => o.value === status) ?? WORKER_STATUS_OPTIONS[0];

  const rows = useMemo(() => {
    const s = Number.parseFloat(salary);
    if (!(s > 0)) return null;
    const li = calculateLaborInsurance(s, { includeEmploymentInsurance: info.ei });
    const nhi = calculateNhi(s, 0);
    const pension = calculatePension(s, 0);
    return [
      { name: info.ei ? "Labor + employment insurance (12.5%)" : "Labor insurance, ordinary accidents (11.5%)", basis: li.bracket, you: li.workerShare, employer: li.employerShare },
      { name: "National Health Insurance (5.17%)", basis: nhi.bracket, you: nhi.workerShare, employer: nhi.employerShare },
      {
        name: info.pension ? "Labor pension account (employer 6%)" : "Labor pension account",
        basis: info.pension ? pension.bracket : 0,
        you: 0,
        employer: info.pension ? pension.employerContribution : 0,
      },
    ];
  }, [salary, info]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <EnInput id="ins-salary" label="Monthly salary (NT$)" type="number" inputMode="numeric" min={0} value={salary} onChange={(e) => setSalary(e.target.value)} />
          <EnSelect id="ins-status" label="Your situation" value={status} onChange={(e) => setStatus(e.target.value as WorkerStatus)} options={WORKER_STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))} />
        </div>
      </Card>
      {rows && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Monthly premiums by scheme</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 text-left font-medium text-slate-500">Scheme</th>
                  <th scope="col" className="py-2 text-right font-medium text-slate-500">Insured salary</th>
                  <th scope="col" className="py-2 text-right font-medium text-slate-500">You</th>
                  <th scope="col" className="py-2 text-right font-medium text-slate-500">Employer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="py-2.5 text-slate-700">{r.name}</td>
                    <td className="py-2.5 text-right text-slate-500">{r.basis ? ntd(r.basis) : "—"}</td>
                    <td className="py-2.5 text-right font-semibold text-slate-900">{ntd(r.you)}</td>
                    <td className="py-2.5 text-right font-semibold text-slate-900">{r.basis ? ntd(r.employer) : "Not covered"}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">Total per month</td>
                  <td />
                  <td className="py-2.5 text-right font-extrabold text-brand-600">{ntd(rows.reduce((a, r) => a + r.you, 0))}</td>
                  <td className="py-2.5 text-right font-extrabold text-slate-900">{ntd(rows.reduce((a, r) => a + r.employer, 0))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            The employer also pays occupational accident insurance, which costs you nothing and is not shown here.
          </p>
        </Card>
      )}
    </div>
  );
}
