import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Taiwan salary, labor insurance and tax calculators for foreigners",
    template: "%s | TW Labor",
  },
};

// Sets <html lang="en"> as the page is parsed; HtmlLangSync keeps it right after client navigation.
const SET_LANG = `document.documentElement.lang="en";`;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="en">
      <script dangerouslySetInnerHTML={{ __html: SET_LANG }} />
      {children}
    </div>
  );
}
