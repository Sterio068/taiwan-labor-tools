import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { Inter, Noto_Sans_TC } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { HtmlLangSync, LocaleChrome } from "@/components/layout/LocaleChrome";
import { EnHeader } from "@/components/en/EnHeader";
import { EnFooter } from "@/components/en/EnFooter";
import { EnBottomNav } from "@/components/en/EnBottomNav";
import { AnalyticsEvents } from "@/components/analytics/AnalyticsEvents";
import { WebVitalsReporter } from "@/components/analytics/WebVitalsReporter";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  SITE_SHORT_NAME,
  SITE_URL,
  websiteSchema,
} from "@/lib/seo";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID?.trim();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Noto Sans TC 每個字重會產生上百條 unicode-range @font-face，全部放在阻擋渲染的 CSS 裡；
// 只載入內文 400 與標題 700；font-medium（500）會以最接近的 400 呈現。
const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "台灣勞工權益工具站 — 薪資、加班費、資遣費免費計算",
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  description:
    "免費勞工權益計算工具：薪資明細、加班費、資遣費、特休天數、勞健保保費、勞退退休金。依據最新勞基法，幫你算清楚每一筆錢。",
  keywords: [
    "勞工權益",
    "薪資計算",
    "加班費計算",
    "資遣費",
    "特休天數",
    "勞保費",
    "健保費",
    "勞退",
    "退休金試算",
  ],
  authors: [{ name: "SterioCheng", url: `${SITE_URL}/about` }],
  verification: {
    google: "e58910d0ffcea7b8",
  },
  other: ADSENSE_ID
    ? {
        "google-adsense-account": ADSENSE_ID,
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: SITE_URL,
    siteName: SITE_SHORT_NAME,
    title: "台灣勞工權益工具站 — 薪資、加班費、資遣費免費計算",
    description:
      "免費勞工權益計算工具：薪資明細、加班費、資遣費、特休天數、勞健保保費、勞退退休金。",
  },
  twitter: {
    card: "summary_large_image",
    title: "勞工權益站",
    description: "台灣勞工的免費權益計算工具",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${inter.variable} ${notoSansTC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA_ID}',{page_location:window.location.origin+window.location.pathname,page_path:window.location.pathname,page_title:document.title});`}
            </Script>
          </>
        )}
        <AdSenseLoader />
        <AnalyticsEvents />
        {GA_ID && <WebVitalsReporter />}
        <HtmlLangSync />
        <LocaleChrome zh={<Header />} en={<EnHeader />} />
        <main className="flex-1">{children}</main>
        <LocaleChrome zh={<Footer />} en={<EnFooter />} />
        <LocaleChrome zh={<BottomNav />} en={<EnBottomNav />} />
        <Analytics />
      </body>
    </html>
  );
}
