"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd } from "@/components/en/fields";
import { calculateLaborInsurance } from "@/lib/calculations/labor-insurance";
import { calculateNhi } from "@/lib/calculations/nhi";
import { calculatePension } from "@/lib/calculations/pension";
import {
  PENSION_SYSTEM_OPTIONS,
  WORKER_STATUS_OPTIONS,
  resolveWorkerCoverage,
  type PensionSystem,
  type WorkerStatus,
} from "@/lib/calculations/foreign-coverage";

export function InsurancePremiumCalculatorEn() {
  const [salary, setSalary] = useState("36000");
  const [status, setStatus] = useState<WorkerStatus>("migrant");
  const [pensionSystem, setPensionSystem] = useState<PensionSystem>("new");
  const coverage = resolveWorkerCoverage(status, pensionSystem);
  const info = coverage.status;

  const rows = useMemo(() => {
    const s = Number.parseFloat(salary);
    if (!(s > 0)) return null;
    const li = calculateLaborInsurance(s, { includeEmploymentInsurance: coverage.employmentInsurance });
    const nhi = calculateNhi(s, 0);
    const pension = calculatePension(s, 0);
    return [
      { name: "Labor insurance, ordinary accidents (12%)", basis: li.bracket, you: li.labor.workerShare, employer: li.labor.employerShare },
      ...(li.employment ? [{ name: "Employment insurance (1%)", basis: li.employment.bracket, you: li.employment.workerShare, employer: li.employment.employerShare }] : []),
      { name: "National Health Insurance (5.17%)", basis: nhi.bracket, you: nhi.workerShare, employer: nhi.employerShare },
      {
        name: coverage.pensionAccount
          ? "Labor pension account (employer 6%)"
          : coverage.oldPensionSystem
            ? "Labor pension account (old system: no account)"
            : "Labor pension account",
        basis: coverage.pensionAccount ? pension.bracket : 0,
        you: 0,
        employer: coverage.pensionAccount ? pension.employerContribution : 0,
      },
    ];
  }, [salary, coverage.employmentInsurance, coverage.pensionAccount, coverage.oldPensionSystem]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">Full-month estimate for regular employees using brackets from 1 January 2027; earlier periods and special part-time brackets may differ.</p>
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <EnInput id="ins-salary" label="Monthly salary (NT$)" type="number" inputMode="numeric" min={0} value={salary} onChange={(e) => setSalary(e.target.value)} />
          <EnSelect id="ins-status" label="Your situation" value={status} onChange={(e) => setStatus(e.target.value as WorkerStatus)} options={WORKER_STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))} />
          {info.canKeepOldPension && (
            <EnSelect
              id="ins-pension-system"
              label="Your pension system"
              value={pensionSystem}
              onChange={(e) => setPensionSystem(e.target.value as PensionSystem)}
              options={PENSION_SYSTEM_OPTIONS}
              hint="Only professionals employed before 2026 who stayed with the same employer could keep the old system."
            />
          )}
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
            {coverage.oldPensionSystem &&
              " Under the old pension system the employer funds a separate retirement reserve instead of a personal account; that reserve is not shown."}
          </p>
        </Card>
      )}
    </div>
  );
}
