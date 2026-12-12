import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { SeveranceCalculatorEn } from "@/components/en/SeveranceCalculatorEn";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enWebApplicationSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, FOREIGN_WORKER_SOURCES as S } from "@/data/foreign-workers";
import { ntd } from "@/components/en/fields";

const PATH = "/en/severance";
const TITLE = "Severance pay calculator for Taiwan";
const DESCRIPTION =
  "What your employer owes you if they end your contract for business reasons in Taiwan: half a month's wage per year under the pension scheme, or one month per year if you are not in it.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan severance pay calculator for foreign workers",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/tools/severance",
  keywords: ["Taiwan severance pay", "Taiwan layoff compensation", "Taiwan notice period", "severance foreign worker Taiwan"],
});

const FAQ = [
  {
    question: "Do I get severance if I resign?",
    answer:
      "No. Severance is owed when the employer ends the contract for business reasons such as closure, losses or a cut in work, or when you leave because the employer broke the law or the contract. It is not paid when you resign of your own accord or are dismissed for serious misconduct.",
  },
  {
    question: "How much notice must my employer give?",
    answer:
      "10 days after 3 months of service, 20 days after 1 year, and 30 days after 3 years. During the notice period you can take up to 2 days of paid leave a week to look for a new job. An employer who gives no notice must pay wages for the notice period instead.",
  },
  {
    question: "When must severance be paid?",
    answer:
      "Under the Labor Pension Act, within 30 days of the end of the contract.",
  },
  {
    question: "Which rule applies to a migrant worker?",
    answer:
      "Migrant workers in factory, construction, care and farming jobs are not in the labor pension account scheme, so the Labor Standards Act rule of one month's average wage per year applies, with no cap. If your employer applies another rule, ask the Ministry of Labor's 1955 hotline.",
  },
];

export default function SeverancePageEn() {
  return (
    <>
      <JsonLd data={enWebApplicationSchema({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Severance"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/tools/severance"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "In the pension scheme", value: "½ month per year, max 6" },
          { label: "Not in the scheme", value: "1 month per year" },
          { label: "Paid within", value: "30 days" },
          { label: "Notice, 3+ years", value: "30 days" },
        ]}
        tool={<SeveranceCalculatorEn />}
        faq={FAQ}
        sources={[S.severanceSystems, S.laborStandardsAct, S.laborPensionAct, S.pensionForeignProfessionals]}
        related={[
          { href: "/en/labor-insurance", label: "Who is in the pension scheme" },
          { href: "/en/annual-leave", label: "Unused annual leave on leaving" },
          { href: "/en/take-home-pay", label: "Take-home pay calculator" },
        ]}
      >
        <h2>Two rules, decided by the pension scheme</h2>
        <p>
          Taiwan has two ways of calculating severance, and which one applies to you depends on whether you are in the
          labor pension account scheme set up by the Labor Pension Act.
        </p>
        <ul>
          <li>
            <strong>In the pension scheme:</strong> half a month of average wage for each year of service, pro-rated for
            part years, up to six months in total.
          </li>
          <li>
            <strong>Not in the scheme:</strong> one month of average wage for each year of service under Article 17 of the
            Labor Standards Act, pro-rated, with no cap.
          </li>
        </ul>
        <p>
          Foreign professionals on white-collar work permits joined the pension scheme on 1 January 2026. Those employed
          before then could choose by 30 June 2026 to keep the old rules, so check which one your employer recorded.
          Migrant workers in factory, construction, care and farming jobs are not in the scheme. See{" "}
          <Link href="/en/labor-insurance">who the pension covers</Link>.
        </p>

        <h2>What counts as average wage</h2>
        <p>
          Average wage is everything paid to you as wages in the six months before your last day, divided by six. Regular
          allowances and overtime pay count; one-off gifts such as a year-end bonus generally do not. On {ntd(40_000)} a month with three years in the
          pension scheme, severance is one and a half months: {ntd(60_000)}.
        </p>

        <h2>When severance is owed</h2>
        <p>
          The employer owes severance when it ends your contract because the business closes or is transferred, makes
          losses, cuts back work, suspends work for more than a month because of force majeure, or when you cannot do the
          job. You are also owed severance if you leave because the employer broke the law or your contract, for example by
          not paying wages in full. Unused annual leave must be paid on top.
        </p>
      </EnPageShell>
    </>
  );
}
