import Link from "next/link";

const ITEMS = [
  { href: "/en", label: "Home" },
  { href: "/en/take-home-pay", label: "Pay" },
  { href: "/en/labor-insurance", label: "Insurance" },
  { href: "/en/income-tax", label: "Tax" },
  { href: "/en/overtime", label: "Overtime" },
];

export function EnBottomNav() {
  return (
    <nav
      lang="en"
      aria-label="Main"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-surface shadow-[0_-2px_12px_rgba(15,23,42,0.06)] md:hidden"
    >
      <ul className="flex h-16 items-center justify-around">
        {ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex min-h-11 min-w-11 flex-col items-center justify-center px-2 text-xs font-semibold text-slate-600 hover:text-brand-700"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
