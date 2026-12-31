/**
 * 台灣勞動法規常數
 * 最後更新：116年(2027年) 1月1日起適用
 * - 最低工資：勞動部最低工資審議會 2026-09-24 決議、行政院 2026-10-01 院會，
 *   自 116 年 1 月 1 日起月 30,900 元、時 205 元
 * - 勞保／勞退級距：勞動部公告自 116 年 1 月 1 日起第 1 級改為 30,900 元、刪除 30,300 元級
 * - 勞保費率：勞保局 2026-11-17 公告，116 年 1 月 1 日起由 12.5% 調為 13%（含就保 1%，普通事故實收 12%）
 * - 勞退月提繳分級表：勞保局 2026-11-20 公告，116 年 1 月 1 日起 62 級
 * - 健保級距：健保署說明第 1、2 級合併（58 級減為 57 級），比照第 1 級 30,900 元；
 *   第 2 級起沿用 115 年投保金額分級表（最高 313,000 元），以健保署正式公告為準
 *
 * 每年 1 月需更新：最低工資、費率、級距表
 */

export const LABOR_CONSTANTS = {
  year: 2027,

  // 最低工資（最低工資法；116 年 1 月 1 日起）
  minimumMonthlyWage: 30_900,
  minimumHourlyWage: 205,
  minimumWageEffectiveDate: "2027-01-01",
  // 前一年度數字，用於「2026 年底前」說明與歷年表
  previousYear: 2026,
  previousMinimumMonthlyWage: 29_500,
  previousMinimumHourlyWage: 196,

  // 月薪制每小時工資計算基礎
  monthlyWorkHours: 240, // 30 天 × 8 小時（勞基法施行細則第 7 條）

  // 勞保費率（含就保 1%）：116 年 1 月 1 日起 13%（115 年為 12.5%）
  laborInsuranceRate: 0.13, // 名目合計費率；兩種保費分開計算
  laborInsuranceOrdinaryRate: 0.12,
  laborInsuranceWorkerShare: 0.2,
  laborInsuranceEmployerShare: 0.7,
  laborInsuranceGovShare: 0.1,
  employmentInsuranceRate: 0.01, // 就保另計

  // 健保費率
  nhiRate: 0.0517,
  nhiWorkerShare: 0.3,
  nhiEmployerShare: 0.6,
  nhiGovShare: 0.1,
  nhiAverageDependentCount: 0.56, // 投保單位負擔平均眷口數，113 年 1 月 1 日起
  nhiDependentMultiplier: 1, // 眷屬人數上限 3 口

  // 勞退
  laborPensionEmployerRate: 0.06,
  laborPensionWorkerMaxRate: 0.06,

  // 加班費倍率（勞基法第 24 條）
  overtimeRates: {
    weekday: { first2h: 4 / 3, after2h: 5 / 3 },
    // 休息日另再加給（第 24 條第 2 項，依實際時數覈實計算；第 9–12 小時依勞動部／地方勞工局問答）
    restDay: { first2h: 4 / 3, after2h: 5 / 3, after8h: 8 / 3 },
    holiday: { rate: 2 }, // 國定假日、例假：工資加倍發給（月薪制另加給 1 日工資）
  },

  // 特休天數（勞基法第 38 條）
  annualLeave: [
    { minMonths: 6, maxMonths: 12, days: 3 },
    { minYears: 1, maxYears: 2, days: 7 },
    { minYears: 2, maxYears: 3, days: 10 },
    { minYears: 3, maxYears: 5, days: 14 },
    { minYears: 5, maxYears: 10, days: 15 },
    // 十年以上者，每一年加給一日，加至三十日為止：滿 10 年 16 日，滿 24 年 30 日
    { minYears: 10, maxYears: Infinity, daysBase: 16, extraPerYear: 1, maxDays: 30 },
  ],

  // 資遣費
  severanceNewSystem: 0.5, // 新制：每滿 1 年 = 0.5 個月，上限 6 個月
  severanceNewSystemMax: 6, // 上限 6 個月
  severanceOldSystem: 1.0, // 舊制：每滿 1 年 = 1 個月

  // 預告期間（勞基法第 16 條）
  noticePeriod: [
    { minYears: 0, maxYears: 0.25, minMonths: 3, days: 0 },
    { minYears: 0.25, maxYears: 1, days: 10 },
    { minYears: 1, maxYears: 3, days: 20 },
    { minYears: 3, maxYears: Infinity, days: 30 },
  ],

  // 二代健保補充保險費（全民健康保險法第 31、33 條；健保署「補充保險費計算公式」與
  // 《扣取及繳納補充保險費實務手冊》115.01 版：費率自 110 年 1 月 1 日起 2.11%）
  nhiSupplementRate: 0.0211,
  nhiSupplementBonusMultiple: 4, // 全年累計逾給付當月投保金額 4 倍部分之獎金
  nhiSupplementSingleThreshold: 20_000, // 執行業務、股利、利息、租金：單次給付達 2 萬元
  nhiSupplementPerPaymentCap: 10_000_000, // 單次給付逾 1,000 萬元之部分免扣

  // 非每月給付之薪資（年終、三節獎金）扣繳：薪資所得扣繳辦法第 6、7 條
  // 單次給付達「薪資所得扣繳稅額表」無配偶及受扶養親屬者之起扣點，按給付額扣取 5%
  // 起扣點每年由財政部公告；116 年度表（賦稅署 2026-12-09 公布）為 90,501 元，與 115 年度相同
  nonFixedSalaryWithholdingRate: 0.05,
  nonFixedSalaryWithholdingThreshold: 90_501,
  nonFixedSalaryWithholdingThresholdYear: 2027,

  // 就業保險失業給付（就業保險法第 16 條、第 19 條之 1）
  unemploymentBenefitRate: 0.6,
  unemploymentBenefitMonths: 6,
  unemploymentBenefitExtendedMonths: 9, // 退保時年滿 45 歲或領有身心障礙證明
  unemploymentBenefitExtendedAge: 45,
  unemploymentDependentRate: 0.1, // 每 1 名無工作收入受扶養眷屬加給 10%
  unemploymentDependentMaxCount: 2, // 最多計至 20%

  // 勞保投保薪資級距表（2027 年起：第 1 級 30,900 元，原 30,300 元級刪除）
  laborInsuranceBrackets: [
    30_900, 31_800, 33_300, 34_800,
    36_300, 38_200, 40_100, 42_000, 43_900, 45_800,
  ],

  // 就業保險一般全時受僱者級距（勞動部 1150102990 號令，116 年 1 月 1 日起）
  // https://www.bli.gov.tw/Files/26857
  employmentInsuranceEffectiveDate: "2027-01-01",
  employmentInsuranceBrackets: [
    30_900, 31_800, 33_300, 34_800,
    36_300, 38_200, 40_100, 42_000, 43_900, 45_800,
    48_200, 50_600,
  ],

  // 勞退月提繳分級表（勞保局公告，116 年 1 月 1 日起，共 62 級）
  pensionBrackets: [
    1_500, 3_000, 4_500, 6_000, 7_500, 8_700, 9_900,
    11_100, 12_540, 13_500, 15_840, 16_500, 17_280,
    17_880, 19_047, 20_008, 21_009, 22_000, 23_100,
    24_000, 25_250, 26_400, 27_600, 28_590, 29_500,
    30_900, 31_800, 33_300, 34_800, 36_300, 38_200,
    40_100, 42_000, 43_900, 45_800, 48_200, 50_600,
    53_000, 55_400, 57_800, 60_800, 63_800, 66_800,
    69_800, 72_800, 76_500, 80_200, 83_900, 87_600,
    92_100, 96_600, 101_100, 105_600, 110_100, 115_500,
    120_900, 126_300, 131_700, 137_100, 142_500,
    147_900, 150_000,
  ],

  // 健保投保金額分級表（116 年起第 1 級 30,900 元，共 57 級，最高 313,000 元）
  nhiBrackets: [
    30_900, 31_800, 33_300, 34_800,
    36_300, 38_200, 40_100, 42_000, 43_900, 45_800,
    48_200, 50_600, 53_000, 55_400, 57_800,
    60_800, 63_800, 66_800, 69_800, 72_800,
    76_500, 80_200, 83_900, 87_600, 92_100,
    96_600, 101_100, 105_600, 110_100, 115_500,
    120_900, 126_300, 131_700, 137_100, 142_500,
    147_900, 150_000, 156_400, 162_800, 169_200,
    175_600, 182_000, 189_500, 197_000, 204_500,
    212_000, 219_500, 228_200, 236_900, 245_600,
    254_300, 263_000, 273_000, 283_000, 293_000,
    303_000, 313_000,
  ],
} as const;

/** 所有工具的靜態資訊 */
export const TOOLS: {
  name: string;
  description: string;
  href: string;
  icon: string;
  keywords: string[];
}[] = [
  {
    name: "薪資明細計算機",
    description: "輸入月薪，立即算出勞健保扣款、勞退提繳與實領金額",
    href: "/tools/salary",
    icon: "calculator",
    keywords: ["薪資計算", "實領薪水", "勞健保扣多少"],
  },
  {
    name: "加班費計算機",
    description: "依勞基法第 24 條，計算平日、休息日、國定假日加班費",
    href: "/tools/overtime",
    icon: "clock",
    keywords: ["加班費計算", "加班費怎麼算"],
  },
  {
    name: "資遣費計算機",
    description: "輸入年資與月薪，算出新制或舊制資遣費",
    href: "/tools/severance",
    icon: "briefcase",
    keywords: ["資遣費計算", "資遣費多少"],
  },
  {
    name: "特休天數計算",
    description: "依勞基法第 38 條，輸入到職日算出特休天數",
    href: "/tools/annual-leave",
    icon: "calendar",
    keywords: ["特休幾天", "年假計算"],
  },
  {
    name: "勞健保保費計算",
    description: "查詢投保級距，計算勞保、健保自付額與雇主負擔",
    href: "/tools/insurance-premium",
    icon: "shield",
    keywords: ["勞保自付額", "健保費計算"],
  },
  {
    name: "勞退退休金試算",
    description: "估算勞退新制帳戶累積金額與每月退休金",
    href: "/tools/pension",
    icon: "piggy-bank",
    keywords: ["勞退試算", "退休金多少"],
  },
  // Phase 2
  {
    name: "時薪月薪換算",
    description: "時薪轉月薪、月薪轉時薪，打工族必備",
    href: "/tools/hourly-monthly",
    icon: "arrows",
    keywords: ["時薪換算月薪", "月薪換時薪"],
  },
  {
    name: "產假育嬰假計算",
    description: "產假、陪產假、育嬰留停天數與勞保給付試算",
    href: "/tools/maternity",
    icon: "heart",
    keywords: ["產假幾天", "育嬰留停", "陪產假"],
  },
  {
    name: "職災給付計算",
    description: "職業災害補償金額概算，含雇主責任與勞保給付",
    href: "/tools/work-injury",
    icon: "alert",
    keywords: ["職災賠償", "工傷補助"],
  },
  {
    name: "投保級距查詢",
    description: "輸入月薪，查詢勞保、健保、勞退三種投保級距",
    href: "/tools/insurance-bracket",
    icon: "table",
    keywords: ["勞保級距表", "投保級距"],
  },
  {
    name: "年終獎金計算",
    description: "依在職月數計算年終獎金，含未滿一年比例計算",
    href: "/tools/bonus",
    icon: "gift",
    keywords: ["年終怎麼算", "年終獎金"],
  },
  {
    name: "離職預告期計算",
    description: "依年資計算離職需提前幾天預告，附建議最後工作日",
    href: "/tools/notice-period",
    icon: "log-out",
    keywords: ["離職預告", "離職提前幾天"],
  },
  // Phase 3
  {
    name: "勞工權益健檢",
    description: "回答幾個問題，檢查你的勞動條件是否合法",
    href: "/tools/rights-check",
    icon: "check-circle",
    keywords: ["勞基法", "被壓榨"],
  },
  {
    name: "薪資比較器",
    description: "比較不同工作 offer 的實際待遇（含福利換算）",
    href: "/tools/salary-compare",
    icon: "bar-chart",
    keywords: ["薪水比較", "offer 比較"],
  },
  {
    name: "勞資爭議檢查器",
    description: "描述你的狀況，看看老闆可能違反了哪些法規",
    href: "/tools/dispute-checker",
    icon: "search",
    keywords: ["老闆違法", "勞資爭議"],
  },
  {
    name: "退休年齡規劃",
    description: "綜合勞保老年給付與勞退，規劃你的退休時間",
    href: "/tools/retirement-planner",
    icon: "sunset",
    keywords: ["幾歲退休", "退休規劃"],
  },
  {
    name: "颱風假薪資計算機",
    description: "颱風停班日出勤或未出勤，當日工資與全勤權益一次算清楚。",
    href: "/tools/typhoon",
    icon: "shield",
    keywords: ["颱風假薪資", "颱風出勤加給", "颱風假扣薪"],
  },
  {
    name: "二代健保補充保費計算機",
    description: "獎金、兼職薪資、租金、股利、利息與執行業務收入，算出要扣多少補充保費",
    href: "/tools/nhi-supplement",
    icon: "shield",
    keywords: ["補充保費計算", "二代健保", "獎金補充保費", "兼職補充保費"],
  },
  {
    name: "年終獎金扣繳試算",
    description: "年終要先扣 5% 稅嗎？連同二代健保補充保費，算出年終實際入帳金額",
    href: "/tools/year-end-bonus-tax",
    icon: "gift",
    keywords: ["年終扣稅", "年終獎金扣繳", "年終補充保費", "年終實領"],
  },
  {
    name: "失業給付試算",
    description: "依離職前 6 個月平均月投保薪資，估算每月失業給付、眷屬加給與可領月數",
    href: "/tools/unemployment-benefit",
    icon: "briefcase",
    keywords: ["失業給付", "失業給付怎麼算", "失業給付多少", "就業保險"],
  },
];
