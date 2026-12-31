import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { TakeHomePayCalculator } from "@/components/en/TakeHomePayCalculator";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enWebApplicationSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, FOREIGN_WORKER_SOURCES as S, nonResidentReducedRateThreshold } from "@/data/foreign-workers";
import { LABOR_CONSTANTS } from "@/data/constants";
import { ntd } from "@/components/en/fields";

const PATH = "/en/take-home-pay";
const TITLE = "Take-home pay calculator for foreigners working in Taiwan";
const DESCRIPTION =
  "Turn a Taiwan salary into take-home pay: labor insurance, National Health Insurance, labor pension and income tax withheld, worked out for your visa situation and tax residency.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan take-home pay calculator for foreigners (2027)",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/tools/salary",
  keywords: ["Taiwan salary calculator", "Taiwan net salary", "take home pay Taiwan", "Taiwan payroll deductions foreigner"],
});

const FAQ = [
  {
    question: "Why is my labor insurance lower than my Taiwanese colleague's?",
    answer:
      "Most foreigners are not covered by employment insurance, which is 1% of the insured salary. From 1 January 2027 ordinary labor insurance is 12% on a capped NT$45,800 basis; covered workers also pay employment insurance at 1% on its separate basis capped at NT$50,600. You pay 20% of each applicable premium. From 2026, foreign professionals with permanent residency and foreigners married to Taiwanese nationals do pay employment insurance.",
  },
  {
    question: "Does my employer have to pay into a pension for me?",
    answer:
      "Only if you are covered by the Labor Pension Act. Since 1 January 2026 that includes foreign professionals on white-collar work permits, in addition to permanent residents and foreign spouses of Taiwanese nationals. Migrant workers in factory, construction, care or farming jobs are still not covered.",
  },
  {
    question: "How much income tax is taken from my first paychecks?",
    answer: `Until you have stayed 183 days in the calendar year you are treated as a non-resident. Your employer withholds 18%, or 6% if your monthly salary is no more than 1.5 times the minimum wage (${ntd(nonResidentReducedRateThreshold())} from 2027). Once you pass 183 days, you become a resident for that year and can claim back the difference when you file in May.`,
  },
  {
    question: "Is the result exactly what my payslip will show?",
    answer:
      "It should be close, but your payslip can differ. Insurance is charged on the insured salary bracket your employer reports, not your exact salary. Your employer may also deduct board, lodging or union fees, and resident tax is withheld by a table rather than by the annual estimate shown here.",
  },
];

export default function TakeHomePayPage() {
  return (
    <>
      <JsonLd data={enWebApplicationSchema({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Pay calculator"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/tools/salary"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "Minimum wage 2027", value: `${ntd(LABOR_CONSTANTS.minimumMonthlyWage)} / month` },
          { label: "Labor insurance, you pay", value: "20% of 12%; plus EI if covered" },
          { label: "NHI, you pay", value: "30% of 5.17%" },
          { label: "Non-resident tax", value: "6% or 18%" },
        ]}
        tool={<TakeHomePayCalculator />}
        faq={FAQ}
        sources={[S.laborInsuranceRate2027, S.employmentInsuranceBrackets2027, S.employmentInsuranceRounding, S.employmentInsuranceForeign, S.employmentInsurancePr2026, S.pensionForeignProfessionals, S.nhiEmployees, S.alienTax, S.minimumWage2027]}
        related={[
          { href: "/en/labor-insurance", label: "Labor insurance, NHI and pension explained" },
          { href: "/en/income-tax", label: "Income tax for foreigners" },
          { href: "/en/minimum-wage", label: "Minimum wage 2027" },
          { href: "/en/overtime", label: "Overtime pay calculator" },
        ]}
      >
        <h2>What comes out of a Taiwan paycheck</h2>
        <p>
          A salaried employee in Taiwan normally sees four deductions: labor insurance, National Health Insurance (NHI),
          income tax withheld at source, and, if you choose, a voluntary pension contribution. Your employer pays more on
          top of your salary for the same schemes, plus a pension contribution of at least 6% if you are covered.
        </p>
        <p>
          What is different for foreigners is which of these apply to you. The answer depends on the kind of work permit
          you hold, whether you have permanent residency, whether you are married to a Taiwanese national, and how long
          you have been in Taiwan this calendar year. The calculator asks for exactly those things.
        </p>

        <h2>The deductions, one by one</h2>
        <h3>Labor insurance</h3>
        <p>
          Every employee of a company with five or more workers must be enrolled, foreigners included. The premium is
          charged at 12% on the ordinary labor insurance bracket, capped at {ntd(45_800)} a month from 1 January 2027 (11.5% in 2026).
          Eligible workers also pay employment insurance at 1% on its separate bracket, capped at {ntd(50_600)} from 2027.
          You pay 20% of each applicable premium, your employer 70% and the government 10%. Each employee and employer share is rounded separately.
        </p>
        <h3>National Health Insurance</h3>
        <p>
          If you hold a work permit, your employer enrolls you in NHI from your first day of work; there is no six-month
          wait. The rate is 5.17% of the insured salary and you pay 30% of it, plus the same amount again for each
          dependant you enroll under you, up to three.
        </p>
        <h3>Labor pension</h3>
        <p>
          If the Labor Pension Act covers you, your employer must put at least 6% of your insured wage into a personal
          pension account each month. That money is not taken from your salary. You can add up to 6% of your own, and
          that part is deducted from your taxable income. See{" "}
          <Link href="/en/labor-insurance">who the pension covers</Link>.
        </p>
        <h3>Income tax</h3>
        <p>
          Non-residents have a flat rate withheld: 6% when the monthly salary is at most 1.5 times the minimum wage, 18%
          above that, with no deductions. Residents are taxed on a progressive scale from 5% to 40% after exemptions and
          deductions, so most pay far less. The calculator shows a resident&apos;s tax as one twelfth of the estimated
          annual bill. The <Link href="/en/income-tax">income tax guide</Link> explains the 183-day rule.
        </p>

        <h2>A worked example</h2>
        <p>
          A foreign software engineer not covered by employment insurance, earning {ntd(60_000)} a month, a tax resident, no dependants. Labor insurance is
          charged on the top bracket of {ntd(45_800)}: 12% × 20% gives {ntd(1_099)}. NHI on the {ntd(60_800)} bracket:
          5.17% × 30% gives {ntd(943)}. A single resident earning {ntd(720_000)} a year has {ntd(256_000)} left after the
          exemption, standard deduction and salary deduction, taxed at 5%: {ntd(12_800)} a year, about {ntd(1_067)} a
          month. Take-home pay is about {ntd(56_891)}, and the employer pays 6% of {ntd(60_800)}, {ntd(3_648)}, into the
          engineer&apos;s pension account on top.
        </p>
        <p>
          The same salary paid to a non-resident in the first months of the year has 18% withheld, {ntd(10_800)}, until
          the employee passes 183 days and the year is settled at filing.
        </p>
      </EnPageShell>
    </>
  );
}
