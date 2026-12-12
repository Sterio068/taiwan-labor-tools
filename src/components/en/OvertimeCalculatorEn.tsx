"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd } from "@/components/en/fields";
import { calculateOvertime, type OvertimeType } from "@/lib/calculations/overtime";

// The shared calculator labels its rows in Chinese; these are the English equivalents.
const ROW_LABELS: Record<string, string> = {
  "前 2 小時": "First 2 overtime hours (× 4/3)",
  "第 3 小時起": "Overtime hours 3–4 (× 5/3)",
  "休息日第 1–2 小時": "Rest day, hours 1–2 (extra × 4/3)",
  "休息日第 3–8 小時": "Rest day, hours 3–8 (extra × 5/3)",
  "休息日第 9–12 小時": "Rest day, hours 9–12 (extra × 8/3)",
  "國定假日 8 小時內：加給 1 日工資": "National holiday, up to 8 hours: one extra day's wage",
  "例假出勤：加給 1 日工資": "Regular day off, up to 8 hours: one extra day's wage",
  "第 9–12 小時（加倍發給）": "Hours 9–12 (× 2)",
  "第 9–10 小時": "Hours 9–10 (× 4/3)",
  "第 11–12 小時": "Hours 11–12 (× 5/3)",
};

const NOTES: Record<OvertimeType, string> = {
  weekday:
    "A workday is capped at 12 hours including overtime, so only the first 4 overtime hours are counted.",
  "rest-day":
    "Rest-day work is paid for the hours actually worked. Your monthly salary already covers the ordinary day's wage, so these amounts are paid on top.",
  holiday:
    "Working on a national holiday earns one extra day's wage for anything up to 8 hours, however short the shift.",
  "national-holiday":
    "Work on the regular day off is only allowed for natural disasters, emergencies or unexpected events, and the employer must give a day off afterwards.",
};

export function OvertimeCalculatorEn() {
  const [salary, setSalary] = useState("40000");
  const [hours, setHours] = useState("2");
  const [type, setType] = useState<OvertimeType>("weekday");

  const monthly = Number.parseFloat(salary);
  const h = Number.parseFloat(hours);
  const result = useMemo(() => {
    if (!(monthly > 0) || !(h > 0)) return null;
    return calculateOvertime(monthly, h, type);
  }, [monthly, h, type]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <EnInput id="ot-salary" label="Monthly salary (NT$)" type="number" inputMode="numeric" min={0} value={salary} onChange={(e) => setSalary(e.target.value)} />
          <EnInput id="ot-hours" label={type === "weekday" ? "Overtime hours that day" : "Hours worked that day"} type="number" inputMode="decimal" min={0} max={12} step={0.5} value={hours} onChange={(e) => setHours(e.target.value)} />
          <EnSelect
            id="ot-type"
            label="Type of day"
            value={type}
            onChange={(e) => setType(e.target.value as OvertimeType)}
            options={[
              { value: "weekday", label: "Normal workday (after 8 hours)" },
              { value: "rest-day", label: "Rest day" },
              { value: "holiday", label: "National holiday" },
              { value: "national-holiday", label: "Regular day off (emergencies only)" },
            ]}
          />
        </div>
      </Card>
      {result && (
        <Card>
          <div className="mb-6 border-b border-slate-100 pb-6 text-center">
            <p className="mb-1 text-sm text-slate-500">Overtime pay for the day</p>
            <p className="text-4xl font-extrabold text-brand-600 md:text-5xl" aria-live="polite">{ntd(result.overtimePay)}</p>
            <p className="mt-2 text-sm text-slate-500">Hourly base: {ntd(result.hourlyBase)} (monthly salary ÷ 240)</p>
          </div>
          <table className="w-full text-sm">
            <caption className="sr-only">Overtime breakdown</caption>
            <thead>
              <tr className="border-b border-slate-200">
                <th scope="col" className="py-2 text-left font-medium text-slate-500">Part</th>
                <th scope="col" className="py-2 text-right font-medium text-slate-500">Hours</th>
                <th scope="col" className="py-2 text-right font-medium text-slate-500">Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.breakdown.map((row) => (
                <tr key={row.label}>
                  <td className="py-2.5 text-slate-700">{ROW_LABELS[row.label] ?? row.label}</td>
                  <td className="py-2.5 text-right text-slate-500">{row.hours}</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">{ntd(row.pay)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm leading-6 text-slate-600">{NOTES[type]}</p>
        </Card>
      )}
    </div>
  );
}
