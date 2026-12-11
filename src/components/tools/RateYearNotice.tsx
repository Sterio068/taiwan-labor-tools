import Link from "next/link";
import { LABOR_CONSTANTS } from "@/data/constants";

const fmt = (n: number) => n.toLocaleString("zh-TW");

/** 跨年期間提醒：工具已改用新年度數字，舊年度的薪資請用舊數字。 */
export function RateYearNotice() {
  const {
    year,
    previousYear,
    minimumMonthlyWage,
    minimumHourlyWage,
    previousMinimumMonthlyWage,
    previousMinimumHourlyWage,
  } = LABOR_CONSTANTS;
  return (
    <p className="mb-4 rounded-[12px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-slate-800">
      本工具依 {year} 年 1 月 1 日起的最低工資（月 {fmt(minimumMonthlyWage)} 元、時 {minimumHourlyWage} 元）與 {year} 年投保級距計算。
      {previousYear} 年 12 月 31 日以前的薪資仍適用月 {fmt(previousMinimumMonthlyWage)} 元、時 {previousMinimumHourlyWage} 元與 {previousYear} 年級距。
      <Link href="/minimum-wage" className="ml-1 font-semibold text-brand-700 underline">
        看兩年差異
      </Link>
    </p>
  );
}
