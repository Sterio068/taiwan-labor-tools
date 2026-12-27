export interface OfficialSource {
  id: string;
  title: string;
  agency: string;
  url: string;
  description: string;
  topics: string[];
  lastChecked: string;
}

export interface UpdateRecord {
  date: string;
  title: string;
  summary: string;
  affectedPages: string[];
}

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: "labor-standards-act",
    title: "勞動基準法",
    agency: "勞動部勞動法令查詢系統",
    url: "https://laws.mol.gov.tw/FLAW/FLAWDAT01.aspx?id=FL014930",
    description:
      "工資、工時、加班費、特別休假、資遣與職災補償等主要法源。",
    topics: ["salary", "overtime", "leave", "severance", "dispute", "injury"],
    lastChecked: "2026-10-19",
  },
  {
    id: "minimum-wage-2027",
    title: "116 年最低工資調整（行政院核定）",
    agency: "行政院",
    url: "https://www.ey.gov.tw/Page/448DE008087A1971/f56b115b-b12c-4ccd-b15f-816c42bfb1d7",
    description:
      "自 2027 年 1 月 1 日起，月最低工資由 29,500 元調整為 30,900 元、時最低工資由 196 元調整為 205 元。勞動部同步修正勞保、勞退分級表最低一級。",
    topics: ["salary", "minimum-wage", "hourly", "insurance"],
    lastChecked: "2026-12-12",
  },
  {
    id: "minimum-wage-2026",
    title: "115 年最低工資調整公告",
    agency: "勞動部",
    url: "https://www.mol.gov.tw/1607/1632/1633/84947/",
    description:
      "2026 年月最低工資 29,500 元、時最低工資 196 元，以及最低工資適用說明。",
    topics: ["salary", "minimum-wage", "hourly"],
    lastChecked: "2026-10-19",
  },
  {
    id: "labor-insurance-rate",
    title: "勞工保險保險費率及負擔比例",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0005478.html",
    description:
      "勞保普通事故保險費率、勞工/雇主/政府負擔比例與保險費計算依據；薪資工具另合併就業保險 1% 估算。",
    topics: ["salary", "insurance", "labor-insurance"],
    lastChecked: "2026-10-19",
  },
  {
    id: "labor-insurance-brackets",
    title: "勞工保險投保薪資分級表",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0100493.html",
    description:
      "115 年 1 月 1 日起適用之勞工保險投保薪資級距，用於勞保費與給付基準。",
    topics: ["salary", "insurance", "bracket"],
    lastChecked: "2026-05-10",
  },
  {
    id: "employment-insurance",
    title: "就業保險保險費與月投保薪資",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0006443.html",
    description:
      "就業保險投保、保險費與失業給付相關計算基礎。",
    topics: ["severance", "unemployment", "insurance"],
    lastChecked: "2026-10-19",
  },
  {
    id: "nhi-premium",
    title: "全民健康保險一般保險費計算公式",
    agency: "衛生福利部中央健康保險署",
    url: "https://www.nhi.gov.tw/ch/cp-3277-6c895-2588-1.html",
    description:
      "健保投保金額、5.17% 費率、負擔比率、眷屬人數與自付保費公式。",
    topics: ["salary", "insurance", "nhi"],
    lastChecked: "2026-05-10",
  },
  {
    id: "nhi-brackets-2026",
    title: "健保投保金額分級表",
    agency: "衛生福利部中央健康保險署",
    url: "https://www.nhi.gov.tw/ch/cp-19421-f9533-2569-1.html",
    description:
      "115 年 1 月 1 日生效之健保投保金額級距，用於一般保費與薪資單扣款核對。",
    topics: ["salary", "insurance", "nhi", "bracket"],
    lastChecked: "2026-05-10",
  },
  {
    id: "labor-pension-intro",
    title: "勞退新制簡介",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0012933.html",
    description:
      "勞退新制、雇主提繳不低於每月工資 6%、個人專戶與可攜制度說明。",
    topics: ["pension", "salary", "retirement"],
    lastChecked: "2026-05-10",
  },
  {
    id: "labor-pension-brackets-2026",
    title: "勞工退休金月提繳工資分級表",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0013083.html",
    description:
      "116 年 1 月 1 日生效之勞退月提繳工資分級表（62 級），用於雇主提繳 6% 與自願提繳試算。",
    topics: ["pension", "salary", "bracket"],
    lastChecked: "2026-05-10",
  },
  {
    id: "voluntary-pension",
    title: "個人自願提繳退休金",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0108501.htm",
    description:
      "勞工自願提繳 0-6% 勞退、所得稅扣除與適用對象說明。",
    topics: ["pension", "tax", "retirement"],
    lastChecked: "2026-05-07",
  },
  {
    id: "labor-pension-act",
    title: "勞工退休金條例",
    agency: "勞動部勞動法令查詢系統",
    url: "https://laws.mol.gov.tw/FLAW/FLAWDAT01.aspx?id=FL030634",
    description:
      "勞退新制、雇主提繳、個人自願提繳與資遣費制度之法源。",
    topics: ["pension", "severance", "retirement"],
    lastChecked: "2026-10-19",
  },
  {
    id: "minimum-wage-act",
    title: "最低工資法",
    agency: "法務部全國法規資料庫",
    url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0030028",
    description: "最低工資的適用對象、審議程序、約定低於最低工資時以最低工資為準，以及 2 萬至 100 萬元罰則。",
    topics: ["salary", "minimum-wage", "hourly"],
    lastChecked: "2026-10-19",
  },
  {
    id: "rest-day-overtime-faq",
    title: "因應勞動基準法修正常見問答集（114.11.13 版）",
    agency: "臺中市政府勞工局",
    url: encodeURI("https://www.labor.taichung.gov.tw/media/1351846/勞動基準法修正案常見問答集1141125.pdf"),
    description: "休息日出勤依實際時數覈實計算，以時薪 150 元示範 1、6、10 小時的加給金額，並說明特休結算區間。",
    topics: ["overtime", "leave"],
    lastChecked: "2026-10-19",
  },
  {
    id: "natural-disaster-attendance",
    title: "天然災害發生時勞工出勤與工資說明",
    agency: "勞動部",
    url: "https://www.mol.gov.tw/1607/1632/1640/76758/",
    description: "停止上班時勞工未出勤不得視為曠工或扣全勤，雇主宜不扣發工資；仍需出勤者照給工資並宜加給。",
    topics: ["overtime", "salary", "dispute"],
    lastChecked: "2026-10-19",
  },
  {
    id: "occupational-accident-act",
    title: "勞工職業災害保險及保護法",
    agency: "法務部全國法規資料庫",
    url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0050031",
    description: "職災保險傷病給付（前 2 個月全額、第 3 個月起 70%）、失能與死亡給付。",
    topics: ["injury", "insurance"],
    lastChecked: "2026-10-19",
  },
  {
    id: "national-pension-2026",
    title: "國民年金保險月投保金額 115 年 1 月 1 日調整為 21,103 元",
    agency: "衛生福利部",
    url: "https://mohw.gov.tw/cp-16-84487-1.html",
    description: "國保月投保金額依消費者物價指數累計成長率調整，影響保費與各項給付。",
    topics: ["insurance", "retirement"],
    lastChecked: "2026-10-19",
  },
  {
    id: "nhi-supplement-formula",
    title: "補充保險費計算公式",
    agency: "衛生福利部中央健康保險署",
    url: "https://www.nhi.gov.tw/ch/cp-4516-74b0f-2613-1.html",
    description:
      "補充保險費率 2.11%；獎金為全年累計逾當月投保金額 4 倍部分，兼職薪資起扣點為最低工資，執行業務、股利、利息、租金單次 2 萬元，單次上限 1,000 萬元。",
    topics: ["nhi-supplement", "bonus-tax", "insurance", "nhi"],
    lastChecked: "2026-12-11",
  },
  {
    id: "nhi-supplement-handbook",
    title: "全民健康保險扣取及繳納補充保險費實務手冊（115.01 版）",
    agency: "衛生福利部中央健康保險署",
    url: "https://www.nhi.gov.tw/ch/dl-64814-5f26c2b955c24ebbbbf1479877ecfb7e-1.pdf",
    description:
      "補充保險費率自 110 年 1 月 1 日起 2.11%、獎金累計超過 4 倍投保金額的計算範例、各項起扣點與四捨五入規則。",
    topics: ["nhi-supplement", "bonus-tax"],
    lastChecked: "2026-12-11",
  },
  {
    id: "year-end-bonus-withholding",
    title: "年終獎金，領多少要先扣稅？",
    agency: "財政部",
    url: "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=1d6facbaae674fb7b1e15161df56768e",
    description:
      "年終、三節獎金單次發放達薪資所得扣繳稅額表無配偶及受扶養親屬者起扣標準（115、116 年度都是 90,501 元）時，按給付額扣取 5%。",
    topics: ["bonus-tax", "tax"],
    lastChecked: "2026-12-11",
  },
  {
    id: "salary-withholding-rules",
    title: "薪資所得扣繳辦法",
    agency: "財政部主管法規共用系統",
    url: "https://law-out.mof.gov.tw/LawContent.aspx?id=FL005945",
    description: "非每月給付之薪資按給付額扣取 5%；每次給付未達扣繳稅額表起扣點者免予扣繳。",
    topics: ["bonus-tax", "tax"],
    lastChecked: "2026-12-11",
  },
  {
    id: "unemployment-benefit-standard",
    title: "失業給付給付標準及期限",
    agency: "勞動部勞工保險局",
    url: "https://www.bli.gov.tw/0005071.html",
    description:
      "按退保當月起前 6 個月平均月投保薪資 60% 發給，最長 6 個月（45 歲以上或身障 9 個月），受扶養眷屬每人加給 10%、最多 20%。",
    topics: ["unemployment"],
    lastChecked: "2026-12-11",
  },
  {
    id: "employment-insurance-act",
    title: "就業保險法",
    agency: "法務部全國法規資料庫",
    url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0050021",
    description: "失業給付請領資格（第 11 條）、給付標準與期間（第 16 條）與眷屬加給（第 19 條之 1）。",
    topics: ["unemployment", "severance"],
    lastChecked: "2026-12-11",
  },
];

export const DATA_UPDATE_LOG: UpdateRecord[] = [
  {
    date: "2026-12-27",
    title: "標題與內容更新到 2027 年",
    summary:
      "指南、比較頁、工具與文章標題改為 2027；報稅指南改用 115 年度（2027 年 5 月申報）的級距、免稅額與扣除額，加入未成年子女免稅額加成五成、社會保險費不受 24,000 元上限等新規定；國定假日文章加入 2027 年日期表；月薪與時薪比較頁、勞退提繳表清除 2026 年舊數字；薪資單範例更正所得稅預扣。勞保老年年金的請領年齡表原本晚了 4 年，依勞保局公布的出生年次對照表更正；同時更正老年一次金、一次請領老年給付的資格與平均投保薪資算法，以及領過老年給付後不能再加保勞保。退休規劃工具加入老年年金提前請領每年減給 4%、延後請領每年增給 4%（從年齡與 15 年年資都符合後起算）的計算，老年一次金 60 歲後的年資最多計 5 年。勞退自提範例改用月提繳工資級距。年終扣繳起扣點更新為 116 年度（90,501 元，與 115 年度相同）。國民年金 2027 年費率尚未公告，相關頁面維持標示 2026 年。",
    affectedPages: ["/guides/*", "/compare/*", "/tools/*", "/articles/salary-tax-guide-2026", "/articles/holiday-overtime-complete", "/articles/pension-voluntary", "/articles/salary-slip-explained", "/articles/labor-insurance-payout"],
  },
  {
    date: "2026-12-12",
    title: "更新 2027 年最低工資與投保級距",
    summary:
      "依行政院 115 年 10 月 1 日院會通過的最低工資調整，計算工具改用 2027 年 1 月 1 日起月薪 30,900 元、時薪 205 元；勞保第 1 級改為 30,900 元並刪除 30,300 元級，勞退分級表與健保最低級距同步調整。",
    affectedPages: ["/minimum-wage", "/tools/*", "/articles/*", "/compare/*", "/guides/*"],
  },
  {
    date: "2026-12-11",
    title: "新增二代健保補充保費、年終獎金扣繳與失業給付三個試算工具",
    summary:
      "依健保署補充保險費計算公式與實務手冊（費率 2.11%、獎金 4 倍門檻、兼職看最低工資、其他項目單次 2 萬元）、財政部公告的 115 年度非每月薪資扣繳起扣點 90,501 元，以及就業保險法第 16 條、第 19 條之 1，新增三個計算工具。",
    affectedPages: ["/tools/nhi-supplement", "/tools/year-end-bonus-tax", "/tools/unemployment-benefit", "/tools"],
  },
  {
    date: "2026-11-17",
    title: "合併重疊文章、補上作者與查核日期",
    summary:
      "加班費、補休、資遣費與預告工資、居家工作、勞退 6%、勞健保級距、最低工資與特休等主題，原本各有 2～3 篇內容重疊的文章，合併成一篇完整說明，舊網址轉到合併後的頁面；最低工資文章併入最低工資專頁。合併時重新查核法條，修正居家工作與時薪文章中的錯誤說明（例如最低工資法自 2025 年起施行、罰鍰為 2 萬至 100 萬元）。文章頁改列整理者、發布日期與最後查核日期。",
    affectedPages: ["/articles/*", "/minimum-wage", "/about", "/editorial-policy"],
  },
  {
    date: "2026-10-19",
    title: "全站法規查核與內容整併",
    summary:
      "修正休息日加班費（107 年 3 月起依實際時數計算，已刪除 4/8/12 規則）、國定假日出勤（8 小時內加給 1 日工資）、特休滿 10 年 16 日、颱風出勤加給屬勸導性規定、職災傷病給付前 2 個月全額等內容；更正勞健保級距表、國保月投保金額與最低工資相關說明；所有工具頁補上法源、試算範例與常見錯誤；29 篇僅數字不同的試算文章整併至主題文章並設為不索引。",
    affectedPages: ["/tools/*", "/guides/*", "/compare/*", "/minimum-wage", "/articles/*"],
  },
  {
    date: "2026-05-10",
    title: "新增熱門問題與情境入口資料核對",
    summary:
      "核對 115 年最低工資、勞保投保薪資分級表、健保投保金額分級表與勞退月提繳工資分級表，補上熱門問題與情境入口使用的官方來源。",
    affectedPages: ["/questions", "/scenarios", "/sources", "/articles/*", "/tools/*"],
  },
  {
    date: "2026-05-07",
    title: "建立官方來源與更新紀錄中心",
    summary:
      "補上勞基法、最低工資、勞保、健保、勞退等官方來源，供工具頁與文章查證。",
    affectedPages: ["/sources", "/about", "/tools/*", "/articles/*"],
  },
  {
    date: "2026-04-07",
    title: "2026 年勞動法規資料第一版",
    summary:
      "建立 2026 年最低工資、勞保、健保、勞退與核心工具計算基礎。",
    affectedPages: ["/tools/salary", "/tools/overtime", "/tools/severance"],
  },
];

export function getSourcesByTopic(topic: string) {
  return OFFICIAL_SOURCES.filter((source) => source.topics.includes(topic));
}
