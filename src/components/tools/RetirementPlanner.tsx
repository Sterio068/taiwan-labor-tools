"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PENSION_MONTHLY_MIN_YEARS, projectPension } from "@/lib/calculations/pension";
import { calculateLaborInsuranceOldAge, estimateBirthRocYear, parseWholeYears, statutoryClaimAge } from "@/lib/calculations/labor-insurance-old-age";
import { findLaborInsuranceBracket } from "@/lib/calculations/bracket-lookup";
import { formatMoney } from "@/lib/format";

interface RetirementResult {
  laborInsuranceBracket: number;
  laborInsuranceYears: number;
  laborInsuranceAnnuity: number;
  statutoryAge: number;
  adjustmentRate: number;
  statutoryAgeUncertain: boolean;
  assumesContinuousAfter60: boolean;
  pensionYears: number;
  laborInsuranceLumpSum: number | null;
  laborInsuranceLegacyLumpSum: number | null;
  pensionMonthly: number;
  pensionBalance: number;
  pensionTotalContribution: number;
  combinedMonthly: number;
  replacementRate: number;
  retireAge: number;
}

export function RetirementPlanner() {
  const [currentAge, setCurrentAge] = useState("");
  const [salary, setSalary] = useState("");
  const [insuranceYears, setInsuranceYears] = useState("");
  const [yearsAfter60, setYearsAfter60] = useState("");
  const [voluntaryRate, setVoluntaryRate] = useState("0");
  const [retireAge, setRetireAge] = useState("65");
  const [result, setResult] = useState<RetirementResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    const age = parseInt(currentAge);
    const sal = parseInt(salary);
    const rAge = parseInt(retireAge);

    // 先清掉上一次的結果，驗證沒過時才不會留著舊數字
    setResult(null);

    if (!age || age < 18 || age > 70) {
      setError("年齡須介於 18 至 70 歲之間");
      return;
    }
    if (!sal || sal <= 0) {
      setError("月薪須大於 0");
      return;
    }
    if (!rAge || rAge <= age) {
      setError("退休年齡須大於目前年齡");
      return;
    }

    setError("");

    const defaultYears = Math.max(0, age - 25);
    // 留空才用預設估算；填 0 就是 0 年
    const liYears = insuranceYears.trim() === "" ? defaultYears : parseWholeYears(insuranceYears);
    if (liYears === null) {
      setError("投保年資請填 0 以上的整數年，未滿 1 年的部分不用填");
      return;
    }
    // 滿 60 歲後曾中斷加保的人，實際年資會比年齡推算的少
    const askAfter60 = age > 60 && yearsAfter60.trim() !== "";
    const after60Now = askAfter60 ? parseWholeYears(yearsAfter60) : undefined;
    if (after60Now === null || (after60Now !== undefined && after60Now > Math.min(liYears, age - 60))) {
      setError(`60 歲後已加保年資請填 0 到 ${Math.min(liYears, age - 60)} 的整數年`);
      return;
    }
    const volRate = parseFloat(voluntaryRate) / 100;

    // 勞保投保級距
    const liBracket = findLaborInsuranceBracket(sal);

    // 勞保老年給付：年資滿 15 年領年金，未滿 15 年領一次金
    const totalLiYears = liYears + (rAge - age);
    // 用目前年齡推算出生年次，決定法定請領年齡；民國 46 到 51 年次附近可能差 1 歲
    const birthRocYear = estimateBirthRocYear(age, new Date());
    const statutoryAge = statutoryClaimAge(birthRocYear);
    const oldAge = calculateLaborInsuranceOldAge(
      liBracket,
      totalLiYears,
      rAge,
      statutoryAge,
      after60Now === undefined ? undefined : after60Now + (rAge - age),
    );
    const laborInsuranceAnnuity = oldAge.annuity;

    // 勞退新制月退
    const pension = projectPension(sal, age, rAge, 0.03, volRate);

    // 合計每月退休收入
    const combinedMonthly = laborInsuranceAnnuity + pension.monthlyPension;

    // 所得替代率
    const replacementRate = sal > 0 ? (combinedMonthly / sal) * 100 : 0;

    setResult({
      laborInsuranceBracket: liBracket,
      laborInsuranceYears: totalLiYears,
      laborInsuranceAnnuity,
      statutoryAge,
      adjustmentRate: oldAge.adjustmentRate,
      statutoryAgeUncertain: statutoryClaimAge(birthRocYear - 1) !== statutoryAge,
      assumesContinuousAfter60: age > 60 && after60Now === undefined,
      pensionYears: pension.years,
      laborInsuranceLumpSum: oldAge.lumpSum,
      laborInsuranceLegacyLumpSum: oldAge.legacyLumpSum,
      pensionMonthly: pension.monthlyPension,
      pensionBalance: pension.estimatedBalance,
      pensionTotalContribution: pension.totalContribution,
      combinedMonthly,
      replacementRate,
      retireAge: rAge,
    });
  };

  const getGapColor = (rate: number) => {
    if (rate >= 70) return "text-accent-600";
    if (rate >= 50) return "text-warning-600";
    return "text-danger-600";
  };

  const getGapLabel = (rate: number) => {
    if (rate >= 70) return "退休準備充足";
    if (rate >= 50) return "退休準備尚可，建議增加自提";
    return "退休準備不足，建議提高自提並規劃其他儲蓄";
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="目前年齡"
            type="number"
            placeholder="例：35"
            suffix="歲"
            value={currentAge}
            onChange={(e) => setCurrentAge(e.target.value)}
            min="20"
            max="70"
          />
          <Input
            label="目前月薪"
            type="number"
            placeholder="例：45000"
            suffix="元"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
          <Input
            label="勞保投保年資"
            type="number"
            placeholder={
              currentAge
                ? `預設 ${Math.max(0, parseInt(currentAge) - 25)} 年`
                : "例：10"
            }
            suffix="年"
            value={insuranceYears}
            onChange={(e) => setInsuranceYears(e.target.value)}
            min="0"
            step="1"
            hint="只填整年，留空則以（目前年齡 - 25）估算"
          />
          {parseInt(currentAge) > 60 && (
            <Input
              label="60 歲後已加保年資（選填）"
              type="number"
              placeholder="例：1"
              suffix="年"
              value={yearsAfter60}
              onChange={(e) => setYearsAfter60(e.target.value)}
              min="0"
              step="1"
              hint="60 歲後曾中斷加保才需要填，只填整年；留空則假設 60 歲後都持續加保"
            />
          )}
          <Select
            label="勞退自提比例"
            options={[
              { value: "0", label: "0%（不自提）" },
              { value: "1", label: "1%" },
              { value: "2", label: "2%" },
              { value: "3", label: "3%" },
              { value: "4", label: "4%" },
              { value: "5", label: "5%" },
              { value: "6", label: "6%（上限）" },
            ]}
            value={voluntaryRate}
            onChange={(e) => setVoluntaryRate(e.target.value)}
          />
          <Select
            label="預計退休年齡"
            options={Array.from({ length: 11 }, (_, i) => ({
              value: String(60 + i),
              label: `${60 + i} 歲`,
            }))}
            value={retireAge}
            onChange={(e) => setRetireAge(e.target.value)}
          />
        </div>
        <div className="mt-6">
          <Button
            onClick={handleCalculate}
            size="lg"
            className="w-full md:w-auto"
          >
            試算退休收入
          </Button>
        </div>
      </Card>

      {error && (
        <div className="p-3 bg-danger-50 border border-danger-500/30 rounded-[10px] text-sm text-danger-600">{error}</div>
      )}

      {result && (
        <>
          <Card>
            <div className="text-center mb-8 pb-6 border-b border-slate-100">
              <p className="text-sm text-slate-500 mb-1">
                預估每月退休收入（{result.retireAge} 歲退休）
              </p>
              <p className="text-4xl md:text-5xl font-extrabold text-brand-600">
                ${formatMoney(result.combinedMonthly)}
              </p>
              <p className={`mt-2 text-sm font-semibold ${getGapColor(result.replacementRate)}`}>
                所得替代率 {result.replacementRate.toFixed(1)}% &mdash;{" "}
                {getGapLabel(result.replacementRate)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-brand-500" />
                  勞保老年給付
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">投保級距</span>
                    <span className="font-semibold text-slate-900">
                      ${formatMoney(result.laborInsuranceBracket)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">投保年資</span>
                    <span className="font-semibold text-slate-900">
                      {result.laborInsuranceYears} 年
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">
                      月領年金
                      <span className="text-xs text-slate-400 ml-1">
                        (級距 x 年資 x 1.55%)
                      </span>
                    </span>
                    <span className="font-extrabold text-brand-600">
                      {result.laborInsuranceLumpSum === null
                        ? `$${formatMoney(result.laborInsuranceAnnuity)}/月`
                        : "勞保年資未滿 15 年"}
                    </span>
                  </div>
                  {result.adjustmentRate !== 0 && (
                    <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
                      {result.adjustmentRate < 0
                        ? `法定請領年齡 ${result.statutoryAge} 歲，提前請領每年減給 4%，已減 ${Math.round(-result.adjustmentRate * 100)}%。減給比例領了之後不會再變更，也可以等到法定年齡再領。`
                        : `法定請領年齡 ${result.statutoryAge} 歲，從年齡和 15 年年資都符合後起算，延後請領每年增給 4%，最多 20%，已加 ${Math.round(result.adjustmentRate * 100)}%。`}
                    </p>
                  )}
                  {result.laborInsuranceLumpSum === null && result.retireAge > result.statutoryAge && (
                    <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
                      延後請領的加給比例假設你持續加保；曾中斷加保的人，實際加給可能較高，請以勞保局核定為準。
                    </p>
                  )}
                  {result.statutoryAgeUncertain && (
                    <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
                      法定請領年齡是用目前年齡推算出生年次；今年生日還沒到的人可能差 1 歲，金額約差 4%，請以勞保局核定為準。
                    </p>
                  )}
                  {result.laborInsuranceLumpSum !== null && (
                    <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
                      勞保年資未滿 15 年，但加上國民年金年資滿 15 年的人，65 歲時可以請領勞保老年年金。本工具沒有納入國保年資併計。
                    </p>
                  )}
                  {result.assumesContinuousAfter60 && (
                    <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
                      下面的一次領金額假設 60 歲後都持續加保；曾中斷的人請填「60 歲後已加保年資」再試算。
                    </p>
                  )}
                  <div className="flex justify-between py-2">
                    <span className="text-slate-500">
                      {result.laborInsuranceLumpSum === null ? "一次請領老年給付" : "老年一次金"}
                      <span className="text-xs text-slate-400 ml-1">
                        {result.laborInsuranceLumpSum === null
                          ? "(限 2009 年前已有勞保年資者)"
                          : "(級距 x 年資，60 歲後最多計 5 年)"}
                      </span>
                    </span>
                    <span className="font-semibold text-slate-700">
                      ${formatMoney(result.laborInsuranceLumpSum ?? result.laborInsuranceLegacyLumpSum ?? 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-accent-500" />
                  勞退新制個人專戶
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">累積提繳</span>
                    <span className="font-semibold text-slate-900">
                      ${formatMoney(result.pensionTotalContribution)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">
                      帳戶預估餘額
                      <span className="text-xs text-slate-400 ml-1">
                        (年化報酬 3%)
                      </span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${formatMoney(result.pensionBalance)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-500">
                      每月分攤估算
                      <span className="text-xs text-slate-400 ml-1">
                        (餘額 / 288 個月)
                      </span>
                    </span>
                    <span className="font-extrabold text-accent-600">
                      ${formatMoney(result.pensionMonthly)}/月
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {result.pensionYears < PENSION_MONTHLY_MIN_YEARS
                      ? `提繳年資滿 15 年才能選月退休金。從現在到退休只有 ${result.pensionYears} 年，加上過去已提繳的年資仍未滿 15 年時，只能一次領，這裡是把餘額自行分攤到每月的估算。`
                      : "提繳年資滿 15 年，可以選月退休金或一次領；實際月退金額依勞保局公告的平均餘命與利率計算。"}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-bold text-slate-900 mb-4">
              所得替代率分析
            </h3>
            <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden mb-3">
              <div
                className={`absolute left-0 top-0 h-full rounded-full transition-all ${
                  result.replacementRate >= 70
                    ? "bg-accent-500"
                    : result.replacementRate >= 50
                    ? "bg-warning-400"
                    : "bg-danger-400"
                }`}
                style={{
                  width: `${Math.min(100, result.replacementRate)}%`,
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mb-4">
              <span>0%</span>
              <span className="text-danger-500 font-semibold">50% 基本</span>
              <span className="text-accent-500 font-semibold">70% 舒適</span>
              <span>100%</span>
            </div>
            <div className="bg-slate-50 rounded-[10px] p-4">
              <p className="text-sm text-slate-700">
                目前月薪 ${formatMoney(parseInt(salary))}，預估退休後每月收入 $
                {formatMoney(result.combinedMonthly)}，所得替代率為{" "}
                <span className={`font-bold ${getGapColor(result.replacementRate)}`}>
                  {result.replacementRate.toFixed(1)}%
                </span>
                。一般建議退休所得替代率至少達到 70% 以維持基本生活品質。
                {result.replacementRate < 70 && (
                  <span className="block mt-2">
                    每月缺口約 ${formatMoney(Math.round(parseInt(salary) * 0.7 - result.combinedMonthly))}
                    ，建議提高勞退自提比例或規劃其他退休儲蓄方案。
                  </span>
                )}
              </p>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
