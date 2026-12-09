import * as React from "react";
import { PAGE_FRAME } from "./frame";

export interface BandProps {
  /**
   * light: a full-width pale band (`--ds-band`) to alternate with the white ground on intro pages.
   * title: the dark-blue title band. Use it once per page, for the page title only.
   */
  tone?: "light" | "title";
  /** Wrap the children in the page frame so the edges line up with Header and Footer (default true). */
  framed?: boolean;
  as?: "section" | "div" | "header";
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Full-width band (design-guidelines.md 1d, rule 1).
 * The title tone sets `data-tone="title"`; PageTitle inside it switches its rule to yellow
 * and its meta line to pale blue with CSS alone, so this works in server components too.
 */
export function Band({
  tone = "light",
  framed = true,
  as: Tag = "section",
  id,
  className,
  children,
}: BandProps) {
  const toneClass =
    tone === "title"
      ? "bg-[var(--ds-title-band)] pt-8 pb-6 text-white"
      : "bg-[var(--ds-band)] py-10 sm:py-14";
  return (
    <Tag id={id} data-tone={tone} className={`${toneClass} ${className ?? ""}`.trim()}>
      {framed ? <div className={PAGE_FRAME}>{children}</div> : children}
    </Tag>
  );
}

/** Shorthand for `<Band tone="title" as="header">`. */
export function TitleBand(props: Omit<BandProps, "tone">) {
  return <Band as="header" {...props} tone="title" />;
}
