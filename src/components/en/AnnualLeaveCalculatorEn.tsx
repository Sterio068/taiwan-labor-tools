"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput } from "@/components/en/fields";
import { calculateAnnualLeave } from "@/lib/calculations/annual-leave";
import { calculateServiceYears } from "@/lib/calculations/service-years";

function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
}

function serviceLabel(years: number, months: number): string {
  const parts = [];
  if (years > 0) parts.push(`${years} year${years === 1 ? "" : "s"}`);
  if (months > 0 || years === 0) parts.push(`${months} month${months === 1 ? "" : "s"}`);
  return parts.join(" ");
}

export function AnnualLeaveCalculatorEn() {
  const [start, setStart] = useState("2024-03-01");
  const [asOf, setAsOf] = useState("");

  const result = useMemo(() => {
    const startDate = parseDate(start);
    if (!startDate) return null;
    const endDate = parseDate(asOf) ?? new Date();
    if (endDate < startDate) return null;
    const leave = calculateAnnualLeave(startDate, endDate);
    const service = calculateServiceYears(startDate, endDate);
    return { days: leave.days, service: serviceLabel(service.years, service.months), totalMonths: service.totalMonths };
  }, [start, asOf]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <EnInput id="al-start" label="First day with this employer" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          <EnInput id="al-asof" label="Count up to (leave blank for today)" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} />
        </div>
      </Card>
      {result && (
        <Card>
          <div className="text-center">
            <p className="mb-1 text-sm text-slate-500">Length of service: {result.service}</p>
            <p className="text-4xl font-extrabold text-brand-600 md:text-5xl" aria-live="polite">
              {result.days} day{result.days === 1 ? "" : "s"}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {result.totalMonths < 6
                ? "Paid annual leave starts after six months of continuous service."
                : "of paid annual leave for the current service year. Days you could not use because of the employer are paid out in cash."}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
