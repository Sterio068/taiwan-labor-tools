import type { Metadata } from "next";
import { buildPageMetadata, webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AdBanner } from "@/components/ads/AdBanner";
import { FaqSection } from "@/components/seo/FaqSection";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { ShareButtons } from "@/components/seo/ShareButtons";
import { YearEndBonusTaxCalculator } from "@/components/tools/YearEndBonusTaxCalculator";
import { LABOR_CONSTANTS } from "@/data/constants";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { formatMoney } from "@/lib/format";
import { TOOL_RELATED_ARTICLES, TOOL_RELATED_TOOLS } from "@/data/tool-related";

export const metadata: Metadata = buildPageMetadata({
  title: "年終獎金扣繳試算：扣 5% 稅與二代健保後實領多少",
  description:
    "年終獎金單次達財政部公告起扣點要預扣 5% 所得稅，全年累計獎金超過投保金額 4 倍還要扣 2.11% 補充保費。輸入年終與投保金額，算出實際入帳金額。",
  keywords: ["年終扣稅", "年終獎金扣繳", "年終 5%", "年終補充保費", "年終實領"],
  path: "/tools/year-end-bonus-tax",
});

export default function YearEndBonusTaxPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <JsonLd
        data={webApplicationSchema({
          name: "年終獎金扣繳試算",
          description: "試算年終獎金預扣 5% 所得稅與二代健保補充保費後的實際入帳金額",
          path: "/tools/year-end-bonus-tax",
        })}
      />
      <JsonLd data={faqSchema(TOOL_FAQS["year-end-bonus-tax"])} />
      <JsonLd data={howToSchema({
        description: "",
        name: "如何試算年終獎金扣稅與補充保費",
        totalTime: "PT1M",
        steps: [
          { name: "輸入年終金額", text: "填入這次發放的年終獎金" },
          { name: "輸入投保金額與已領獎金", text: "填入發放當月健保投保金額，以及同一年度已領的其他獎金" },
          { name: "查看實際入帳", text: "系統依財政部起扣點判斷是否預扣 5%，並計算補充保費與實領金額" },
        ],
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "首頁", url: SITE_URL },
        { name: "計算工具", url: `${SITE_URL}/tools` },
        { name: "年終獎金扣繳試算", url: `${SITE_URL}/tools/year-end-bonus-tax` },
      ])} />
      <Breadcrumb jsonLd={false}
        items={[
          { label: "首頁", href: "/" },
          { label: "計算工具", href: "/tools" },
          { label: "年終獎金扣繳試算" },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        年終獎金扣繳試算
      </h1>
      <p className="text-slate-500 mb-8">
        輸入年終獎金、健保投保金額與今年已領獎金，試算預扣所得稅與二代健保補充保費後的實際入帳金額。
        {`所得稅起扣點依財政部公告，目前採 ${LABOR_CONSTANTS.nonFixedSalaryWithholdingThresholdYear - 1911} 年度 ${formatMoney(LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold)} 元（財政部公告新年度數字後更新）。`}
      </p>

      <YearEndBonusTaxCalculator />

      <AdBanner slot="tool-result" />

      <article className="mt-12 longform max-w-none">
        <ToolExplainer slug="year-end-bonus-tax" />
      </article>

      <AdBanner slot="tool-bottom" />

      <div className="mt-8"><ShareButtons title="年終獎金扣繳試算" path="/tools/year-end-bonus-tax" /></div>
      <FaqSection items={TOOL_FAQS["year-end-bonus-tax"]} />
      <RelatedLinks
        articles={TOOL_RELATED_ARTICLES["year-end-bonus-tax"]}
        tools={TOOL_RELATED_TOOLS["year-end-bonus-tax"]}
      />
    </div>
  );
}
