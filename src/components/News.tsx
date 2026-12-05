import * as React from "react";
import type { LinkLike } from "./types";
import { SectionHeading } from "./SectionHeading";
import { NewsList, type NewsItem } from "./NewsList";

export type { NewsItem };

export interface NewsProps {
  heading: string;
  items: NewsItem[];
  emptyText?: string;
  LinkComponent?: LinkLike;
  className?: string;
}

/** お知らせ（News）セクション。見出し + NewsList。トップページ用。/news のページには NewsList を使う。 */
export function News({
  heading,
  items,
  emptyText,
  LinkComponent,
  className,
}: NewsProps) {
  return (
    <section className={`container mx-auto px-4 py-12 ${className ?? ""}`}>
      <SectionHeading>{heading}</SectionHeading>
      <NewsList items={items} emptyText={emptyText} LinkComponent={LinkComponent} />
    </section>
  );
}
