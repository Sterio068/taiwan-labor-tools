"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export function isEnglishPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return pathname === "/en" || pathname.startsWith("/en/");
}

/**
 * Shows the English header/footer under /en and the Chinese ones elsewhere,
 * and keeps <html lang> in step after client-side navigation.
 */
export function LocaleChrome({ zh, en }: { zh: ReactNode; en: ReactNode }) {
  const english = isEnglishPath(usePathname());
  return <>{english ? en : zh}</>;
}

export function HtmlLangSync() {
  const english = isEnglishPath(usePathname());
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "zh-TW";
  }, [english]);
  return null;
}
