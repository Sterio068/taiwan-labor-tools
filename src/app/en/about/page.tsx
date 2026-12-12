import type { Metadata } from "next";
import Link from "next/link";
import { buildEnPageMetadata } from "@/lib/seo-en";
import { EN_LAST_CHECKED } from "@/data/foreign-workers";

export const metadata: Metadata = buildEnPageMetadata({
  title: "About TW Labor in English",
  description:
    "Who writes the English pages of TW Labor, where the figures come from, how they are checked, and what the site is not.",
  path: "/en/about",
});

export default function AboutEnPage() {
  return (
    <div className="bg-slate-50">
      <div className="container-page max-w-3xl py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
          <Link href="/en" className="hover:text-brand-700">English home</Link> / <span className="font-semibold text-slate-700">About</span>
        </nav>
        <article className="rounded-[16px] border border-slate-200 bg-surface p-5 shadow-[var(--shadow-card)] md:p-8">
          <div className="longform max-w-none">
            <h1>About these pages</h1>
            <p>
              TW Labor (twlabor.org) is a Taiwan labor-law site run by one person, SterioCheng. It started in Chinese, with
              calculators for salary, overtime, severance, annual leave and insurance premiums. The English pages are for the
              many foreigners working in Taiwan who need the same answers and usually find them scattered across Chinese
              law databases and government notices.
            </p>
            <h2>Where the figures come from</h2>
            <p>
              Every rule and number on these pages comes from the law itself or from the agency that runs the scheme: the
              Ministry of Labor, the Bureau of Labor Insurance, the National Health Insurance Administration and the Ministry
              of Finance. Each page lists the sources it relies on, with the date they were last checked. Where an official
              page exists only in Chinese, the link says so.
            </p>
            <h2>What is different for foreigners</h2>
            <p>
              These are not translations of the Chinese pages. They are written around the questions foreign employees
              actually face: which insurance and pension schemes cover them, why their labor insurance rate is lower, how the
              183-day rule changes their tax, and which severance rule applies. The calculators use the same tested code as
              the Chinese site, with the foreigner-specific rules added.
            </p>
            <h2>What this site is not</h2>
            <p>
              The author is not a lawyer and this is not legal or tax advice. The results are estimates to help you check
              your payslip and prepare questions. For a dispute, contact your local labor bureau or the Ministry of
              Labor&apos;s 1955 hotline, which answers in English and several Southeast Asian languages. For tax, contact the
              National Taxation Bureau.
            </p>
            <h2>Privacy</h2>
            <p>
              The calculators run in your browser. Salary figures you type are not sent to the site or to any analytics
              service. The site shows advertising to cover its costs; the full privacy policy is in Chinese on the{" "}
              <Link href="/privacy" lang="zh-TW" hrefLang="zh-TW">privacy page</Link>.
            </p>
            <p>English pages last checked: {EN_LAST_CHECKED}.</p>
          </div>
        </article>
      </div>
    </div>
  );
}
