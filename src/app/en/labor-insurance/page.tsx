import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { InsurancePremiumCalculatorEn } from "@/components/en/InsurancePremiumCalculatorEn";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enArticleSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, EN_LAST_CHECKED_ISO, FOREIGN_WORKER_SOURCES as S } from "@/data/foreign-workers";
import { ntd } from "@/components/en/fields";

const PATH = "/en/labor-insurance";
const TITLE = "Labor insurance, NHI and pension for foreigners in Taiwan";
const DESCRIPTION =
  "Which of Taiwan's workplace schemes cover you as a foreign employee, what each one costs you each month, and what changed for foreign professionals in 2026.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Labor insurance, NHI and labor pension for foreigners in Taiwan",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/tools/insurance-premium",
  keywords: ["Taiwan labor insurance foreigner", "Taiwan NHI foreigner", "Taiwan labor pension foreigner", "employment insurance foreigner Taiwan"],
});

const FAQ = [
  {
    question: "Can I get unemployment benefits as a foreigner in Taiwan?",
    answer:
      "Only if you are covered by employment insurance. That means being married to a Taiwanese national with a residence permit, or, from 1 January 2026, being a foreign professional with permanent residency. Other foreign employees do not pay the 1% employment insurance premium and cannot claim its benefits.",
  },
  {
    question: "I started before 2026 as a foreign professional. Which pension scheme am I in?",
    answer:
      "Foreign professionals employed before 1 January 2026 could choose by 30 June 2026 whether to stay under the old Labor Standards Act retirement rules or move to the new personal account scheme. If you made no choice, check with your employer which one they applied.",
  },
  {
    question: "Does the employer's 6% pension contribution come out of my salary?",
    answer:
      "No. The employer's contribution is paid on top of your salary into your personal pension account. Only the voluntary contribution of up to 6% that you choose yourself is deducted from your pay, and that part is not counted as taxable income.",
  },
  {
    question: "Do I still need private health insurance?",
    answer:
      "NHI covers most medical care in Taiwan from your first day of work if you have a work permit. Many people still buy private insurance for co-payments, private rooms or care abroad, but it is not required.",
  },
];

export default function LaborInsurancePage() {
  return (
    <>
      <JsonLd data={enArticleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, dateModified: EN_LAST_CHECKED_ISO })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Insurance and pension"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/tools/insurance-premium"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "Labor insurance rate", value: "12% + separate 1% EI if covered" },
          { label: "Your share", value: "20%" },
          { label: "NHI rate, your share", value: "5.17%, 30%" },
          { label: "Employer pension", value: "at least 6%" },
        ]}
        tool={<InsurancePremiumCalculatorEn />}
        faq={FAQ}
        sources={[S.laborInsuranceRate2027, S.employmentInsuranceBrackets2027, S.employmentInsuranceRounding, S.employmentInsuranceForeign, S.employmentInsurancePr2026, S.pensionForeignProfessionals, S.nhiForeigners, S.nhiEmployees, S.laborPensionAct]}
        related={[
          { href: "/en/take-home-pay", label: "Take-home pay calculator" },
          { href: "/en/severance", label: "Severance pay and the pension scheme" },
          { href: "/en/income-tax", label: "Income tax for foreigners" },
        ]}
      >
        <h2>Who is covered by what</h2>
        <p>
          Taiwan has four schemes tied to a job: labor insurance, employment insurance, National Health Insurance and the
          labor pension. Taiwanese employees are in all four. Foreign employees are in some of them, depending on their
          situation. This table sums it up as of 2027.
        </p>
        <div className="overflow-x-auto">
          <table>
            <caption>Schemes by situation</caption>
            <thead>
              <tr>
                <th scope="col">Your situation</th>
                <th scope="col">Labor insurance</th>
                <th scope="col">Employment insurance</th>
                <th scope="col">NHI</th>
                <th scope="col">Labor pension account</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Migrant worker (factory, construction, care, farming)</th><td>Yes</td><td>No</td><td>Yes</td><td>No</td></tr>
              <tr><th scope="row">Foreign professional, white-collar work permit</th><td>Yes</td><td>No</td><td>Yes</td><td>Yes, from 2026</td></tr>
              <tr><th scope="row">Foreign professional with permanent residency</th><td>Yes</td><td>Yes, from 2026</td><td>Yes</td><td>Yes</td></tr>
              <tr><th scope="row">Married to a Taiwanese national, with residence permit</th><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
              <tr><th scope="row">Other permanent resident</th><td>Yes</td><td>No</td><td>Yes</td><td>Yes</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Live-in caregivers and domestic helpers employed by households fall outside the Labor Standards Act, and their
          insurance arrangements differ from those of company employees. This page is about company employees.
        </p>

        <h2>Labor insurance</h2>
        <p>
          Labor insurance pays for maternity, injury, disability, old age and death benefits. From 1 January 2027 the ordinary accident rate is
          12% of your insured salary (11.5% in 2026), on its own bracket capped at {ntd(45_800)}. Covered workers also pay 1% employment insurance on a separate bracket capped at {ntd(50_600)} from 1 January 2027. Each premium is rounded separately for the worker and employer. You pay 20%, your employer 70% and the government 10%. Your employer also pays
          occupational accident insurance in full.
        </p>

        <h2>Employment insurance</h2>
        <p>
          Employment insurance funds unemployment benefits, parental leave pay and job training allowances. It has long
          covered Taiwanese nationals and foreigners married to Taiwanese nationals who hold a residence permit. From 1
          January 2026 it also covers foreign professionals, specialist professionals and senior professionals who hold
          permanent residency. Other foreign employees are not enrolled and do not pay the employment insurance premium.
        </p>

        <h2>National Health Insurance</h2>
        <p>
          If you hold a work permit, your employer must enroll you in NHI from the day you start, with no waiting period.
          Foreigners who are not employed, such as dependants joining a family member, generally need to have held a
          residence permit for six months first. The premium is 5.17% of your insured salary and you pay 30% of it. Each
          dependant enrolled under you adds the same amount again, up to three.
        </p>

        <h2>Labor pension</h2>
        <p>
          The labor pension is a personal account. If you are covered, your employer must pay at least 6% of your insured
          wage into it every month, on top of your salary. You may add up to 6% yourself, deducted from your taxable income.
          Since 1 January 2026, foreign professionals on white-collar work permits are covered even without permanent
          residency. Migrant workers in factory, construction, care and farming jobs are still not covered.
        </p>
        <p>
          Whether you are in the pension scheme also decides how your severance is calculated if your employer lets you go.
          The <Link href="/en/severance">severance page</Link> explains the difference.
        </p>
      </EnPageShell>
    </>
  );
}
