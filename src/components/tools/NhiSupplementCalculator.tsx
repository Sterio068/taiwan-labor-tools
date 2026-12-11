"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LABOR_CONSTANTS } from "@/data/constants";
import { formatMoney } from "@/lib/format";
import {
  calculateBonusSupplement,
  calculateSingleSupplement,
  NHI_SUPPLEMENT_INCOME_LABELS,
  type NhiSupplementIncomeType,
  type NhiSupplementResult,
} from "@/lib/calculations/nhi-supplement";

const RATE_LABEL = `${(LABOR_CONSTANTS.nhiSupplementRate * 100).toFixed(2)}%`;

const INCOME_OPTIONS = (Object.keys(NHI_SUPPLEMENT_INCOME_LABELS) as NhiSupplementIncomeType[]).map(
  (value) => ({ value, label: NHI_SUPPLEMENT_INCOME_LABELS[value] }),
);

const YEAR_OPTIONS = [
  {
    value: String(LABOR_CONSTANTS.year),
    label: `${LABOR_CONSTANTS.year} 年給付（起扣點 ${formatMoney(LABOR_CONSTANTS.minimumMonthlyWage)} 元）`,
  },
  {
    value: String(LABOR_CONSTANTS.previousYear),
    label: `${LABOR_CONSTANTS.previousYear} 年給付（起扣點 ${formatMoney(LABOR_CONSTANTS.previousMinimumMonthlyWage)} 元）`,
  },
];

function thresholdText(result: NhiSupplementResult): string {
  if (result.incomeType === "bonus") {
    return `投保金額 × 4 = ${formatMoney(result.threshold)} 元（全年累計）`;
  }
  return `單次給付 ${formatMoney(result.threshold)} 元`;
}

export function NhiSupplementCalculator() {
  const [incomeType, setIncomeType] = useState<NhiSupplementIncomeType>("bonus");
  const [payment, setPayment] = useState("");
  const [insuredAmount, setInsuredAmount] = useState("");
  const [previousBonuses, setPreviousBonuses] = useState("0");
  const [paymentYear, setPaymentYear] = useState(String(LABOR_CONSTANTS.year));
  const [result, setResult] = useState<NhiSupplementResult | null>(null);
  const [bonusDetail, setBonusDetail] = useState<ReturnType<typeof calculateBonusSupplement> | null>(null);

  const handleCalculate = () => {
    const amount = Number(payment);
    if (!amount || amount < 0) return;

    if (incomeType === "bonus") {
      const insured = Number(insuredAmount);
      if (!insured || insured < 0) return;
      const detail = calculateBonusSupplement({
        insuredAmount: insured,
        previousBonusesThisYear: Number(previousBonuses) || 0,
        payment: amount,
      });
      setBonusDetail(detail);
      setResult(detail);
      return;
    }

    setBonusDetail(null);
    setResult(calculateSingleSupplement(incomeType, amount, Number(paymentYear)));
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="所得類型"
            options={INCOME_OPTIONS}
            value={incomeType}
            onChange={(e) => {
              setIncomeType(e.target.value as NhiSupplementIncomeType);
              setResult(null);
              setBonusDetail(null);
            }}
          />
          <Input
            label={incomeType === "bonus" ? "本次獎金金額" : "本次給付金額"}
            type="number"
            placeholder="例：200000"
            suffix="元"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
          />
          {incomeType === "bonus" && (
            <>
              <Input
                label="給付當月健保投保金額"
                type="number"
                placeholder="例：45800"
                suffix="元"
                hint="薪資單或健保快易通 APP 可查；不確定可先用投保級距查詢"
                value={insuredAmount}
                onChange={(e) => setInsuredAmount(e.target.value)}
              />
              <Input
                label="今年同一公司已發的獎金"
                type="number"
                placeholder="例：0"
                suffix="元"
                hint="三節、績效、分紅等，不含本次；每年 1 月重新累計"
                value={previousBonuses}
                onChange={(e) => setPreviousBonuses(e.target.value)}
              />
            </>
          )}
          {incomeType === "part-time" && (
            <Select
              label="給付年度"
              options={YEAR_OPTIONS}
              value={paymentYear}
              onChange={(e) => setPaymentYear(e.target.value)}
            />
          )}
        </div>
        <div className="mt-6">
          <Button onClick={handleCalculate} size="lg" className="w-full md:w-auto">
            計算補充保費
          </Button>
        </div>
      </Card>

      {result && (
        <Card>
          <div className="text-center mb-8 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-500 mb-1">應扣補充保費</p>
            <p className="text-4xl md:text-5xl font-extrabold text-brand-600">
              ${formatMoney(result.premium)}
            </p>
            <p className="text-sm text-slate-500 mt-2">
              {result.charged
                ? `計費金額 ${formatMoney(result.base)} 元 × ${RATE_LABEL}`
                : "未達起扣門檻，不用扣補充保費"}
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
                  <td className="py-2.5 text-slate-700">所得類型</td>
                  <td className="py-2.5 text-right text-slate-900">
                    {NHI_SUPPLEMENT_INCOME_LABELS[result.incomeType]}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">本次給付</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    ${formatMoney(result.payment)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">起扣門檻</td>
                  <td className="py-2.5 text-right text-slate-900">{thresholdText(result)}</td>
                </tr>
                {bonusDetail && (
                  <>
                    <tr>
                      <td className="py-2.5 text-slate-700">今年累計獎金（含本次）</td>
                      <td className="py-2.5 text-right text-slate-900">
                        ${formatMoney(bonusDetail.cumulativeBonuses)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-700">累計超過門檻的部分</td>
                      <td className="py-2.5 text-right text-slate-900">
                        ${formatMoney(bonusDetail.excessOverThreshold)}
                      </td>
                    </tr>
                  </>
                )}
                <tr>
                  <td className="py-2.5 text-slate-700">計費金額</td>
                  <td className="py-2.5 text-right text-slate-900">
                    ${formatMoney(result.base)}
                    {result.capped ? "（單次上限 1,000 萬元）" : ""}
                  </td>
                </tr>
                <tr className="border-t-2 border-slate-200">
                  <td className="py-2.5 font-bold text-slate-900">補充保費（{RATE_LABEL}）</td>
                  <td className="py-2.5 text-right font-extrabold text-brand-600 text-lg">
                    ${formatMoney(result.premium)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-700">扣費後入帳</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    ${formatMoney(result.payment - result.premium)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-[12px]">
            <p className="text-sm text-slate-500 mb-1">計算公式</p>
            <p className="text-sm font-mono text-slate-700">
              {result.incomeType === "bonus"
                ? "計費金額 = min(本次獎金, 今年累計獎金 − 投保金額 × 4)；補充保費 = 計費金額 × 2.11%"
                : "單次給付達起扣點：補充保費 = 給付金額（上限 1,000 萬元）× 2.11%"}
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            試算以元為單位四捨五入。第二類被保險人（職業工會等）的薪資所得、以執行業務所得投保者的執行業務收入、已列入投保金額的股利，以及符合健保法第 100 條的經濟弱勢者，另有免扣規定；實際以扣費義務人申報與健保署核定為準。
          </p>
        </Card>
      )}
    </div>
  );
}
