import Link from "next/link";
import type { ReactNode } from "react";
import { AdBanner } from "@/components/ads/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, SITE_URL, type FaqItem } from "@/lib/seo";
import type { OfficialSourceEn } from "@/data/foreign-workers";

interface Fact {
  label: string;
  value: string;
}

interface EnPageShellProps {
  title: string;
  eyebrow: string;
  description: string;
  path: string;
  facts?: Fact[];
  /** The calculator, shown in its own band above the article. */
  tool?: ReactNode;
  children: ReactNode;
  faq?: FaqItem[];
  sources: OfficialSourceEn[];
  updated: string;
  related?: { href: string; label: string }[];
  zhHref?: string;
}

export function EnPageShell({
  title,
  eyebrow,
  description,
  path,
  facts = [],
  tool,
  children,
  faq = [],
  sources,
  updated,
  related = [],
  zhHref,
}: EnPageShellProps) {
  return (
    <div className="bg-slate-50">
      <JsonLd
        data={breadcrumbSchema([
          { name: "English", url: `${SITE_URL}/en` },
          { name: title, url: `${SITE_URL}${path}` },
        ])}
      />
      <div className="container-page py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/en" className="hover:text-brand-700">English home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-slate-700">{title}</li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <header className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">{eyebrow}</p>
            <h1 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{description}</p>
            <p className="mt-3 text-sm text-slate-500">
              Last checked against official sources on {updated}.
              {zhHref ? (
                <>
                  {" "}
                  <Link href={zhHref} lang="zh-TW" hrefLang="zh-TW" className="font-semibold text-brand-700 hover:text-brand-800">
                    中文版
                  </Link>
                </>
              ) : null}
            </p>
          </header>
          {facts.length > 0 && (
            <aside
              className="rounded-[16px] border border-slate-200 bg-surface p-4 shadow-[var(--shadow-card)]"
              aria-label="Key figures"
            >
              <p className="mb-3 text-sm font-bold text-slate-900">Key figures</p>
              <dl className="grid gap-3">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-sm text-slate-500">{fact.label}</dt>
                    <dd className="text-right text-sm font-bold text-slate-900">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </div>

      {tool && (
        <section className="border-y border-slate-200 bg-surface" aria-label="Calculator">
          <div className="container-page max-w-4xl py-8 md:py-10">
            {tool}
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Everything is calculated in your browser. Nothing you type is sent anywhere.
            </p>
          </div>
        </section>
      )}

      <div className="container-page pb-16 pt-10">
        {tool && <AdBanner slot="tool-result" label="Advertisement" />}

        <article className="max-w-3xl rounded-[16px] border border-slate-200 bg-surface p-5 shadow-[var(--shadow-card)] md:p-8">
          <div className="longform max-w-none">{children}</div>
        </article>

        <AdBanner slot="tool-bottom" label="Advertisement" />

        <div className="max-w-3xl space-y-8">
          {faq.length > 0 && (
            <section aria-labelledby="faq-heading" className="mt-8">
              <h2 id="faq-heading" className="text-2xl font-extrabold text-slate-900">Common questions</h2>
              <div className="mt-4 divide-y divide-slate-200 rounded-[16px] border border-slate-200 bg-surface">
                {faq.map((item) => (
                  <details key={item.question} className="group p-5">
                    <summary className="cursor-pointer list-none font-bold text-slate-900 marker:hidden">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="text-xl font-extrabold text-slate-900">Official sources</h2>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              {sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:text-brand-800">
                    {source.label}
                  </a>
                  <span className="block text-xs text-slate-500">
                    {source.publisher} · checked {source.checked}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-xl font-extrabold text-slate-900">Related</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-[12px] border border-slate-200 bg-surface p-3 text-sm font-semibold text-slate-800 hover:border-brand-300 hover:text-brand-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
