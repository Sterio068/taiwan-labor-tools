import type { Metadata } from "next";
import { buildPageMetadata, webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AdBanner } from "@/components/ads/AdBanner";
import { FaqSection } from "@/components/seo/FaqSection";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { ShareButtons } from "@/components/seo/ShareButtons";
import { NhiSupplementCalculator } from "@/components/tools/NhiSupplementCalculator";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { TOOL_RELATED_ARTICLES, TOOL_RELATED_TOOLS } from "@/data/tool-related";

export const metadata: Metadata = buildPageMetadata({
  title: "二代健保補充保費計算機：獎金、兼職、租金、股利怎麼扣",
  description:
    "依健保署規定試算二代健保補充保費 2.11%：年度累計獎金超過投保金額 4 倍、兼職薪資達最低工資、執行業務、股利、利息、租金單次達 2 萬元，一次算出要扣多少。",
  keywords: ["補充保費計算", "二代健保補充保費", "獎金補充保費", "兼職補充保費", "租金補充保費", "股利補充保費"],
  path: "/tools/nhi-supplement",
});

export default function NhiSupplementPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <JsonLd
        data={webApplicationSchema({
          name: "二代健保補充保費計算機",
          description: "依健保署補充保險費計算公式，試算獎金、兼職薪資、執行業務、股利、利息、租金的補充保費",
          path: "/tools/nhi-supplement",
        })}
      />
      <JsonLd data={faqSchema(TOOL_FAQS["nhi-supplement"])} />
      <JsonLd data={howToSchema({
        description: "",
        name: "如何計算二代健保補充保費",
        totalTime: "PT1M",
        steps: [
          { name: "選擇所得類型", text: "選擇高額獎金、兼職薪資、執行業務收入、股利、利息或租金" },
          { name: "輸入給付金額", text: "填入本次給付金額；獎金另填健保投保金額與今年已領獎金" },
          { name: "查看補充保費", text: "系統比對起扣門檻與 1,000 萬元上限，算出 2.11% 補充保費與入帳金額" },
        ],
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "首頁", url: SITE_URL },
        { name: "計算工具", url: `${SITE_URL}/tools` },
        { name: "二代健保補充保費計算機", url: `${SITE_URL}/tools/nhi-supplement` },
      ])} />
      <Breadcrumb jsonLd={false}
        items={[
          { label: "首頁", href: "/" },
          { label: "計算工具", href: "/tools" },
          { label: "二代健保補充保費計算機" },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        二代健保補充保費計算機
      </h1>
      <p className="text-slate-500 mb-8">
        選擇所得類型、輸入給付金額，依健保署公式算出要扣多少二代健保補充保費（費率 2.11%）。
      </p>

      <NhiSupplementCalculator />

      <AdBanner slot="tool-result" />

      <article className="mt-12 longform max-w-none">
        <ToolExplainer slug="nhi-supplement" />
      </article>

      <AdBanner slot="tool-bottom" />

      <div className="mt-8"><ShareButtons title="二代健保補充保費計算機" path="/tools/nhi-supplement" /></div>
      <FaqSection items={TOOL_FAQS["nhi-supplement"]} />
      <RelatedLinks
        articles={TOOL_RELATED_ARTICLES["nhi-supplement"]}
        tools={TOOL_RELATED_TOOLS["nhi-supplement"]}
      />
    </div>
  );
}
