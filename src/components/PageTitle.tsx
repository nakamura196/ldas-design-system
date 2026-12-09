import * as React from "react";
import type { LinkLike } from "./types";
import { AppLink } from "./AppLink";

export interface PageLinkTarget {
  href: string;
  label: string;
}

export interface PageTitleProps {
  title: React.ReactNode;
  /** One line under the title (muted). */
  lead?: React.ReactNode;
  /**
   * A small line under the title: item ID, type, date (design-guidelines.md 1d, rule 2).
   * Put IDs here, not in a caption above the title.
   */
  meta?: React.ReactNode;
  /** On a detail page, a link back to its list (small, at the very top). */
  back?: PageLinkTarget;
  LinkComponent?: LinkLike;
  className?: string;
}

// Inside <TitleBand> (data-tone="title") the rule turns yellow and the text white, via the
// `[[data-tone=title]_&]:` variant. Class names are written out in full so Tailwind finds them.
// Yellow is used only there: on white it has 1.5:1.

/**
 * The page title: a serif h1 with a short rule under it, then the meta line and the lead.
 * One per page. Put it at the top of PageContainer, or inside TitleBand on portal-type pages.
 */
export function PageTitle({
  title,
  lead,
  meta,
  back,
  LinkComponent,
  className,
}: PageTitleProps) {
  return (
    <header className={`mb-8 [[data-tone=title]_&]:mb-0 ${className ?? ""}`.trim()}>
      {back ? (
        <p className="mb-4 text-sm">
          <AppLink
            href={back.href}
            LinkComponent={LinkComponent}
            className={`text-[var(--ds-primary)] hover:underline [[data-tone=title]_&]:text-[var(--ds-blue-100)]`}
          >
            ← {back.label}
          </AppLink>
        </p>
      ) : null}
      <h1
        className={`text-[length:clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-bold leading-tight text-[var(--ds-fg)] [[data-tone=title]_&]:text-white`}
        style={{ fontFamily: "var(--ds-font-serif)" }}
      >
        {title}
      </h1>
      <span
        aria-hidden="true"
        className={`mt-3 block h-[3px] w-16 bg-[var(--ds-primary)] [[data-tone=title]_&]:bg-[var(--ds-yellow)]`}
      />
      {meta ? (
        <div
          className={`mt-3 text-sm tabular-nums text-[var(--ds-fg-muted)] [[data-tone=title]_&]:text-[var(--ds-blue-100)]`}
        >
          {meta}
        </div>
      ) : null}
      {lead ? (
        <p
          className={`mt-2 text-sm text-[var(--ds-fg-muted)] [[data-tone=title]_&]:text-[var(--ds-blue-100)]`}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}
