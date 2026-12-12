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
        sources={[S.laborStandardsAct]}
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
      </EnPageShell>
    </>
  );
}
