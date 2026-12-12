import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enArticleSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, EN_LAST_CHECKED_ISO, FOREIGN_WORKER_SOURCES as S, nonResidentReducedRateThreshold } from "@/data/foreign-workers";
import { LABOR_CONSTANTS as C } from "@/data/constants";
import { ntd } from "@/components/en/fields";

const PATH = "/en/minimum-wage";
const TITLE = "Taiwan minimum wage 2027: NT$30,900 a month, NT$205 an hour";
const DESCRIPTION =
  "Taiwan's minimum wage rises on 1 January 2027. The new monthly and hourly figures, who they cover, who they leave out, and how the increase changes insurance and tax for foreign workers.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan minimum wage 2027 (NT$30,900 / NT$205 per hour)",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/minimum-wage",
  keywords: ["Taiwan minimum wage 2027", "Taiwan minimum wage foreign workers", "Taiwan hourly minimum wage"],
});

const monthlyRise = C.minimumMonthlyWage - C.previousMinimumMonthlyWage;
const hourlyRise = C.minimumHourlyWage - C.previousMinimumHourlyWage;

const FAQ = [
  {
    question: "Does the minimum wage apply to foreign migrant workers?",
    answer:
      "Yes, for migrant workers covered by the Labor Standards Act, such as those in factories, construction and care institutions. Live-in caregivers and domestic helpers employed by households are not covered by the Act, so the minimum wage does not apply to them; their pay is set separately.",
  },
  {
    question: "Does overtime count towards the minimum wage?",
    answer:
      "No. The minimum wage is for normal working hours. Overtime pay, and pay for work on rest days or holidays, is on top of it.",
  },
  {
    question: "My contract says less than the minimum wage. Is it valid?",
    answer:
      "Any agreed wage below the minimum wage is replaced by the minimum wage by law. An employer who pays less can be fined between NT$20,000 and NT$1,000,000. You can call the Ministry of Labor's 1955 hotline, which answers in several languages.",
  },
];

export default function MinimumWagePage() {
  return (
    <>
      <JsonLd data={enArticleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, dateModified: EN_LAST_CHECKED_ISO })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Minimum wage"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/minimum-wage"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "Monthly, from 1 Jan 2027", value: ntd(C.minimumMonthlyWage) },
          { label: "Hourly, from 1 Jan 2027", value: ntd(C.minimumHourlyWage) },
          { label: "Monthly in 2026", value: ntd(C.previousMinimumMonthlyWage) },
          { label: "Hourly in 2026", value: ntd(C.previousMinimumHourlyWage) },
        ]}
        faq={FAQ}
        sources={[S.minimumWage2027, S.minimumWageExclusions, S.laborStandardsAct, S.alienTax]}
        related={[
          { href: "/en/take-home-pay", label: "What a minimum-wage worker takes home" },
          { href: "/en/overtime", label: "Overtime pay calculator" },
          { href: "/en/income-tax", label: "Income tax for foreigners" },
        ]}
      >
        <h2>The new figures</h2>
        <p>
          From 1 January 2027 the minimum monthly wage in Taiwan is {ntd(C.minimumMonthlyWage)}, up {ntd(monthlyRise)}{" "}
          from {ntd(C.previousMinimumMonthlyWage)}. The minimum hourly wage is {ntd(C.minimumHourlyWage)}, up{" "}
          {ntd(hourlyRise)} from {ntd(C.previousMinimumHourlyWage)}. The Ministry of Labor announced both figures in
          September 2026 after the Executive Yuan approved them.
        </p>
        <p>
          The monthly figure applies to full-time workers paid by the month. The hourly figure applies to anyone paid by the
          hour, including part-time workers and students.
        </p>

        <h2>Who it covers, and who it does not</h2>
        <p>
          The minimum wage applies to every worker covered by the Labor Standards Act, whatever their nationality. That
          includes foreign migrant workers in factories, construction, care institutions and farming, and foreign
          professionals in white-collar jobs.
        </p>
        <p>
          It does not apply to live-in caregivers and domestic helpers who work for households, because the Labor
          Standards Act does not cover that work. Their monthly pay is set separately and is lower than the minimum wage.
        </p>

        <h2>What the rise changes for foreign workers</h2>
        <h3>Your non-resident tax line moves up</h3>
        <p>
          Non-residents have 6% tax withheld if their monthly salary is no more than 1.5 times the minimum wage, and 18%
          above that. With the new minimum wage, that line rises to {ntd(nonResidentReducedRateThreshold())} a month. A
          migrant worker earning the minimum wage stays well inside the 6% rate. See{" "}
          <Link href="/en/income-tax">income tax for foreigners</Link>.
        </p>
        <h3>Insurance premiums rise a little</h3>
        <p>
          Labor insurance and NHI are charged on insured salary brackets, and the lowest full-time bracket follows the
          minimum wage. A worker on the minimum wage will pay slightly more for both from January. The{" "}
          <Link href="/en/take-home-pay">take-home pay calculator</Link> uses the 2027 figures.
        </p>
        <h3>Overtime pay rises with it</h3>
        <p>
          Overtime is calculated from your hourly wage, which is your monthly wage divided by 240. At the minimum wage that
          base is {ntd(Math.round(C.minimumMonthlyWage / 240))} an hour, so each overtime hour is worth more from January.
        </p>
      </EnPageShell>
    </>
  );
}
