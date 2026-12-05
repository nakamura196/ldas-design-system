import * as React from "react";
import type { LinkLike } from "./types";
import { AppLink } from "./AppLink";
import { PageTitle, type PageLinkTarget } from "./PageTitle";

export interface NewsArticleProps {
  /** 表示用の日付（整形済み）。 */
  date: string;
  /** <time dateTime> の値。省略時は date。 */
  dateTime?: string;
  title: React.ReactNode;
  /** 一覧へ戻るリンク（上）。 */
  back?: PageLinkTarget;
  /** 古いお知らせ・新しいお知らせ（下）。 */
  older?: PageLinkTarget;
  newer?: PageLinkTarget;
  LinkComponent?: LinkLike;
  /** 本文。段落・動画・画像・ボタンなどはアプリが決める。 */
  children: React.ReactNode;
  className?: string;
}

const linkClass = "text-[var(--ds-primary)] hover:underline";

/** お知らせ 1 件のページ本体。<PageContainer width="text"> の中に置く。 */
export function NewsArticle({
  date,
  dateTime,
  title,
  back,
  older,
  newer,
  LinkComponent,
  children,
  className,
}: NewsArticleProps) {
  return (
    <article className={className}>
      <PageTitle
        back={back}
        LinkComponent={LinkComponent}
        meta={<time dateTime={dateTime ?? date}>{date}</time>}
        title={title}
      />
      <div className="space-y-6 leading-relaxed text-[var(--ds-fg)]">{children}</div>
      {older || newer ? (
        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--ds-border)] pt-4 text-sm">
          <span>
            {older ? (
              <AppLink href={older.href} LinkComponent={LinkComponent} className={linkClass} rel="prev">
                ← {older.label}
              </AppLink>
            ) : null}
          </span>
          <span>
            {newer ? (
              <AppLink href={newer.href} LinkComponent={LinkComponent} className={linkClass} rel="next">
                {newer.label} →
              </AppLink>
            ) : null}
          </span>
        </nav>
      ) : null}
    </article>
  );
}
