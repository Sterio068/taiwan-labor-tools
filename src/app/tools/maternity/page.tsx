import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AdBanner } from "@/components/ads/AdBanner";
import { FaqSection } from "@/components/seo/FaqSection";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { ShareButtons } from "@/components/seo/ShareButtons";
import { MaternityCalculator } from "@/components/tools/MaternityCalculator";
import { TOOL_FAQS } from "@/data/tool-faqs";
import { TOOL_RELATED_ARTICLES, TOOL_RELATED_TOOLS } from "@/data/tool-related";

export const metadata: Metadata = buildPageMetadata({
  title: "產假/育嬰假計算機 — 2026 舊制試算與 2027 新制說明",
  description:
    "2026 舊制簡化試算；2027 年元旦起產假 14 週、陪產檢及陪產假 14 日、育兒留停放寬至未滿 9 歲，跨年案件請參考新制指南。",
  keywords: ["產假幾天", "育嬰留停", "陪產假", "生育給付", "流產假", "育嬰假"],
  path: "/tools/maternity",
});

export default function MaternityPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <JsonLd
        data={webApplicationSchema({
          name: "產假/育嬰假計算機",
          description: "2026 舊制簡化試算，不含 2027 新制及跨年資格判定",
          path: "/tools/maternity",
        })}
      />
      <JsonLd data={faqSchema(TOOL_FAQS["maternity"])} />
      <JsonLd data={howToSchema({
        description: "",
        name: "如何計算產假育嬰假天數與薪資",
        totalTime: "PT2M",
        steps: [
          { name: "選擇假別類型", text: "依 2026 舊制選擇產假、陪產檢及陪產假或育嬰留職停薪" },
          { name: "輸入月薪及投保薪資", text: "填入月薪及投保薪資作簡化試算，不判定實際年資及請領資格" },
          { name: "查看假期天數與給付金額", text: "系統顯示舊制假期及給付估算；不代表個人法定權益或新制結果" },
        ],
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "首頁", url: SITE_URL },
        { name: "計算工具", url: `${SITE_URL}/tools` },
        { name: "產假育嬰假計算機", url: `${SITE_URL}/tools/maternity` },
      ])} />
      <Breadcrumb jsonLd={false}
        items={[
          { label: "首頁", href: "/" },
          { label: "計算工具", href: "/tools" },
          { label: "產假/育嬰假計算機" },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        產假 / 育嬰假計算機
      </h1>
      <p className="text-slate-500 mb-8">
        選擇假別類型，依 2026 舊制簡化估算請假天數、薪資給付及勞保生育給付。
      </p>

      <aside aria-label="2027 新制提醒" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-slate-800">
        <p className="font-bold mb-2">重要：目前計算機僅為 2026 舊制簡化試算</p>
        <p>2027 年 1 月 1 日起，產假增為 14 週、陪產檢及陪產假增為 14 日、育兒留停放寬至子女未滿 9 歲；元旦仍在休舊制產假者也可能適用新制。津貼額外 3 個月須符合條件。</p>
        <p className="mt-2">工具未判定跨年適用、實際年資或新制給付資格，流產假也僅作簡化估算。請勿將結果當作 2027 年的應有天數或給付。詳見 <Link href="/articles/maternity-leave-guide" className="underline">新舊制完整指南</Link> 與 <a href="https://www.mol.gov.tw/1607/28162/28166/90735/100097/post" className="underline">勞動部新制 Q&amp;A</a>。</p>
      </aside>
      <MaternityCalculator />

      <AdBanner slot="tool-result" />

      <article className="mt-12 longform max-w-none">
        <ToolExplainer slug="maternity" />
      </article>

      <AdBanner slot="tool-bottom" />

      <div className="mt-8"><ShareButtons title="產假/育嬰假計算機" path="/tools/maternity" /></div>
      <FaqSection items={TOOL_FAQS["maternity"]} />
      <RelatedLinks
        articles={TOOL_RELATED_ARTICLES["maternity"]}
        tools={TOOL_RELATED_TOOLS["maternity"]}
      />
    </div>
  );
}
