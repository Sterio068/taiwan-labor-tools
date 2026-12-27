import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const article = readFileSync(path.join(process.cwd(), "src/content/articles/labor-insurance-payout.mdx"), "utf8");

/** 勞工保險條例第 58 條；勞保局「老年給付請領資格」的出生年次對照表 */
const CLAIM_AGE_BY_ROC_BIRTH_YEAR = [
  [46, 60],
  [47, 61],
  [48, 62],
  [49, 63],
  [50, 64],
  [51, 65],
] as const;

describe("勞保老年年金法定請領年齡表", () => {
  it.each(CLAIM_AGE_BY_ROC_BIRTH_YEAR)("民國 %s 年出生為 %s 歲", (rocYear, age) => {
    const row = article.split("\n").find((line) => line.startsWith(`| 民國 ${rocYear} 年（${rocYear + 1911} 年）`));
    expect(row).toBeDefined();
    expect(row).toContain(`${age} 歲`);
  });

  it("對照表只有這六列", () => {
    expect(article.split("\n").filter((line) => line.startsWith("| 民國 "))).toHaveLength(6);
  });
});
