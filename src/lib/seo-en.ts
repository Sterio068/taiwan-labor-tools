import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const EN_SITE_NAME = "TW Labor: pay, insurance and tax in Taiwan";

export interface EnPageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Chinese counterpart for hreflang. Leave out when no Chinese page covers the same topic. */
  zhPath?: string;
  keywords?: string[];
}

export function buildEnPageMetadata({ title, description, path, zhPath, keywords }: EnPageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const languages: Record<string, string> = { en: url };
  if (zhPath) {
    const zhUrl = `${SITE_URL}${zhPath}`;
    languages["zh-TW"] = zhUrl;
    languages["x-default"] = zhUrl;
  }
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: EN_SITE_NAME,
      locale: "en_US",
      alternateLocale: zhPath ? ["zh_TW"] : undefined,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function enWebApplicationSchema(tool: { name: string; description: string; path: string }) {
  const url = `${SITE_URL}${tool.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "TWD" },
    inLanguage: "en",
    isAccessibleForFree: true,
    mainEntityOfPage: url,
  };
}

export function enArticleSchema(page: { title: string; description: string; path: string; dateModified: string }) {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    inLanguage: "en",
    url,
    mainEntityOfPage: url,
    dateModified: page.dateModified,
    author: { "@type": "Person", name: "SterioCheng", url: `${SITE_URL}/en/about` },
    publisher: { "@type": "Organization", name: EN_SITE_NAME, url: `${SITE_URL}/en` },
  };
}
