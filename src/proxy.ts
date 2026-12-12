import { NextResponse, type NextRequest } from "next/server";

// 網址裡有反斜線（%5C）時，Vercel 上的 Next.js 會去找 pages/xxx%5C.js 而丟 MODULE_NOT_FOUND，
// 使用者看到的是錯誤而不是 404。這類網址一律改導到不存在的路徑，讓 not-found 頁面以 404 回應。
const BACKSLASH = /%5c|\\/i;

export function hasBackslash(rawPath: string): boolean {
  return BACKSLASH.test(rawPath);
}

export function proxy(request: NextRequest) {
  const rawPath = new URL(request.url).pathname;
  if (hasBackslash(rawPath) || hasBackslash(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/__invalid-path__", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // 只看頁面請求；靜態檔、圖片與 Next 內部資源不經過這裡
  matcher: [
    "/((?!_next/|favicon\\.ico|robots\\.txt|sitemap\\.xml|ads\\.txt|feed\\.xml|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|txt|xml|js|css|woff2?)$).*)",
  ],
};
