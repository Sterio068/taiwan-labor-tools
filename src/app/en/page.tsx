import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildEnPageMetadata, EN_SITE_NAME } from "@/lib/seo-en";
import { SITE_URL } from "@/lib/seo";
import { EN_PAGES } from "@/data/en-nav";
import { EN_LAST_CHECKED, nonResidentReducedRateThreshold } from "@/data/foreign-workers";
import { LABOR_CONSTANTS as C } from "@/data/constants";
import { ntd } from "@/components/en/fields";

const DESCRIPTION =
  "Free calculators and plain-English guides for foreigners working in Taiwan: take-home pay, labor insurance, NHI, labor pension, income tax, overtime, annual leave and severance.";

export const metadata: Metadata = {
  ...buildEnPageMetadata({
    title: "Taiwan salary, insurance and tax calculators for foreigners",
    description: DESCRIPTION,
    path: "/en",
    zhPath: "/",
    keywords: ["Taiwan salary calculator", "working in Taiwan as a foreigner", "Taiwan labor law English"],
  }),
  title: { absolute: "TW Labor: Taiwan salary, insurance and tax calculators for foreigners" },
};

export default function EnglishHome() {
  return (
    <div className="bg-slate-50">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: EN_SITE_NAME,
          url: `${SITE_URL}/en`,
          inLanguage: "en",
          description: DESCRIPTION,
        }}
      />
      <div className="container-page py-10 md:py-14">
        <header className="max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Working in Taiwan</p>
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Pay, insurance and tax in Taiwan, worked out for foreigners
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">
            Calculators and guides built from Taiwan&apos;s labor laws and official notices, with the rules that differ for
            foreign employees: which insurance covers you, which pension rules apply, and how the 183-day rule changes your
            tax. Last checked {EN_LAST_CHECKED}.
          </p>
        </header>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EN_PAGES.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="block h-full rounded-[16px] border border-slate-200 bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-brand-300"
              >
                <span className="text-lg font-bold text-slate-900">{page.label}</span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">{page.description}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-10 max-w-3xl rounded-[16px] border border-slate-200 bg-surface p-5 md:p-8" aria-labelledby="numbers">
          <h2 id="numbers" className="text-2xl font-extrabold text-slate-900">Numbers to know for 2027</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div><dt className="text-sm text-slate-500">Minimum wage from 1 January 2027</dt><dd className="font-bold">{ntd(C.minimumMonthlyWage)} a month, {ntd(C.minimumHourlyWage)} an hour</dd></div>
            <div><dt className="text-sm text-slate-500">Non-resident tax withheld</dt><dd className="font-bold">6% up to {ntd(nonResidentReducedRateThreshold())} a month, 18% above</dd></div>
            <div><dt className="text-sm text-slate-500">Labor insurance for most foreigners</dt><dd className="font-bold">12% from 2027, of which you pay 20%</dd></div>
            <div><dt className="text-sm text-slate-500">Tax residency</dt><dd className="font-bold">183 days in a calendar year</dd></div>
          </dl>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Most foreign employees are not in employment insurance, so they pay 1% less labor insurance than Taiwanese
            colleagues. Since 1 January 2026, foreign professionals on white-collar work permits are in the labor pension
            scheme, which also changes how their severance is calculated.
          </p>
        </section>

        <p className="mt-8 text-sm text-slate-500">
          Looking for the Chinese site?{" "}
          <Link href="/" lang="zh-TW" hrefLang="zh-TW" className="font-semibold text-brand-700">勞工權益站中文版</Link>
          {" · "}
          <Link href="/en/about" className="font-semibold text-brand-700">About these pages</Link>
        </p>
      </div>
    </div>
  );
}
