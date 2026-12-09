import * as React from "react";

export interface SummaryItem {
  label: React.ReactNode;
  value: React.ReactNode;
}

export interface SummaryProps {
  /** 2 to 4 items. */
  items: SummaryItem[];
  className?: string;
}

/**
 * The summary at the top of a detail page (design-guidelines.md 1d, rule 3).
 * No border: the pale band color alone marks it.
 */
export function Summary({ items, className }: SummaryProps) {
  return (
    <dl
      className={`mt-6 grid gap-0.5 [grid-template-columns:repeat(auto-fit,minmax(10rem,1fr))] ${className ?? ""}`.trim()}
    >
      {items.map((item, i) => (
        <div key={i} className="bg-[var(--ds-band)] px-3.5 py-2.5">
          <dt className="text-xs text-[var(--ds-fg-muted)]">{item.label}</dt>
          <dd className="mt-0.5 font-bold text-[var(--ds-fg)]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
