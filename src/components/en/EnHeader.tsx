import Link from "next/link";

const NAV = [
  { href: "/en/take-home-pay", label: "Take-home pay" },
  { href: "/en/labor-insurance", label: "Insurance" },
  { href: "/en/income-tax", label: "Income tax" },
  { href: "/en/minimum-wage", label: "Minimum wage" },
  { href: "/en/overtime", label: "Overtime" },
  { href: "/en/annual-leave", label: "Annual leave" },
];

export function EnHeader() {
  return (
    <header lang="en" className="hidden md:block sticky top-0 z-40 border-b border-slate-200 bg-surface/95">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Main" className="flex h-[72px] items-center justify-between gap-5">
          <Link href="/en" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand-50 text-brand-700">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-tight text-slate-950">TW Labor</span>
              <span className="block text-xs font-semibold text-slate-500">Pay and rights in Taiwan</span>
            </span>
          </Link>
          <div className="flex min-w-0 items-center gap-3">
            <ul className="flex items-center gap-0.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-[10px] px-2.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/"
              hrefLang="zh-TW"
              lang="zh-TW"
              className="rounded-[10px] border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              中文
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
