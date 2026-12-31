"use client";

import { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { ResultActions } from "@/components/tools/ResultActions";
import { ResultNextSteps } from "@/components/tools/ResultNextSteps";
import { calculateSalaryBreakdown, type SalaryBreakdownResult } from "@/lib/calculations/salary-breakdown";
import { trackEvent } from "@/lib/analytics";
import { formatMoney } from "@/lib/format";

const SALARY_PRESETS = [
  { id: "minimum_wage", label: "最低工資", salary: "30900", dependents: "0", pensionRate: "0" },
  { id: "monthly_35000", label: "月薪 35000", salary: "35000", dependents: "0", pensionRate: "0" },
  { id: "monthly_50000", label: "月薪 50000", salary: "50000", dependents: "0", pensionRate: "0" },
  { id: "voluntary_pension_6", label: "自提 6%", salary: "45000", dependents: "0", pensionRate: "6" },
];

function parseInitialParams(params: URLSearchParams): {
  salary: string;
  dependents: string;
  pensionRate: string;
} {
  const mRaw = params.get("m");
  const dRaw = params.get("d");
  const sRaw = params.get("s");

  const m = mRaw ? parseInt(mRaw, 10) : NaN;
  const d = dRaw ? parseInt(dRaw, 10) : NaN;
  const s = sRaw ? parseInt(sRaw, 10) : NaN;

  return {
    salary: !isNaN(m) && m > 0 ? String(m) : "",
    dependents: !isNaN(d) && d >= 0 && d <= 3 ? String(d) : "0",
    pensionRate: !isNaN(s) && s >= 0 && s <= 6 ? String(s) : "0",
  };
}

function SalaryCalculatorInner() {
  const searchParams = useSearchParams();
  const initial = parseInitialParams(searchParams);

  const [salary, setSalary] = useState(initial.salary);
  const [dependents, setDependents] = useState(initial.dependents);
  const [pensionRate, setPensionRate] = useState(initial.pensionRate);

  // 頁面下方對照表的連結會改網址參數（?m=45000），這裡跟著帶入新的月薪。
  // 自己寫回網址的值和目前輸入相同，不會重設輸入框。
  const paramsKey = `${initial.salary}|${initial.dependents}|${initial.pensionRate}`;
  const [appliedParamsKey, setAppliedParamsKey] = useState(paramsKey);
  if (paramsKey !== appliedParamsKey) {
    setAppliedParamsKey(paramsKey);
    const sameNumber = (a: string, b: string) => (parseInt(a, 10) || 0) === (parseInt(b, 10) || 0);
    if (initial.salary && !sameNumber(initial.salary, salary)) setSalary(initial.salary);
    if (initial.salary && !sameNumber(initial.dependents, dependents)) setDependents(initial.dependents);
    if (initial.salary && !sameNumber(initial.pensionRate, pensionRate)) setPensionRate(initial.pensionRate);
  }

  // 輸入即時試算：不用再按按鈕，數字一改就更新實領金額
  const result = useMemo<SalaryBreakdownResult | null>(() => {
    const s = parseInt(salary, 10);
    if (!(s > 0)) return null;
    return calculateSalaryBreakdown(s, parseInt(dependents, 10), parseFloat(pensionRate) / 100);
  }, [salary, dependents, pensionRate]);

  // 把這次的輸入寫進網址（m=月薪、d=眷屬、s=自提%），分享或複製連結時對方會看到同一份試算
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (result) {
      url.searchParams.set("m", String(result.grossSalary));
      url.searchParams.set("d", dependents);
      url.searchParams.set("s", pensionRate);
    } else {
      url.searchParams.delete("m");
      url.searchParams.delete("d");
      url.searchParams.delete("s");
    }
    // 傳 null（不帶 Next.js 內部的 history 狀態），Next 的路由才會同步 useSearchParams；
    // 否則手動改月薪後，再點對照表同一個月薪不會帶入。
    window.history.replaceState(null, "", url.toString());
  }, [result, dependents, pensionRate]);

  // 分析事件：第一次有結果算「開始」，輸入停下來 1 秒後算一次「完成」
  const startedRef = useRef(false);
  useEffect(() => {
    if (!result) return;
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("tool_started", { tool_id: "salary" });
    }
    const timer = window.setTimeout(() => {
      trackEvent("tool_completed", {
        tool_id: "salary",
        has_dependents: dependents !== "0",
        has_voluntary_pension: pensionRate !== "0",
      });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [result, dependents, pensionRate]);

  const applyPreset = (preset: typeof SALARY_PRESETS[number]) => {
    setSalary(preset.salary);
    setDependents(preset.dependents);
    setPensionRate(preset.pensionRate);
    trackEvent("tool_preset_applied", {
      tool_id: "salary",
      preset_id: preset.id,
    });
  };

  return (
    <div id="salary-calculator" className="scroll-mt-24 space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="每月薪資（稅前）"
            type="number"
            placeholder="例：45000"
            suffix="元"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
          <Select
            label="健保眷屬人數"
            options={[
              { value: "0", label: "0 人" },
              { value: "1", label: "1 人" },
              { value: "2", label: "2 人" },
              { value: "3", label: "3 人" },
            ]}
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
          />
          <Select
            label="勞退自提比例"
            options={[
              { value: "0", label: "不自提" },
              { value: "1", label: "1%" },
              { value: "2", label: "2%" },
              { value: "3", label: "3%" },
              { value: "4", label: "4%" },
              { value: "5", label: "5%" },
              { value: "6", label: "6%" },
            ]}
            value={pensionRate}
            onChange={(e) => setPensionRate(e.target.value)}
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-bold text-slate-600">常用情境</span>
          {SALARY_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="min-h-9 rounded-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-200"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">一般全時受僱、同時參加勞保及就保的整月估算；部分工時級距另有規定。</p>
        <p className="mt-5 text-sm text-slate-500" aria-live="polite">
          {result ? "結果已依你的輸入即時更新。" : "輸入月薪後，下方會即時顯示實領金額與扣款明細。"}
        </p>
      </Card>

      {result && (
        <Card>
          {/* 大數字：實領薪資 */}
          <div className="text-center mb-8 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-500 mb-1">每月實領</p>
            <p className="text-4xl md:text-5xl font-extrabold text-brand-600">
              ${formatMoney(result.netSalary)}
            </p>
          </div>

          {/* 明細表 */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-2 text-slate-500 font-medium">項目</th>
                  <th className="text-right py-2 text-slate-500 font-medium">投保級距</th>
                  <th className="text-right py-2 text-slate-500 font-medium">自付額</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 text-slate-700">月薪（稅前）</td>
                  <td className="py-2.5 text-right text-slate-500">—</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    ${formatMoney(result.grossSalary)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">勞保自付（普通事故）</td>
                  <td className="py-2.5 text-right text-slate-500">
                    ${formatMoney(result.laborInsuranceBracket)}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">
                    -${formatMoney(result.laborInsuranceOrdinary)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">就保自付</td>
                  <td className="py-2.5 text-right text-slate-500">${formatMoney(result.employmentInsuranceBracket)}</td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">-${formatMoney(result.employmentInsurance)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">
                    健保自付{result.nhiDependents > 0 ? `（含 ${result.nhiDependents} 眷屬）` : ""}
                  </td>
                  <td className="py-2.5 text-right text-slate-500">
                    ${formatMoney(result.nhiBracket)}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-danger-600">
                    -${formatMoney(result.nhi)}
                  </td>
                </tr>
                {result.pensionWorker > 0 && (
                  <tr>
                    <td className="py-2.5 text-slate-700">勞退自提</td>
                    <td className="py-2.5 text-right text-slate-500">
                      ${formatMoney(result.pensionBracket)}
                    </td>
                    <td className="py-2.5 text-right font-semibold text-danger-600">
                      -${formatMoney(result.pensionWorker)}
                    </td>
                  </tr>
                )}
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">每月實領</td>
                  <td className="py-2.5 text-right text-slate-500">—</td>
                  <td className="py-2.5 text-right font-extrabold text-brand-600 text-lg">
                    ${formatMoney(result.netSalary)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 雇主成本 */}
          <div className="mt-6 p-4 bg-slate-50 rounded-[12px]">
            <p className="text-sm text-slate-500 mb-2">雇主每月總成本</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                ${formatMoney(result.employerCost)}
              </span>
              <span className="text-sm text-slate-500">
                （含勞保及就保雇主 + 健保雇主 + 勞退 6% 提繳 ${formatMoney(result.pensionEmployer)}）
              </span>
            </div>
          </div>

          <ResultNextSteps
            toolId="salary"
            steps={[
              {
                label: "核對薪資單檢查表",
                href: "/checklists#salary-slip",
                description: "對照勞保、健保、勞退自提與加班費欄位，避免錯扣或低報。",
              },
              {
                label: "查投保級距",
                href: "/tools/insurance-bracket",
                description: "把稅前月薪與勞健保級距比對，確認薪資單扣款合理。",
              },
              {
                label: "了解勞退 6%",
                href: "/articles/pension-voluntary",
                description: "雇主提繳 6% 不得從薪水扣除，自提才會影響實領。",
              },
            ]}
          />

          <ResultActions
            toolId="salary"
            shareTitle="薪資明細試算摘要"
            download={{
              filename: `薪資明細-${result.grossSalary}.csv`,
              rows: [
                ["項目", "投保級距", "金額（元）"],
                ["月薪（稅前）", "", String(result.grossSalary)],
                ["勞保自付（普通事故）", String(result.laborInsuranceBracket), String(-result.laborInsuranceOrdinary)],
                ["就保自付", String(result.employmentInsuranceBracket), String(-result.employmentInsurance)],
                [
                  result.nhiDependents > 0 ? `健保自付（含 ${result.nhiDependents} 眷屬）` : "健保自付",
                  String(result.nhiBracket),
                  String(-result.nhi),
                ],
                ...(result.pensionWorker > 0
                  ? [["勞退自提", String(result.pensionBracket), String(-result.pensionWorker)]]
                  : []),
                ["每月實領", "", String(result.netSalary)],
                ["雇主每月總成本", "", String(result.employerCost)],
                ["雇主勞退 6% 提繳", String(result.pensionBracket), String(result.pensionEmployer)],
              ],
            }}
            summary={[
              "薪資明細試算",
              `月薪: $${formatMoney(result.grossSalary)}`,
              `勞保: -$${formatMoney(result.laborInsuranceOrdinary)}`,
              `就保: -$${formatMoney(result.employmentInsurance)}`,
              `健保: -$${formatMoney(result.nhi)}`,
              `實領: $${formatMoney(result.netSalary)}`,
              `雇主成本: $${formatMoney(result.employerCost)}`,
            ].join("\n")}
          />
        </Card>
      )}
    </div>
  );
}

export function SalaryCalculator() {
  return (
    <Suspense>
      <SalaryCalculatorInner />
    </Suspense>
  );
}
