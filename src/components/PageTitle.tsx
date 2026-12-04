import * as React from "react";
import type { LinkLike } from "./types";
import { AppLink } from "./AppLink";

export interface PageLinkTarget {
  href: string;
  label: string;
}

export interface PageTitleProps {
  title: React.ReactNode;
  /** 題の下の説明 1 行（薄い文字）。 */
  lead?: React.ReactNode;
  /** 題の上の小さな 1 行（お知らせの日付など）。 */
  meta?: React.ReactNode;
  /** 詳細ページで、属する一覧へ戻るリンク（いちばん上に小さく）。 */
  back?: PageLinkTarget;
  LinkComponent?: LinkLike;
  className?: string;
}

/**
 * ページの題（標準型）: 明朝の h1 + 説明 1 行。1 ページに 1 つ。
 * PageContainer の中、本文の先頭に置く。ポータル型の青い帯は別（未収録）。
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
    <header className={`mb-8 ${className ?? ""}`.trim()}>
      {back ? (
        <p className="mb-4 text-sm">
          <AppLink
            href={back.href}
            LinkComponent={LinkComponent}
            className="text-[var(--ds-primary)] hover:underline"
          >
            ← {back.label}
          </AppLink>
        </p>
      ) : null}
      {meta ? (
        <div className="mb-2 text-sm tabular-nums text-[var(--ds-fg-muted)]">{meta}</div>
      ) : null}
      <h1
        className="text-3xl font-bold leading-snug text-[var(--ds-fg)]"
        style={{ fontFamily: "var(--ds-font-serif)" }}
      >
        {title}
      </h1>
      {lead ? (
        <p className="mt-2 text-sm text-[var(--ds-fg-muted)]">{lead}</p>
      ) : null}
    </header>
  );
}
