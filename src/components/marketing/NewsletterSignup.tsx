import Link from "next/link";

interface Props {
  compact?: boolean;
}

// 不再用 mailto 收訂閱（會公開個人信箱）。改提供 RSS 與更新紀錄兩個不需留 Email 的回訪入口。
export function NewsletterSignup({ compact = false }: Props) {
  return (
    <section className={compact ? "" : "rounded-[22px] border border-brand-100 bg-brand-50 p-6"}>
      <div className={compact ? "space-y-3" : "grid gap-5 md:grid-cols-[1fr_auto] md:items-center"}>
        <div>
          <p className="text-sm font-semibold text-brand-700">回訪入口</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            追蹤勞權更新與年度費率調整
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            最低工資、勞健保級距或重要工具更新時，會寫進更新紀錄與 RSS。不用留 Email，用 RSS 閱讀器訂閱即可。
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href="/feed.xml"
            data-track="newsletter_rss_clicked"
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] bg-brand-600 px-4 text-sm font-bold text-surface transition-colors hover:bg-brand-700 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-200"
          >
            RSS 訂閱
          </a>
          <Link
            href="/sources"
            data-track="newsletter_updates_clicked"
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-brand-200 bg-surface px-4 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
          >
            看更新紀錄
          </Link>
        </div>
      </div>
    </section>
  );
}
