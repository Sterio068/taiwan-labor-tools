import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

const fieldClass =
  "w-full rounded-[10px] border border-slate-200 bg-slate-50 px-4 py-2.5 text-base text-slate-900 transition-colors focus:border-brand-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-200";

export function EnField({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-900">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs leading-5 text-slate-500">{hint}</p>}
    </div>
  );
}

export function EnInput({ id, label, hint, ...rest }: InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string }) {
  return (
    <EnField id={id} label={label} hint={hint}>
      <input id={id} className={fieldClass} {...rest} />
    </EnField>
  );
}

export function EnSelect({
  id,
  label,
  hint,
  options,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { id: string; label: string; hint?: string; options: { value: string; label: string }[] }) {
  return (
    <EnField id={id} label={label} hint={hint}>
      <select id={id} className={fieldClass} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </EnField>
  );
}

export function ntd(amount: number): string {
  return `NT$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(amount))}`;
}

export function pct(rate: number, digits = 1): string {
  return `${(rate * 100).toFixed(digits).replace(/\.0$/, "")}%`;
}
