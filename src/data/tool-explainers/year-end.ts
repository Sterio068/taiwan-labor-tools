import { LABOR_CONSTANTS } from "@/data/constants";
import { calculateBonusSupplement, calculateSingleSupplement } from "@/lib/calculations/nhi-supplement";
import {
  calculateUnemploymentBenefit,
  EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY,
} from "@/lib/calculations/unemployment";
import { calculateYearEndBonusWithholding } from "@/lib/calculations/year-end-bonus-tax";
import { formatMoney } from "@/lib/format";
import { lawArticleUrl, PCODE, type ToolExplainerContent } from "./types";

const YEAR_END_CHECKED_AT = "2026-12-11";

const NHI_SUPPLEMENT_FORMULA_URL = "https://www.nhi.gov.tw/ch/cp-4516-74b0f-2613-1.html";
const NHI_SUPPLEMENT_HANDBOOK_URL =
  "https://www.nhi.gov.tw/ch/dl-64814-5f26c2b955c24ebbbbf1479877ecfb7e-1.pdf";
const MOF_YEAR_END_BONUS_URL =
  "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=1d6facbaae674fb7b1e15161df56768e";
const SALARY_WITHHOLDING_RULES_URL = "https://law-out.mof.gov.tw/LawContent.aspx?id=FL005945";
const BLI_UNEMPLOYMENT_STANDARD_URL = "https://www.bli.gov.tw/0006460.html";
const BLI_INSURED_SALARY_TABLE_URL = "https://www.bli.gov.tw/Files/26857";

const nhiAct = (article: string) => lawArticleUrl(PCODE.nhi, article);
const employmentAct = (article: string) => lawArticleUrl(PCODE.employmentInsurance, article);

const rate = `${(LABOR_CONSTANTS.nhiSupplementRate * 100).toFixed(2)}%`;
const thresholdRocYear = LABOR_CONSTANTS.nonFixedSalaryWithholdingThresholdYear - 1911;
const taxThreshold = formatMoney(LABOR_CONSTANTS.nonFixedSalaryWithholdingThreshold);

// ── 二代健保補充保費 ──────────────────────────────────────────
const bonusExample = calculateBonusSupplement({ insuredAmount: 45_800, payment: 200_000 });
const secondBonus = calculateBonusSupplement({
  insuredAmount: 45_800,
  previousBonusesThisYear: 200_000,
  payment: 50_000,
});
const partTimeExample = calculateSingleSupplement("part-time", 35_000);
const rentExample = calculateSingleSupplement("rent", 25_000);

const nhiSupplement: ToolExplainerContent = {
  heading: "二代健保補充保費計算機算的是什麼",
  intro: [
    `補充保險費是全民健康保險法第 31 條規定、在一般保費之外另外計收的健保費。扣費義務人（公司、銀行、承租人等）在給付時先扣下來，費率目前是 ${rate}（110 年 1 月 1 日起）。計算機依健保署「補充保險費計算公式」，分成六種所得計算。`,
    `高額獎金看的是「同一投保單位、全年累計」：給付時當年度累計獎金超過給付當月投保金額 4 倍的部分才要扣，而且每次扣的費基不超過該次獎金。兼職薪資（不是投保單位發的薪水）單次給付達當年度最低工資就以全額計，${LABOR_CONSTANTS.year} 年為 ${formatMoney(LABOR_CONSTANTS.minimumMonthlyWage)} 元、${LABOR_CONSTANTS.previousYear} 年為 ${formatMoney(LABOR_CONSTANTS.previousMinimumMonthlyWage)} 元。`,
    "執行業務收入、股利、利息、租金單次給付達 2 萬元，就以全額計收；任何一項單次給付超過 1,000 萬元的部分都免扣。保險費以元為單位，角以下四捨五入。",
  ],
  legalBasis: [
    {
      label: "全民健康保險法第 31 條",
      text: "六類所得由扣費義務人於給付時扣取補充保險費；單次給付逾 1,000 萬元之部分及未達一定金額者免扣。",
      url: nhiAct("31"),
    },
    {
      label: "健保署：補充保險費計算公式",
      text: `各項所得 × ${rate}；獎金為全年累計逾當月投保金額 4 倍部分，兼職薪資起扣點為最低工資，其餘項目單次 2 萬元。`,
      url: NHI_SUPPLEMENT_FORMULA_URL,
    },
    {
      label: "健保署：扣取及繳納補充保險費實務手冊（115.01 版）",
      text: "獎金累計超過 4 倍投保金額時，以本次獎金或累計超過部分較低者為費基；附多筆獎金的計算範例。",
      url: NHI_SUPPLEMENT_HANDBOOK_URL,
    },
  ],
  examples: [
    {
      title: "試算範例：投保金額 45,800 元，年終 200,000 元",
      scenario: "小李的健保投保金額 45,800 元，今年第一次領獎金，就是 1 月發的年終 200,000 元；同年稍後又領到 50,000 元績效獎金。",
      steps: [
        `門檻：45,800 × 4 = ${formatMoney(bonusExample.threshold)} 元。`,
        `年終累計 200,000 元，超過 ${formatMoney(bonusExample.excessOverThreshold)} 元，補充保費 ${formatMoney(bonusExample.base)} × ${rate} = ${formatMoney(bonusExample.premium)} 元。`,
        `之後的績效獎金：累計 ${formatMoney(secondBonus.cumulativeBonuses)} 元，已超過門檻，費基取本次 ${formatMoney(secondBonus.base)} 元，補充保費 ${formatMoney(secondBonus.premium)} 元。`,
      ],
      result: "獎金補充保費看全年累計，前面沒扣到，後面發的獎金可能整筆都要扣。",
    },
    {
      title: "試算範例：兼職 35,000 元、出租 25,000 元",
      scenario: `小陳在另一家公司兼職，單月領 35,000 元；另把車位租給公司，每月租金 25,000 元。`,
      steps: [
        `兼職薪資達 ${formatMoney(partTimeExample.threshold)} 元起扣點，全額計：35,000 × ${rate} = ${formatMoney(partTimeExample.premium)} 元。`,
        `租金達 2 萬元起扣點，全額計：25,000 × ${rate} = ${formatMoney(rentExample.premium)} 元。`,
      ],
      result: "單次給付型項目一旦達到起扣點，就是整筆計費，不是只算超過的部分。",
    },
  ],
  mistakes: [
    {
      title: "以為獎金只看同一個月",
      body: "獎金門檻是全年累計，不是單月。每年 1 月重新累計；同一年度先發的三節、績效獎金都要算進去。",
    },
    {
      title: "以為兼職只扣超過最低工資的部分",
      body: "兼職薪資、執行業務、股利、利息、租金都是「單次給付達起扣點就全額計收」，和獎金只算超過部分不同。",
    },
    {
      title: "忽略免扣身分",
      body: "以職業工會等第二類身分投保者的薪資所得、以執行業務所得為投保金額者的執行業務收入、已列入投保金額的股利不另扣；符合健保法第 100 條的經濟弱勢者，單次給付未達最低工資也免扣。",
    },
  ],
  prepare: ["薪資單或健保快易通 APP 上的健保投保金額。", "今年同一公司已發的獎金明細。", "兼職、租金、股利等每次給付的金額與給付日。"],
  readNext: [
    { label: "二代健保補充保費完全攻略", href: "/articles/nhi-supplement-premium" },
    { label: "年終獎金扣繳試算", href: "/tools/year-end-bonus-tax" },
    { label: "投保級距查詢", href: "/tools/insurance-bracket" },
  ],
  checkedAt: YEAR_END_CHECKED_AT,
};

// ── 年終獎金扣繳 ────────────────────────────────────────────
const smallBonus = calculateYearEndBonusWithholding({ bonus: 80_000, nhiInsuredAmount: 45_800 });
const midBonus = calculateYearEndBonusWithholding({ bonus: 100_000, nhiInsuredAmount: 45_800 });
const bigBonus = calculateYearEndBonusWithholding({ bonus: 200_000, nhiInsuredAmount: 45_800 });

const yearEndBonusTax: ToolExplainerContent = {
  heading: "年終獎金扣繳試算算的是什麼",
  intro: [
    `年終、三節獎金屬於「非每月給付之薪資」。依薪資所得扣繳辦法，單次給付金額達財政部公告的「薪資所得扣繳稅額表」無配偶及受扶養親屬者起扣點時，公司要按給付額預扣 5%；未達起扣點免扣。財政部公告的最新起扣點是 ${thresholdRocYear} 年度 ${taxThreshold} 元。`,
    "這 5% 是預扣，不是最後要繳的稅。隔年 5 月申報綜合所得稅時，年終會併入全年薪資計算，扣繳稅額可以抵繳應納稅額，多退少補。",
    `同一筆年終也要看二代健保：同一投保單位全年累計獎金超過發放當月健保投保金額 4 倍的部分，要扣 ${rate} 補充保費。計算機把兩項扣款一起算，得出實際入帳金額。`,
  ],
  legalBasis: [
    {
      label: "薪資所得扣繳辦法第 6、7 條",
      text: "非每月給付之薪資按給付額扣取 5%；每次給付金額未達扣繳稅額表無配偶及受扶養親屬者之起扣點者免扣。",
      url: SALARY_WITHHOLDING_RULES_URL,
    },
    {
      label: "財政部：年終獎金，領多少要先扣稅？",
      text: "當次發放金額達起扣標準者按 5% 扣繳，次月 10 日前繳庫；未達起扣標準免扣，但仍要列單申報。",
      url: MOF_YEAR_END_BONUS_URL,
    },
    {
      label: "全民健康保險法第 31 條",
      text: "所屬投保單位給付全年累計逾當月投保金額 4 倍部分之獎金，應扣取補充保險費。",
      url: nhiAct("31"),
    },
  ],
  examples: [
    {
      title: "試算範例：投保金額 45,800 元，年終 80,000、100,000、200,000 元",
      scenario: "三位同事健保投保金額都是 45,800 元，今年都沒有領過其他獎金。",
      steps: [
        `年終 80,000 元：未達 ${taxThreshold} 元起扣點，免扣稅；也未超過 183,200 元，免補充保費，入帳 ${formatMoney(smallBonus.netBonus)} 元。`,
        `年終 100,000 元：預扣 5% = ${formatMoney(midBonus.taxWithheld)} 元；補充保費 0 元，入帳 ${formatMoney(midBonus.netBonus)} 元。`,
        `年終 200,000 元：預扣 ${formatMoney(bigBonus.taxWithheld)} 元；超過 183,200 元的 16,800 元扣補充保費 ${formatMoney(bigBonus.nhi.premium)} 元，入帳 ${formatMoney(bigBonus.netBonus)} 元。`,
      ],
      result: "年終一次領越多，越可能同時被預扣 5% 稅與補充保費；預扣的稅在報稅時再多退少補。",
    },
  ],
  mistakes: [
    {
      title: "把 5% 當成年終的最終稅率",
      body: "5% 只是給付時預扣。全年所得適用 5% 稅率的人報稅時可能幾乎不用補，適用 12% 以上稅率的人則可能要補稅。",
    },
    {
      title: "用每月薪水的起扣標準判斷年終",
      body: "年終是非每月給付的薪資，不併入當月薪資查扣繳稅額表，而是單獨看這筆金額有沒有達到起扣點。",
    },
    {
      title: "跨年度發放沒注意年度",
      body: "隔年 1、2 月才發的年終，屬於發放那一年的所得，適用發放年度公告的起扣點；補充保費的全年累計也從那一年重新算。",
    },
  ],
  prepare: ["年終發放金額與預計發放日。", "薪資單上的健保投保金額。", "同一年度已領的三節、績效獎金。"],
  readNext: [
    { label: "年終獎金是法定的嗎？", href: "/articles/year-end-bonus" },
    { label: "二代健保補充保費計算機", href: "/tools/nhi-supplement" },
    { label: "年終獎金計算機", href: "/tools/bonus" },
  ],
  checkedAt: YEAR_END_CHECKED_AT,
};

// ── 失業給付 ────────────────────────────────────────────────
const youngWorker = calculateUnemploymentBenefit({ averageInsuredSalary: 36_300, ageAtSeparation: 32 });
const seniorWorker = calculateUnemploymentBenefit({
  averageInsuredSalary: EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY,
  ageAtSeparation: 48,
  dependents: 2,
});
const maxInsured = formatMoney(EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY);
const maxBaseMonthly = formatMoney(
  calculateUnemploymentBenefit({ averageInsuredSalary: EMPLOYMENT_INSURANCE_MAX_INSURED_SALARY, ageAtSeparation: 30 })
    .monthlyBenefit,
);

const unemploymentBenefit: ToolExplainerContent = {
  heading: "失業給付試算算的是什麼",
  intro: [
    "失業給付是就業保險的給付。依就業保險法第 16 條，按申請人離職退保當月起前 6 個月的平均月投保薪資 60% 按月發給，最長 6 個月；退保時已年滿 45 歲，或領有身心障礙證明者，最長 9 個月。",
    "第 19 條之 1 另有眷屬加給：請領期間有無工作收入的配偶、父母、未成年子女或身心障礙子女受扶養，每 1 人加給平均月投保薪資 10%，最多加到 20%，也就是最高領 80%。",
    `平均月投保薪資是最近 6 個月就業保險月投保薪資合計除以 6。2027 年起依就業保險專用分級表，最高一級 ${maxInsured} 元；實際六個月平均達該金額時，基本給付每月 ${maxBaseMonthly} 元。2026 年最高一級仍為 45,800 元；跨年逐月依實際投保紀錄，不回溯重算。實際資格、金額與月數以勞動部勞動力發展署及勞保局核定為準。`,
  ],
  legalBasis: [
    {
      label: "就業保險法第 11 條",
      text: "非自願離職、退保前 3 年內保險年資合計滿 1 年，具工作能力與意願，向公立就業服務機構辦理求職登記後仍無法推介就業或安排職業訓練者可請領。",
      url: employmentAct("11"),
    },
    {
      label: "就業保險法第 16 條",
      text: "按退保當月起前 6 個月平均月投保薪資 60% 按月發給，最長 6 個月；45 歲以上或領有身心障礙證明者最長 9 個月。",
      url: employmentAct("16"),
    },
    {
      label: "就業保險法第 19 條之 1",
      text: "受扶養眷屬每 1 人加給平均月投保薪資 10%，最多計至 20%。",
      url: employmentAct("19-1"),
    },
    {
      label: "勞工保險局：失業給付給付標準及期限",
      text: "失業給付按實際平均月投保薪資 60% 發給，眷屬加給最多 20%；2026 年舊制等待 14 日、2027 年新制等待 7 日，跨年適用規則以勞保局核定為準。",
      url: BLI_UNEMPLOYMENT_STANDARD_URL,
    },
    {
      label: "勞工保險局：就業保險投保薪資分級表（116 年 1 月 1 日起適用）",
      text: `最高一級月投保薪資 ${maxInsured} 元；就業保險依此表申報月投保薪資。`,
      url: BLI_INSURED_SALARY_TABLE_URL,
    },
  ],
  examples: [
    {
      title: `試算範例：平均月投保薪資 36,300 元，32 歲`,
      scenario: "阿明被公司資遣，離職前 6 個月月投保薪資都是 36,300 元，沒有受扶養眷屬。",
      steps: [
        `每月給付：36,300 × 60% = ${formatMoney(youngWorker.monthlyBenefit)} 元。`,
        `未滿 45 歲，最長 ${youngWorker.maxMonths} 個月，合計最多 ${formatMoney(youngWorker.maxTotal)} 元。`,
      ],
      result: "給付按月發給，最長 6 個月；實際發給月數與金額以勞動力發展署及勞保局核定為準。",
    },
    {
      title: `試算範例：投保薪資 ${maxInsured} 元，48 歲、扶養 2 人`,
      scenario: "阿華實際六個月就保月投保薪資均為 50,600 元，48 歲被資遣，配偶與未成年子女都沒有工作收入。此非所有 2027 年初離職者適用情境。",
      steps: [
        `平均月投保薪資以 ${maxInsured} 元計。`,
        `給付比例 60% + 2 × 10% = ${seniorWorker.ratePercent}%，每月 ${formatMoney(seniorWorker.monthlyBenefit)} 元。`,
        `年滿 45 歲最長 ${seniorWorker.maxMonths} 個月，合計最多 ${formatMoney(seniorWorker.maxTotal)} 元。`,
      ],
      result: "眷屬加給最多 20%，第 3 位眷屬起不再增加。",
    },
  ],
  mistakes: [
    {
      title: "自請離職也想領失業給付",
      body: "失業給付限非自願離職，例如雇主依勞基法第 11 條資遣、關廠歇業，或勞工依第 14 條因雇主違法而離職。合意離職、自請離職原則上不符合。",
    },
    {
      title: "用實際月薪直接乘 60%",
      body: "算的是就業保險的「月投保薪資」，不是實際月薪，而且有最高一級上限；雇主若低報投保薪資，給付也會變少。",
    },
    {
      title: "領滿後很快又失業，以為能再領一樣久",
      body: "領滿給付期間後 2 年內再次請領，以原給付期間的二分之一為限；領滿後保險年資也重新起算。",
    },
  ],
  prepare: ["非自願離職證明書。", "勞保局 e 化服務查到的最近 6 個月月投保薪資。", "受扶養眷屬的戶口名簿等證明文件。"],
  readNext: [
    { label: "失業給付怎麼領？資格金額期限全解析", href: "/articles/unemployment-benefits" },
    { label: "資遣費計算機", href: "/tools/severance" },
    { label: "非自願離職證明拿不到怎麼辦？", href: "/articles/involuntary-separation-certificate" },
  ],
  checkedAt: "2026-12-31",
};

export const YEAR_END_EXPLAINERS: Record<string, ToolExplainerContent> = {
  "nhi-supplement": nhiSupplement,
  "year-end-bonus-tax": yearEndBonusTax,
  "unemployment-benefit": unemploymentBenefit,
};
