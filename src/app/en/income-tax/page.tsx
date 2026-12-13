import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { IncomeTaxEstimator } from "@/components/en/IncomeTaxEstimator";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enWebApplicationSchema } from "@/lib/seo-en";
import {
  EN_LAST_CHECKED,
  FOREIGN_WORKER_SOURCES as S,
  RESIDENT_TAX_2026 as T,
  minimumMonthlyWageForYear,
  nonResidentReducedRateThreshold,
} from "@/data/foreign-workers";
import { ntd } from "@/components/en/fields";

const PATH = "/en/income-tax";
const TITLE = "Income tax for foreigners working in Taiwan";
const DESCRIPTION =
  "The 183-day residency rule, the 6% and 18% withholding rates for non-residents, and an estimate of a resident's tax for 2026 income, filed in May 2027.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan income tax for foreigners: 183-day rule and 2026 tax calculator",
  description: DESCRIPTION,
  path: PATH,
  keywords: ["Taiwan income tax foreigner", "Taiwan 183 days tax", "Taiwan non-resident tax 18%", "Taiwan tax calculator 2026"],
});

const threshold = nonResidentReducedRateThreshold();
const taxYearMinimumWage = minimumMonthlyWageForYear(T.taxYear);
const taxYearThreshold = nonResidentReducedRateThreshold(taxYearMinimumWage);

const FAQ = [
  {
    question: "When do I become a Taiwan tax resident?",
    answer:
      "A foreigner without a household registration in Taiwan becomes a resident for a calendar year once they have stayed in Taiwan for 183 days or more in that year. The count restarts every 1 January.",
  },
  {
    question: "I arrived in July. Will I be a resident this year?",
    answer:
      "Only if you reach 183 days before 31 December. Someone arriving in early July can still make it; someone arriving in mid-July usually cannot. Until then, and for the whole year if you never reach 183 days, the non-resident rates apply.",
  },
  {
    question: "Do non-residents need to file a return?",
    answer:
      "Usually not. When all of a non-resident's Taiwan income is salary taxed at source, the tax withheld is final. A non-resident with income that was not withheld must file before leaving Taiwan or by the normal deadline.",
  },
  {
    question: "I am leaving Taiwan for good in the middle of the year. What do I do?",
    answer:
      "Residents who leave before the May filing period and do not expect to return that year must file a return for that year before they depart. Ask your employer for your withholding statement first.",
  },
];

const brackets = [
  { range: `Up to ${ntd(T.brackets[0].upTo)}`, rate: "5%" },
  { range: `${ntd(T.brackets[0].upTo + 1)} to ${ntd(T.brackets[1].upTo)}`, rate: "12%" },
  { range: `${ntd(T.brackets[1].upTo + 1)} to ${ntd(T.brackets[2].upTo)}`, rate: "20%" },
  { range: `${ntd(T.brackets[2].upTo + 1)} to ${ntd(T.brackets[3].upTo)}`, rate: "30%" },
  { range: `Over ${ntd(T.brackets[3].upTo)}`, rate: "40%" },
];

export default function IncomeTaxPage() {
  return (
    <>
      <JsonLd data={enWebApplicationSchema({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Income tax"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "Residency", value: "183 days in a calendar year" },
          { label: "Non-resident rate", value: `6% up to ${ntd(threshold)} a month, then 18%` },
          { label: "Resident rates", value: "5% to 40%" },
          { label: "Filing", value: "May each year" },
        ]}
        tool={<IncomeTaxEstimator />}
        faq={FAQ}
        sources={[S.alienTax, S.taxYear2026, S.nonResidentThreshold2026, S.minimumWage2027]}
        related={[
          { href: "/en/take-home-pay", label: "Take-home pay calculator" },
          { href: "/en/labor-insurance", label: "Labor insurance, NHI and pension" },
        ]}
      >
        <h2>Resident or non-resident: the 183-day rule</h2>
        <p>
          Taiwan taxes foreigners in one of two ways, decided separately for each calendar year. If you stay in Taiwan for
          183 days or more in the year, you are a resident for that year and taxed like a Taiwanese national: on a
          progressive scale, with exemptions and deductions, by filing a return in May of the following year. If you stay
          less than 183 days, you are a non-resident and tax is withheld from each payment at a flat rate.
        </p>
        <p>
          In your first year this means your employer starts by withholding at the non-resident rate. Once you pass 183
          days, the year is settled as a resident year when you file, and tax withheld beyond what you owe is refunded.
        </p>

        <h2>Non-resident withholding: 6% or 18%</h2>
        <p>
          The standard rate on a non-resident&apos;s salary is 18%. If your monthly salary is no more than 1.5 times the
          minimum monthly wage, the rate is 6% instead. With the minimum wage at {ntd(30_900)} from 1 January 2027, that
          line is {ntd(threshold)} a month. For salary paid in {T.taxYear}, when the minimum wage was{" "}
          {ntd(taxYearMinimumWage)}, the line was {ntd(taxYearThreshold)}, and the calculator above uses that{" "}
          {T.taxYear} line. Non-residents get no exemptions or deductions, so the rate applies to the
          whole salary.
        </p>

        <h2>How a resident&apos;s tax is worked out</h2>
        <p>
          For income earned in {T.taxYear} and filed in {T.filingMonth}, a resident subtracts the following from total
          income before tax is applied:
        </p>
        <ul>
          <li>a personal exemption of {ntd(T.personalExemption)} for each person on the return ({ntd(T.personalExemptionAge70)} from age 70);</li>
          <li>a standard deduction of {ntd(T.standardDeductionSingle)}, or {ntd(T.standardDeductionMarried)} for a married couple, unless itemised deductions are higher;</li>
          <li>a salary special deduction of up to {ntd(T.salarySpecialDeduction)} for each earner.</li>
        </ul>
        <p>What is left, the net taxable income, is taxed in these bands:</p>
        <div className="overflow-x-auto">
          <table>
            <caption>Tax rates for income earned in {T.taxYear}</caption>
            <thead>
              <tr><th scope="col">Net taxable income</th><th scope="col">Rate</th></tr>
            </thead>
            <tbody>
              {brackets.map((b) => (
                <tr key={b.range}><td>{b.range}</td><td>{b.rate}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The deductions alone mean a single resident with only salary income pays no tax on the first{" "}
          {ntd(T.personalExemption + T.standardDeductionSingle + T.salarySpecialDeduction)} a year. On {ntd(1_200_000)}, the net taxable
          income is {ntd(736_000)} and the tax about {ntd(45_620)}: 3.8% of salary, against {ntd(216_000)} if the same
          salary were taxed at the non-resident 18%.
        </p>

        <h2>Short stays of 90 days or less</h2>
        <p>
          A non-resident who stays in Taiwan for no more than 90 days in a year and is paid by an employer outside Taiwan
          does not pay Taiwan tax on that salary. Salary paid by a Taiwan employer is taxed whatever the length of stay.
        </p>

        <h2>What this page leaves out</h2>
        <p>
          The estimator covers salary and simple other income. It does not cover itemised deductions, the special
          deductions for savings, rent, education, preschool children or long-term care, capital gains, or the alternative
          minimum tax. Your actual bill can only be lower than the estimate where those deductions apply. For anything
          beyond this, the National Taxation Bureau runs English-language help for foreign taxpayers; see the official
          instructions below. You can see how the tax fits into a monthly payslip in the{" "}
          <Link href="/en/take-home-pay">take-home pay calculator</Link>.
        </p>
      </EnPageShell>
    </>
  );
}
