import * as React from "react";
import type { LinkLike } from "./types";
import { AppLink } from "./AppLink";

export interface NewsItem {
  /** 表示用の日付文字列（例 "2026-05-25"）。整形済みを渡す。 */
  date: string;
  /** <time dateTime> に入れる機械可読の値。省略時は date。 */
  dateTime?: string;
  title: string;
  href?: string;
  external?: boolean;
}

export interface NewsListProps {
  items: NewsItem[];
  emptyText?: string;
  LinkComponent?: LinkLike;
  className?: string;
}

/**
 * お知らせの一覧（日付 + 題の 1 行ずつ）。見出しは付けない。
 * トップの「お知らせ」節は News（見出し + この一覧）、/news のページは PageTitle + この一覧で使う。
 */
export function NewsList({
  items,
  emptyText = "—",
  LinkComponent,
  className,
}: NewsListProps) {
  if (items.length === 0) {
    return (
      <p className={`text-sm text-[var(--ds-fg-muted)] ${className ?? ""}`.trim()}>
        {emptyText}
      </p>
    );
  }
  return (
    <ul
      className={`divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)] ${className ?? ""}`.trim()}
    >
      {items.map((item, i) => (
        <li
          key={item.href ?? i}
          className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
        >
          <time
            dateTime={item.dateTime ?? item.date}
            className="shrink-0 text-sm tabular-nums text-[var(--ds-fg-muted)]"
          >
            {item.date}
          </time>
          <span className="text-[var(--ds-fg)]">
            {item.href ? (
              <AppLink
                href={item.href}
                external={item.external}
                LinkComponent={LinkComponent}
                className="text-[var(--ds-primary)] hover:underline"
              >
                {item.title}
              </AppLink>
            ) : (
              item.title
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
