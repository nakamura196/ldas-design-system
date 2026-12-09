import * as React from "react";

export interface BlockProps {
  title: React.ReactNode;
  /** Shown at the right end of the title, e.g. "12 件". */
  count?: React.ReactNode;
  /** Heading level of the title (default h2). */
  as?: "h2" | "h3";
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * A block of a detail page (design-guidelines.md 1d, rules 2 and 3).
 * Not boxed: a 1px blue rule on top separates it from the previous block.
 */
export function Block({ title, count, as: Tag = "h2", id, className, children }: BlockProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mt-10 border-t border-[var(--ds-primary)] pt-4 sm:mt-16 ${className ?? ""}`.trim()}
    >
      <Tag
        id={headingId}
        className="mb-3 flex items-baseline gap-3 text-[1.375rem] font-bold leading-snug text-[var(--ds-fg)]"
        style={{ fontFamily: "var(--ds-font-serif)" }}
      >
        <span>{title}</span>
        {count != null ? (
          <span
            className="ml-auto text-sm font-normal tabular-nums text-[var(--ds-fg-muted)]"
            style={{ fontFamily: "var(--ds-font-sans)" }}
          >
            {count}
          </span>
        ) : null}
      </Tag>
      {children}
    </section>
  );
}

export interface SubheadProps {
  as?: "h3" | "h4";
  className?: string;
  children: React.ReactNode;
}

/** The third heading level: a short blue sans-serif line inside a block or section. */
export function Subhead({ as: Tag = "h3", className, children }: SubheadProps) {
  return (
    <Tag
      className={`mt-5 mb-2 text-[1.0625rem] font-bold leading-snug text-[var(--ds-primary)] ${className ?? ""}`.trim()}
    >
      {children}
    </Tag>
  );
}
