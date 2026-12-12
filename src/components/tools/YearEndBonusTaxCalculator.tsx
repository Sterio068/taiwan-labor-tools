"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LABOR_CONSTANTS } from "@/data/constants";
import { formatMoney } from "@/lib/format";
import {
  calculateYearEndBonusWithholding,
  type YearEndBonusWithholdingResult,
} from "@/lib/calculations/year-end-bonus-tax";

const THRESHOLD_ROC_YEAR = LABOR_CONSTANTS.nonFixedSalaryWithholdingThresholdYear - 1911;

export function YearEndBonusTaxCalculator() {
  const [bonus, setBonus] = useState("");
  const [insuredAmount, setInsuredAmount] = useState("");
  const [previousBonuses, setPreviousBonuses] = useState("0");
  const [result, setResult] = useState<YearEndBonusWithholdingResult | null>(null);

  const handleCalculate = () => {
    const amount = Number(bonus);
    const insured = Number(insuredAmount);
    if (!amount || amount < 0 || !insured || insured < 0) return;
    setResult(
      calculateYearEndBonusWithholding({
        bonus: amount,
        nhiInsuredAmount: insured,
        previousBonusesThisYear: Number(previousBonuses) || 0,
      }),
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="這次發的年終獎金"
            type="number"
            placeholder="例：120000"
            suffix="元"
            value={bonus}
            onChange={(e) => setBonus(e.target.value)}
          />
          <Input
            label="發放當月健保投保金額"
            type="number"
            placeholder="例：45800"
            suffix="元"
            hint="薪資單上的健保投保金額"
            value={insuredAmount}
            onChange={(e) => setInsuredAmount(e.target.value)}
          />
          <Input
            label="同一年度已領的其他獎金"
            type="number"
            placeholder="例：0"
            suffix="元"
            hint="同一公司、同一年度發的三節或績效獎金"
            value={previousBonuses}
            onChange={(e) => setPreviousBonuses(e.target.value)}
          />
        </div>
        <p className="mt-4 text-xs text-slate-500">
          {`所得稅起扣點採財政部公告的 ${THRESHOLD_ROC_YEAR} 年度數字 ${formatMoney(LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold)} 元；新年度數字公告後會更新。`}
        </p>
        <div className="mt-6">
          <Button onClick={handleCalculate} size="lg" className="w-full md:w-auto">
            試算年終實際入帳
          </Button>
        </div>
      </Card>

      {result && (
        <Card>
          <div className="text-center mb-8 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-500 mb-1">年終實際入帳（試算）</p>
            <p className="text-4xl md:text-5xl font-extrabold text-brand-600">
              ${formatMoney(result.netBonus)}
            </p>
            <p className="text-sm text-slate-500 mt-2">
              {`共扣 $${formatMoney(result.totalDeductions)}（所得稅預扣 $${formatMoney(result.taxWithheld)}＋補充保費 $${formatMoney(result.nhi.premium)}）`}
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
                  <td className="py-2.5 text-slate-700">年終獎金</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">${formatMoney(result.bonus)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">
                    所得稅起扣點（{result.taxThresholdYear - 1911} 年度，財政部公告）
                  </td>
                  <td className="py-2.5 text-right text-slate-900">${formatMoney(result.taxThreshold)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">所得稅預扣 5%</td>
                  <td className="py-2.5 text-right text-slate-900">
                    {result.isTaxWithheld ? `$${formatMoney(result.taxWithheld)}` : "未達起扣點，免扣"}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">補充保費門檻（投保金額 × 4）</td>
                  <td className="py-2.5 text-right text-slate-900">${formatMoney(result.nhi.threshold)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">補充保費計費金額</td>
                  <td className="py-2.5 text-right text-slate-900">${formatMoney(result.nhi.base)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">二代健保補充保費 2.11%</td>
                  <td className="py-2.5 text-right text-slate-900">
                    {result.nhi.charged ? `$${formatMoney(result.nhi.premium)}` : "未超過門檻，免扣"}
                  </td>
                </tr>
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">實際入帳</td>
                  <td className="py-2.5 text-right font-extrabold text-brand-600 text-lg">
                    ${formatMoney(result.netBonus)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-[12px]">
            <p className="text-sm text-slate-500 mb-1">計算公式</p>
            <p className="text-sm font-mono text-slate-700">
              單次年終 ≥ 起扣點：預扣稅 = 年終 × 5%；補充保費 = min(年終, 年度累計獎金 − 投保金額 × 4) × 2.11%
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            5% 是預扣，不是最後稅額：隔年 5 月申報綜合所得稅時併入全年薪資計算，多退少補。起扣點依財政部每年公告的薪資所得扣繳稅額表；非居住者（未住滿 183 天）適用不同扣繳率，本試算不適用。
          </p>
        </Card>
      )}
    </div>
  );
}
