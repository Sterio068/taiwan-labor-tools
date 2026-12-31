"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatMoney } from "@/lib/format";
import { findEmploymentInsuranceBracket } from "@/lib/calculations/bracket-lookup";
import {
  calculateUnemploymentBenefit,
  EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY,
  type UnemploymentBenefitResult,
} from "@/lib/calculations/unemployment";

type SalaryMode = "insured" | "wage";

export function UnemploymentBenefitCalculator() {
  const [mode, setMode] = useState<SalaryMode>("insured");
  const [salary, setSalary] = useState("");
  const [age, setAge] = useState("");
  const [disability, setDisability] = useState("no");
  const [dependents, setDependents] = useState("0");
  const [result, setResult] = useState<UnemploymentBenefitResult | null>(null);

  const handleCalculate = () => {
    const amount = Number(salary);
    const ageValue = Number(age);
    if (!amount || amount < 0 || !ageValue || ageValue < 15) return;
    const averageInsuredSalary = mode === "wage" ? findEmploymentInsuranceBracket(amount) : amount;
    setResult(
      calculateUnemploymentBenefit({
        averageInsuredSalary,
        ageAtSeparation: ageValue,
        hasDisabilityCertificate: disability === "yes",
        dependents: Number(dependents),
      }),
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="薪資資料"
            options={[
              { value: "insured", label: "我知道離職前 6 個月平均月投保薪資" },
              { value: "wage", label: "只知道月薪（依 2027 年就保級距估算）" },
            ]}
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as SalaryMode);
              setResult(null);
            }}
          />
          <Input
            label={mode === "insured" ? "平均月投保薪資" : "離職前月薪"}
            type="number"
            placeholder={mode === "insured" ? "例：40100" : "例：40000"}
            suffix="元"
            hint={
              mode === "insured"
                ? "最近 6 個月實際就保月投保薪資合計 ÷ 6（跨年不重算舊月份），可在勞保局 e 化服務查詢"
                : "假設 6 個月均適用 2027 年就保級距、月薪相同且覈實投保。跨年或薪資變動請改用實際平均。"
            }
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
          <Input
            label="退保時年齡"
            type="number"
            placeholder="例：38"
            suffix="歲"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <Select
            label="領有身心障礙證明"
            options={[
              { value: "no", label: "否" },
              { value: "yes", label: "是" },
            ]}
            value={disability}
            onChange={(e) => setDisability(e.target.value)}
          />
          <Select
            label="無工作收入的受扶養眷屬"
            hint="父母、配偶、未成年子女或身障子女，且沒有工作收入"
            options={[
              { value: "0", label: "0 人" },
              { value: "1", label: "1 人（加給 10%）" },
              { value: "2", label: "2 人以上（加給 20%，上限）" },
            ]}
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
          />
        </div>
        <div className="mt-6">
          <Button onClick={handleCalculate} size="lg" className="w-full md:w-auto">
            試算失業給付
          </Button>
        </div>
      </Card>

      {result && (
        <Card>
          <div className="text-center mb-8 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-500 mb-1">每月失業給付（試算）</p>
            <p className="text-4xl md:text-5xl font-extrabold text-brand-600">
              ${formatMoney(result.monthlyBenefit)}
            </p>
            <p className="text-sm text-slate-500 mt-2">
              最長 {result.maxMonths} 個月，合計最多 ${formatMoney(result.maxTotal)}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-2 text-slate-500 font-medium">項目</th>
                  <th className="text-right py-2 text-slate-500 font-medium">金額 / 說明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 text-slate-700">平均月投保薪資</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    ${formatMoney(result.cappedAverage)}
                    {result.isCapped
                      ? `（上限 ${formatMoney(EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY)} 元）`
                      : ""}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">基本給付 60%</td>
                  <td className="py-2.5 text-right text-slate-900">${formatMoney(result.baseMonthly)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">眷屬加給（{result.countedDependents} 人 × 10%）</td>
                  <td className="py-2.5 text-right text-slate-900">${formatMoney(result.dependentAllowance)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">合計給付比例</td>
                  <td className="py-2.5 text-right text-slate-900">{result.ratePercent}%</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">最長請領月數</td>
                  <td className="py-2.5 text-right text-slate-900">
                    {result.maxMonths} 個月{result.isExtended ? "（45 歲以上或領有身心障礙證明）" : ""}
                  </td>
                </tr>
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">最多可領合計</td>
                  <td className="py-2.5 text-right font-extrabold text-brand-600 text-lg">
                    ${formatMoney(result.maxTotal)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-[12px]">
            <p className="text-sm text-slate-500 mb-1">計算公式</p>
            <p className="text-sm font-mono text-slate-700">
              每月給付 = 平均月投保薪資 × (60% + 眷屬人數 × 10%，最多 80%)
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            須為非自願離職、離職退保前 3 年內就保年資滿 1 年，並向公立就業服務機構辦理求職登記。實際資格、金額與月數以勞動部勞動力發展署及勞保局核定為準；在請領期間另有工作收入、領滿後 2 年內再次請領等情形，金額或月數會不同。
          </p>
        </Card>
      )}
    </div>
  );
}
