import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { TOOLS } from "@/data/constants";
import { GUIDE_HUBS } from "@/data/guide-hubs";
import { SITE_URL } from "@/lib/seo";
import { EN_SITEMAP_PATHS, EN_ZH_PAIRS } from "@/data/en-nav";

const UPDATED_2026_04_30 = "2026-04-30";
const UPDATED_2026_10_19 = "2026-10-19";
const UPDATED_2026_12_11 = "2026-12-11";
const UPDATED_2026_12_12 = "2026-12-12";
const UPDATED_2026_12_27 = "2026-12-27";

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
const ZH_EN_PAIRS: Record<string, string> = Object.fromEntries(
  Object.entries(EN_ZH_PAIRS).map(([en, zh]) => [absolute(zh), absolute(en)]),
);

/** hreflang alternates for a Chinese page that has an English counterpart. */
function withEnglishAlternate(entry: MetadataRoute.Sitemap[number]): MetadataRoute.Sitemap[number] {
  const en = ZH_EN_PAIRS[entry.url];
  if (!en) return entry;
  return { ...entry, alternates: { languages: { "zh-TW": entry.url, en, "x-default": entry.url } } };
}

const STATIC_LASTMOD: Record<string, string> = {
  "/": UPDATED_2026_12_27,
  "/tools": UPDATED_2026_12_27,
  "/questions": UPDATED_2026_12_27,
  "/scenarios": UPDATED_2026_10_19,
  "/guides": UPDATED_2026_12_27,
  "/compare": UPDATED_2026_12_27,
  "/articles": UPDATED_2026_12_27,
  "/faq": UPDATED_2026_10_19,
  "/glossary": UPDATED_2026_10_19,
  "/minimum-wage": UPDATED_2026_10_19,
  "/about": UPDATED_2026_10_19,
  "/privacy": UPDATED_2026_10_19,
  "/terms": UPDATED_2026_10_19,
  "/sources": UPDATED_2026_12_27,
  "/contact": UPDATED_2026_10_19,
  "/editorial-policy": UPDATED_2026_10_19,
  "/checklists": UPDATED_2026_10_19,
};

const TOOL_LASTMOD: Record<string, string> = {
  "/tools/overtime": UPDATED_2026_12_27,
  "/tools/insurance-premium": UPDATED_2026_12_27,
  "/tools/insurance-bracket": UPDATED_2026_12_27,
  "/tools/hourly-monthly": UPDATED_2026_12_27,
  "/tools/work-injury": UPDATED_2026_12_27,
  "/tools/nhi-supplement": UPDATED_2026_12_11,
  "/tools/year-end-bonus-tax": UPDATED_2026_12_27,
  "/tools/retirement-planner": UPDATED_2026_12_27,
  "/tools/unemployment-benefit": UPDATED_2026_12_11,
};

const COMPARE_LASTMOD: Record<string, string> = {
  "/compare/monthly-vs-hourly": UPDATED_2026_12_27,
  "/compare/new-vs-old-pension": UPDATED_2026_12_27,
  "/compare/fired-vs-quit": UPDATED_2026_12_27,
  "/compare/labor-vs-national-insurance": UPDATED_2026_12_27,
};

function page(urlPath: string, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], priority: number) {
  return {
    url: `${SITE_URL}${urlPath === "/" ? "" : urlPath}`,
    lastModified: STATIC_LASTMOD[urlPath] ?? UPDATED_2026_04_30,
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    page("/", "weekly", 1),
    page("/tools", "weekly", 0.9),
    page("/questions", "weekly", 0.88),
    page("/scenarios", "weekly", 0.88),
    page("/guides", "weekly", 0.9),
    page("/compare", "weekly", 0.85),
    page("/articles", "weekly", 0.8),
    page("/faq", "monthly", 0.78),
    page("/glossary", "monthly", 0.8),
    page("/minimum-wage", "monthly", 0.85),
    page("/sources", "monthly", 0.72),
    page("/editorial-policy", "monthly", 0.7),
    page("/checklists", "monthly", 0.74),
    page("/contact", "yearly", 0.3),
    page("/about", "monthly", 0.35),
    page("/privacy", "yearly", 0.12),
    page("/terms", "yearly", 0.12),
  ];

  const guidePages: MetadataRoute.Sitemap = GUIDE_HUBS.map((hub) => ({
    url: `${SITE_URL}/guides/${hub.slug}`,
    lastModified: UPDATED_2026_12_27,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const legacyGuidePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/guides/retirement`,
      lastModified: UPDATED_2026_12_27,
      changeFrequency: "monthly",
      priority: 0.78,
    },
  ];

  const comparePages: MetadataRoute.Sitemap = Object.entries(COMPARE_LASTMOD).map(([path, lastModified]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${SITE_URL}${tool.href}`,
    lastModified: TOOL_LASTMOD[tool.href] ?? UPDATED_2026_10_19,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const articlePages: MetadataRoute.Sitemap = ARTICLES.filter((article) => !article.noindex).map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: article.updatedAt || article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const englishPages: MetadataRoute.Sitemap = EN_SITEMAP_PATHS.map((path) => {
    const zh = EN_ZH_PAIRS[path];
    return {
      url: absolute(path),
      lastModified: UPDATED_2026_12_12,
      changeFrequency: "monthly" as const,
      priority: path === "/en/about" ? 0.3 : 0.8,
      ...(zh ? { alternates: { languages: { en: absolute(path), "zh-TW": absolute(zh), "x-default": absolute(zh) } } } : {}),
    };
  });

  return [
    ...[...staticPages, ...guidePages, ...legacyGuidePages, ...comparePages, ...toolPages, ...articlePages].map(withEnglishAlternate),
    ...englishPages,
  ];
}
