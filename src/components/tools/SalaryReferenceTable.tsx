import Link from "next/link";
import { LABOR_CONSTANTS } from "@/data/constants";
import { calculateSalaryBreakdown } from "@/lib/calculations/salary-breakdown";
import { formatMoney } from "@/lib/format";

/** 常見月薪：基本工資加上幾個整數月薪，涵蓋勞保投保上限前後 */
export const SALARY_REFERENCE_AMOUNTS = [
  LABOR_CONSTANTS.minimumMonthlyWage,
  35_000,
  40_000,
  45_000,
  50_000,
  60_000,
  80_000,
  100_000,
] as const;

/**
 * 常見月薪實領對照表（伺服器端用計算機同一套公式算好）。
 * 讓搜尋與 AI 摘要引用時有可對照的數字，點月薪可直接帶入上方計算機。
 */
export function SalaryReferenceTable() {
  const { year } = LABOR_CONSTANTS;
  const rows = SALARY_REFERENCE_AMOUNTS.map((amount) => calculateSalaryBreakdown(amount, 0, 0));
  return (
    <section className="mt-8" aria-labelledby="salary-reference-heading">
      <h2 id="salary-reference-heading" className="text-xl font-extrabold text-slate-900">
        {year} 年常見月薪實領對照表
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        依 {year} 年 1 月 1 日起的投保級距與費率計算，條件是無健保眷屬、不自提勞退、未扣所得稅。點月薪可把數字帶入上方計算機，再改成你的眷屬人數與自提比例。
      </p>
      <div className="mt-4 overflow-x-auto rounded-[12px] border border-slate-200 bg-surface">
        <table className="w-full min-w-[560px] text-sm">
          <caption className="sr-only">{year} 年常見月薪的勞保、健保自付額、實領金額與雇主成本</caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th scope="col" className="px-3 py-2.5 text-left font-semibold text-slate-600">月薪</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold text-slate-600">勞保＋就保自付</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold text-slate-600">健保自付</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold text-slate-600">每月實領</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold text-slate-600">雇主成本</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.grossSalary}>
                <th scope="row" className="px-3 py-2.5 text-left font-semibold">
                  <Link
                    href={`/tools/salary?m=${row.grossSalary}&d=0&s=0#salary-calculator`}
                    scroll={false}
                    data-track="salary_reference_row_clicked"
                    data-track-label={String(row.grossSalary)}
                    className="text-brand-700 underline-offset-2 hover:underline"
                  >
                    ${formatMoney(row.grossSalary)}
                    {row.grossSalary === LABOR_CONSTANTS.minimumMonthlyWage ? "（基本工資）" : ""}
                  </Link>
                </th>
                <td className="px-3 py-2.5 text-right tabular-nums text-slate-700">-${formatMoney(row.laborInsurance)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums text-slate-700">-${formatMoney(row.nhi)}</td>
                <td className="px-3 py-2.5 text-right font-bold tabular-nums text-slate-900">${formatMoney(row.netSalary)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums text-slate-700">${formatMoney(row.employerCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-5 text-slate-500">
        月薪 {formatMoney(LABOR_CONSTANTS.laborInsuranceBrackets[LABOR_CONSTANTS.laborInsuranceBrackets.length - 1])} 元以上普通勞保已達投保上限；就保仍依級距增加至 50,600 元，健保依自身級距繼續上升。
      </p>
    </section>
  );
}
