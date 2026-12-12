"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { EnInput, EnSelect, ntd } from "@/components/en/fields";
import { calculateSeverance } from "@/lib/calculations/severance";

export function SeveranceCalculatorEn() {
  const [wage, setWage] = useState("40000");
  const [years, setYears] = useState("3");
  const [months, setMonths] = useState("0");
  const [system, setSystem] = useState<"new" | "old">("new");

  const result = useMemo(() => {
    const w = Number.parseFloat(wage);
    const y = Number.parseInt(years, 10);
    const m = Number.parseInt(months, 10);
    if (!(w > 0) || !(y >= 0) || !(m >= 0 && m < 12) || y + m === 0) return null;
    return calculateSeverance(system, w, y, m);
  }, [wage, years, months, system]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <EnInput id="sv-wage" label="Average monthly wage, last 6 months (NT$)" type="number" inputMode="numeric" min={0} value={wage} onChange={(e) => setWage(e.target.value)} hint="All wages paid in the six months before the last day, divided by six. Overtime pay counts." />
          <EnSelect
            id="sv-system"
            label="Which rule applies to you"
            value={system}
            onChange={(e) => setSystem(e.target.value as "new" | "old")}
            options={[
              { value: "new", label: "Covered by the labor pension account scheme (half a month per year, max 6)" },
              { value: "old", label: "Not covered, e.g. most migrant workers (one month per year)" },
            ]}
          />
          <EnInput id="sv-years" label="Full years of service" type="number" inputMode="numeric" min={0} value={years} onChange={(e) => setYears(e.target.value)} />
          <EnInput id="sv-months" label="Extra months (0–11)" type="number" inputMode="numeric" min={0} max={11} value={months} onChange={(e) => setMonths(e.target.value)} />
        </div>
      </Card>
      {result && (
        <Card>
          <div className="text-center">
            <p className="mb-1 text-sm text-slate-500">Estimated severance pay</p>
            <p className="text-4xl font-extrabold text-brand-600 md:text-5xl" aria-live="polite">{ntd(result.amount)}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {result.months.toFixed(2).replace(/\.?0+$/, "")} months of average wage for {result.yearsOfService.toFixed(2).replace(/\.?0+$/, "")} years of service
              {system === "new" && result.months >= 6 ? ", which is the six-month maximum" : ""}.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
