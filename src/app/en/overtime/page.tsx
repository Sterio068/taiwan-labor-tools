import type { Metadata } from "next";
import Link from "next/link";
import { EnPageShell } from "@/components/en/EnPageShell";
import { OvertimeCalculatorEn } from "@/components/en/OvertimeCalculatorEn";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { buildEnPageMetadata, enWebApplicationSchema } from "@/lib/seo-en";
import { EN_LAST_CHECKED, FOREIGN_WORKER_SOURCES as S } from "@/data/foreign-workers";
import { ntd } from "@/components/en/fields";

const PATH = "/en/overtime";
const TITLE = "Overtime pay calculator for Taiwan";
const DESCRIPTION =
  "Work out overtime pay on a normal workday, a rest day or a national holiday under Taiwan's Labor Standards Act, from your monthly salary.";

export const metadata: Metadata = buildEnPageMetadata({
  title: "Taiwan overtime pay calculator (Labor Standards Act)",
  description: DESCRIPTION,
  path: PATH,
  zhPath: "/tools/overtime",
  keywords: ["Taiwan overtime pay", "Taiwan rest day overtime", "Taiwan overtime calculator", "Labor Standards Act Article 24"],
});

const FAQ = [
  {
    question: "How many overtime hours are allowed in Taiwan?",
    answer:
      "A working day, including overtime, may not exceed 12 hours, and overtime may not exceed 46 hours a month. With the agreement of a union or a labor-management meeting, the monthly limit can be raised to 54 hours, as long as the total over three months stays within 138 hours.",
  },
  {
    question: "Can my employer give me time off instead of overtime pay?",
    answer:
      "Only if you choose it. You and your employer can agree on compensatory time off for the hours worked. If you do not use it in the agreed period, the employer must pay the overtime at the normal rates.",
  },
  {
    question: "What is the difference between a rest day and a regular day off?",
    answer:
      "Taiwan gives two days off in every seven: one regular day off and one rest day. Your employer can ask you to work on the rest day and must pay the higher rest-day rates. Work on the regular day off is only allowed in natural disasters, emergencies or unexpected events, with an extra day's wage and a day off afterwards.",
  },
];

export default function OvertimePageEn() {
  return (
    <>
      <JsonLd data={enWebApplicationSchema({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd data={faqSchema(FAQ)} />
      <EnPageShell
        eyebrow="Overtime"
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        zhHref="/tools/overtime"
        updated={EN_LAST_CHECKED}
        facts={[
          { label: "Hourly base", value: "monthly salary ÷ 240" },
          { label: "Workday, hours 1–2", value: "× 1⅓" },
          { label: "Workday, hours 3–4", value: "× 1⅔" },
          { label: "Monthly limit", value: "46 hours" },
        ]}
        tool={<OvertimeCalculatorEn />}
        faq={FAQ}
        sources={[S.laborStandardsAct, S.minimumWage2027]}
        related={[
          { href: "/en/take-home-pay", label: "Take-home pay calculator" },
          { href: "/en/annual-leave", label: "Annual leave calculator" },
          { href: "/en/minimum-wage", label: "Minimum wage 2027" },
        ]}
      >
        <h2>How overtime is calculated</h2>
        <p>
          Overtime starts from your hourly wage. For a monthly-paid worker that is the monthly salary divided by 30 days
          and then by 8 hours, so divided by 240. On {ntd(40_000)} a month the hourly base is about {ntd(167)}.
        </p>
        <h3>On a normal workday</h3>
        <p>
          Your normal day is 8 hours. The first 2 overtime hours are paid at one and a third times the hourly wage, and
          the next 2 at one and two thirds. A day can never go beyond 12 hours in total, so there is no third tier.
        </p>
        <h3>On a rest day</h3>
        <p>
          Work on your rest day is paid at one and a third times the hourly wage extra for the first 2 hours, one and two
          thirds for hours 3 to 8, and two and two thirds for hours 9 to 12. You are paid for the hours you actually work.
        </p>
        <h3>On a national holiday or your regular day off</h3>
        <p>
          Working any part of a national holiday, up to 8 hours, earns one extra day&apos;s wage. Hours beyond 8 are paid
          at the workday overtime rates on top. The regular day off also earns one extra day&apos;s wage, and hours beyond 8
          are paid at double the hourly wage. Your employer may only ask you to work it in a natural disaster, emergency or
          unexpected event, and must give you another day off afterwards.
        </p>

        <h2>Records and proof</h2>
        <p>
          Employers must keep attendance records for five years, to the minute, and give you a copy if you ask. If you
          think overtime has been underpaid, ask for your records first. Keep your own note of the hours you work as well.
        </p>
        <p>
          For foreign workers, overtime is often the largest variable part of the pay slip. The{" "}
          <Link href="/en/take-home-pay">take-home pay calculator</Link> shows how the rest of the slip is worked out.
        </p>
      </EnPageShell>
    </>
  );
}
