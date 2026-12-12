import Link from "next/link";
import { EN_PAGES } from "@/data/en-nav";

export function EnFooter() {
  return (
    <footer lang="en" className="mt-auto border-t border-slate-200 bg-slate-100 pb-24 text-slate-700 md:pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 rounded-[22px] border border-slate-200 bg-surface p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Disclaimer</p>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            These tools and guides summarise Taiwan&apos;s rules for general information only and are not legal or tax
            advice. Ads never change a result, and we never ask you to click one.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="mb-3 text-xl font-extrabold text-slate-950">TW Labor</p>
            <p className="text-sm leading-relaxed text-slate-600">
              Free calculators and plain-English guides to pay, insurance and tax for people working in Taiwan.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-bold text-slate-950">Guides and calculators</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              {EN_PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="hover:text-brand-700">{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-bold text-slate-950">About this site</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/en/about" className="hover:text-brand-700">About and sources</Link></li>
              <li><Link href="/privacy" lang="zh-TW" hrefLang="zh-TW" className="hover:text-brand-700">Privacy policy (in Chinese)</Link></li>
              <li><Link href="/contact" lang="zh-TW" hrefLang="zh-TW" className="hover:text-brand-700">Contact (in Chinese)</Link></li>
              <li><Link href="/" lang="zh-TW" hrefLang="zh-TW" className="hover:text-brand-700">中文版首頁</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} twlabor.org · For reference only, not legal advice</p>
        </div>
      </div>
    </footer>
  );
}
