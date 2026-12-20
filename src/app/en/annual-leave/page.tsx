import type { Metadata } from "next";
import { EnPageShell } from "@/components/en/EnPageShell";
import { AnnualLeaveCalculatorEn } from "@/components/en/AnnualLeaveCalculatorEn";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enWebApplicationSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, FOREIGN_WORKER_SOURCES as S } from "@/data/foreign-workers";

const PATH = "/en/annual-leave";
const TITLE = "Annual leave calculator for Taiwan";
const DESCRIPTION =
  "How many days of paid annual leave you are entitled to in Taiwan, from your start date, under Article 38 of the Labor Standards Act.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan annual leave calculator (Labor Standards Act Article 38)",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/tools/annual-leave",
  keywords: ["Taiwan annual leave", "Taiwan paid leave days", "Taiwan special leave", "Labor Standards Act Article 38"],
});

const FAQ = [
  {
    question: "Who decides when I take my annual leave?",
    answer:
      "You do. The law lets the worker choose the dates, though the employer can ask to change them for urgent business needs, and you can agree to a change.",
  },
  {
    question: "What happens to leave I do not use?",
    answer:
      "At the end of the leave year, or when you leave the job, the employer must pay for unused days. You can agree to carry unused days into the next year instead; anything still unused at the end of that year must be paid.",
  },
  {
    question: "Does annual leave reset when my work permit is renewed?",
    answer:
      "Not if you keep working for the same employer. Leave is based on continuous service with that employer, so a renewed permit does not restart the count.",
  },
];

const TABLE = [
  ["6 months to 1 year", "3 days"],
  ["1 to 2 years", "7 days"],
  ["2 to 3 years", "10 days"],
  ["3 to 5 years", "14 days a year"],
  ["5 to 10 years", "15 days a year"],
  ["10 years and over", "one more day per year, up to 30"],
];

export default function AnnualLeavePageEn() {
  return (
    <>
      <JsonLd data={enWebApplicationSchema({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Annual leave"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/tools/annual-leave"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "After 6 months", value: "3 days" },
          { label: "After 1 year", value: "7 days" },
          { label: "After 5 years", value: "15 days" },
          { label: "Maximum", value: "30 days" },
        ]}
        tool={<AnnualLeaveCalculatorEn />}
        faq={FAQ}
        sources={[S.laborStandardsAct, S.laborStandardsActRules24_1]}
        related={[
          { href: "/en/overtime", label: "Overtime pay calculator" },
          { href: "/en/severance", label: "Severance pay calculator" },
        ]}
      >
        <h2>Days by length of service</h2>
        <p>
          Paid annual leave in Taiwan, sometimes called special leave, grows with the time you have worked continuously
          for the same employer. It applies to every worker covered by the Labor Standards Act, foreign workers included.
        </p>
        <div className="overflow-x-auto">
          <table>
            <caption>Paid annual leave under Article 38</caption>
            <thead>
              <tr><th scope="col">Continuous service</th><th scope="col">Paid leave</th></tr>
            </thead>
            <tbody>
              {TABLE.map(([service, days]) => (
                <tr key={service}><td>{service}</td><td>{days}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          From 10 years, each extra year adds one day, so a worker reaches 16 days at 10 years and the 30-day maximum at 24
          years.
        </p>

        <h2>Anniversary year or calendar year</h2>
        <p>
          Some employers count leave from your start date each year; others switch everyone to the calendar year and give
          a pro-rated amount for the part year. Both are allowed as long as you end up with no fewer days than the law
          gives. The calculator counts from your start date, which is the method the law describes.
        </p>

        <h2>What your employer has to do</h2>
        <p>
          Article 38 puts the duties on the employer, not the worker. When you reach each step in the table, the employer
          has to tell you that you are entitled to leave and let you schedule it. Every year the employer also has to
          record your leave days, and the pay for any days you did not use, on the wage roster and tell you in writing.
          If there is a disagreement about whether you were entitled to the leave, it is the employer who has to prove
          you were not.
        </p>
        <p>
          An employer that does not give the leave, or does not pay for unused days, can be fined NT$20,000 to
          NT$1,000,000 under Article 79 of the Labor Standards Act. The local labor bureau handles complaints, and the
          Ministry of Labor&apos;s 1955 hotline takes calls in English.
        </p>

        <h2>How unused days are paid</h2>
        <p>
          Unused days are paid at one day&apos;s wage each. For a monthly-paid worker, Article 24-1 of the Enforcement
          Rules sets one day&apos;s wage as the normal monthly wage of the last month before the leave year ends, or before
          the job ends, divided by 30. Overtime and one-off bonuses are not part of that wage.
        </p>
        <p>
          At the end of a leave year the money is due on the agreed payday or within 30 days. When you leave the job, it
          is settled together with your final wages. You keep this right whether you resign, finish a fixed-term
          contract or are dismissed, so check that your final payslip lists the unused days.
        </p>

        <h2>A worked example</h2>
        <p>
          Say you started on 1 March 2024 with a monthly wage of NT$45,000 and leave on 31 August 2026. You have worked
          two years and six months, so your current leave year, which started on 1 March 2026, gives 10 days. If you
          have taken 4 of them, the employer owes you 6 days: NT$45,000 divided by 30 is NT$1,500 a day, so NT$9,000 in
          total.
        </p>
      </EnPageShell>
    </>
  );
}
