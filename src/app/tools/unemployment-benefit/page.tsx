import type { Metadata } from "next";
import { buildPageMetadata, webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AdBanner } from "@/components/ads/AdBanner";
import { FaqSection } from "@/components/seo/FaqSection";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { ShareButtons } from "@/components/seo/ShareButtons";
import { UnemploymentBenefitCalculator } from "@/components/tools/UnemploymentBenefitCalculator";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { TOOL_RELATED_ARTICLES, TOOL_RELATED_TOOLS } from "@/data/tool-related";

export const metadata: Metadata = buildPageMetadata({
  title: "失業給付試算：每月領多少、可以領幾個月",
  description:
    "依就業保險法第 16 條與第 19 條之 1，用離職前 6 個月平均月投保薪資 60% 試算每月失業給付，含眷屬加給（最多 20%）與 45 歲以上 9 個月的請領期間。",
  keywords: ["失業給付", "失業給付試算", "失業給付怎麼算", "失業給付多少", "眷屬加給"],
  path: "/tools/unemployment-benefit",
});

export default function UnemploymentBenefitPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <JsonLd
        data={webApplicationSchema({
          name: "失業給付試算",
          description: "依就業保險法試算每月失業給付、眷屬加給與最長請領月數",
          path: "/tools/unemployment-benefit",
        })}
      />
      <JsonLd data={faqSchema(TOOL_FAQS["unemployment-benefit"])} />
      <JsonLd data={howToSchema({
        description: "",
        name: "如何試算失業給付",
        totalTime: "PT1M",
        steps: [
          { name: "輸入平均月投保薪資", text: "填入離職前 6 個月平均月投保薪資，或輸入月薪由系統換算級距" },
          { name: "填寫年齡與眷屬", text: "填入退保時年齡、是否領有身心障礙證明與無工作收入的受扶養眷屬人數" },
          { name: "查看給付金額", text: "系統算出每月給付、眷屬加給、最長請領月數與合計金額" },
        ],
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "首頁", url: SITE_URL },
        { name: "計算工具", url: `${SITE_URL}/tools` },
        { name: "失業給付試算", url: `${SITE_URL}/tools/unemployment-benefit` },
      ])} />
      <Breadcrumb jsonLd={false}
        items={[
          { label: "首頁", href: "/" },
          { label: "計算工具", href: "/tools" },
          { label: "失業給付試算" },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        失業給付試算
      </h1>
      <p className="text-slate-500 mb-8">
        輸入離職前 6 個月平均月投保薪資、退保時年齡與受扶養眷屬人數，試算每月失業給付與最長可領月數。
      </p>

      <UnemploymentBenefitCalculator />

      <AdBanner slot="tool-result" />

      <article className="mt-12 longform max-w-none">
        <ToolExplainer slug="unemployment-benefit" />
      </article>

      <AdBanner slot="tool-bottom" />

      <div className="mt-8"><ShareButtons title="失業給付試算" path="/tools/unemployment-benefit" /></div>
      <FaqSection items={TOOL_FAQS["unemployment-benefit"]} />
      <RelatedLinks
        articles={TOOL_RELATED_ARTICLES["unemployment-benefit"]}
        tools={TOOL_RELATED_TOOLS["unemployment-benefit"]}
      />
    </div>
  );
}
