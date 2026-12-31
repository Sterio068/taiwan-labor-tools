import type { Metadata } from "next";
import { buildPageMetadata, webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { SalaryCalculator } from "@/components/tools/SalaryCalculator";
import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { LABOR_CONSTANTS } from "@/data/constants";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { TOOL_RELATED_ARTICLES, TOOL_RELATED_TOOLS } from "@/data/tool-related";
import { formatMoney } from "@/lib/format";
import { RateYearNotice } from "@/components/tools/RateYearNotice";
import { SalaryReferenceTable } from "@/components/tools/SalaryReferenceTable";
import { calculateSalaryBreakdown } from "@/lib/calculations/salary-breakdown";

// 2026-12-14：Search Console 生成式 AI 報表（05-18～12-12）此頁 2,930 次曝光、37 次點擊、CTR 1.3%。
// AI 摘要已經回答「月薪 X 實領多少」，標題又寫 2026、但工具用的是 2027 年級距。
// 改成標題寫對年份、首段先給一個可核對的答案，再說明點進來能做什麼（即時試算、對照表、分享與下載）。
const { year } = LABOR_CONSTANTS;
const example = calculateSalaryBreakdown(45_000, 0, 0);
const answerLead = `${year} 年 1 月起，月薪 45,000 元（無健保眷屬、不自提勞退）每月實領約 ${formatMoney(example.netSalary)} 元：勞保及就保自付合計 ${formatMoney(example.laborInsurance)} 元、健保自付 ${formatMoney(example.nhi)} 元，未含所得稅預扣。`;

export const metadata: Metadata = buildPageMetadata({
  title: `薪資計算機：${year} 實領薪水、勞健保扣多少即時算`,
  description: `${answerLead}輸入你的月薪即時算出實領、扣款與雇主成本，附常見月薪對照表，可分享試算連結或下載明細。`,
  keywords: ["薪資計算", "實領薪水", "勞健保扣多少", "薪資明細", "薪水計算機", `${year} 實領薪水`],
  path: "/tools/salary",
  enPath: "/en/take-home-pay",
});

export default function SalaryPage() {
  return (
    <>
      <JsonLd
        data={webApplicationSchema({
          name: "薪資明細計算機",
          description: "輸入月薪，自動計算勞保、健保自付額與實領金額",
          path: "/tools/salary",
        })}
      />
      <JsonLd data={faqSchema(TOOL_FAQS["salary"])} />
      <JsonLd data={howToSchema({
        name: "如何計算每月實領薪資（勞健保扣款）",
        description: "依 2027 年投保級距與現行費率，計算月薪扣除勞保、健保、勞退後的實領金額",
        totalTime: "PT2M",
        steps: [
          { name: "輸入月薪", text: "在計算機填入你的月薪（底薪加上各項固定津貼）" },
          { name: "選擇眷屬人數", text: "設定健保眷屬加保人數（配偶、直系親屬），影響健保自付額" },
          { name: "設定勞退自提比例", text: "若有自願提繳勞退，填入比例（0-6%）；不自提填 0" },
          { name: "查看扣款明細與實領金額", text: "輸入後即時顯示勞保自付額、健保自付額、勞退提繳及每月實領金額，可分享試算連結或下載明細" },
        ],
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "首頁", url: SITE_URL },
        { name: "計算工具", url: `${SITE_URL}/tools` },
          { name: "薪資明細計算機", url: `${SITE_URL}/tools/salary` },
        ])} />
      <ToolPageShell
        title="薪資明細計算機"
        eyebrow="Salary calculator"
        description={`${answerLead}輸入你的月薪，實領金額會即時更新；算完可以分享同一份試算連結，或下載明細拿去核對薪資單。`}
        breadcrumbLabel="薪資明細計算機"
        facts={[
          { label: "月薪基本工資", value: `$${formatMoney(LABOR_CONSTANTS.minimumMonthlyWage)}` },
          { label: "時薪基本工資", value: `$${formatMoney(LABOR_CONSTANTS.minimumHourlyWage)}` },
          { label: "資料處理", value: "本機計算" },
        ]}
        nextSteps={[
          {
            label: "核對投保級距",
            href: "/tools/insurance-bracket",
            description: "確認薪資單上的勞保、健保級距是否合理。",
          },
          {
            label: "閱讀薪資指南",
            href: "/guides/salary",
            description: "看懂最低工資、扣款、薪資單與常見爭議。",
          },
          {
            label: "查官方來源",
            href: "/sources",
            description: "確認費率、級距與基本工資更新依據。",
          },
        ]}
        faqItems={TOOL_FAQS["salary"]}
        relatedArticles={TOOL_RELATED_ARTICLES["salary"]}
        relatedTools={TOOL_RELATED_TOOLS["salary"]}
        shareTitle="薪資明細計算機"
        sharePath="/tools/salary"
        article={<ToolExplainer slug="salary" />}
      >
        <RateYearNotice />
        <SalaryCalculator />
        <SalaryReferenceTable />
      </ToolPageShell>
    </>
  );
}
