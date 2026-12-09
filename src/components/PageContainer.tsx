"use client";

import * as React from "react";
import { PageToc } from "./PageToc";

// The outer frame of a page body. Width and padding are decided here only, not on each page.
// - wide: the top page and list pages. Same frame as Header and Footer (`container mx-auto px-4`),
//   so the left and right edges line up.
// - text: pages meant to be read (help, terms, news, docs). Same frame, so the left edge still lines up,
//   but the text wraps at 768px. On lg+ the right column lists the page's sections (PageToc),
//   and an optional left column holds a menu (`sidebar`, e.g. documentation topics).
// Pages that use the whole screen (viewers, editors, search results) do not use this.
// The background is left to the app's page shell.

import { PAGE_FRAME } from "./frame";
export { PAGE_FRAME };

export interface PageContainerProps {
  width?: "wide" | "text";
  /** text width only: show the "On this page" column (default true). */
  toc?: boolean;
  /** Title of the "On this page" column. */
  tocLabel?: string;
  /** text width only: a menu in a left column on lg+. */
  sidebar?: React.ReactNode;
  /** text width only: shown above the text below lg, where the sidebar is hidden. */
  mobileNav?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function PageContainer({
  width = "wide",
  toc = true,
  tocLabel,
  sidebar,
  mobileNav,
  className = "",
  children,
}: PageContainerProps) {
  const contentId = `page-content-${React.useId().replace(/:/g, "")}`;
  return (
    <div className="min-h-[60vh] py-8 sm:py-12">
      <div className={PAGE_FRAME}>
        {width === "text" ? (
          <div className={`lg:flex lg:items-start ${sidebar ? "lg:gap-8 xl:gap-12" : "lg:gap-12"}`}>
            {sidebar ? (
              <aside className="hidden lg:block lg:w-48 lg:shrink-0 lg:self-stretch xl:w-56">
                {sidebar}
              </aside>
            ) : null}
            <div id={contentId} className={`min-w-0 max-w-3xl flex-1 ${className}`.trim()}>
              {mobileNav ? <div className="mb-6 lg:hidden">{mobileNav}</div> : null}
              {children}
            </div>
            {toc ? (
              <aside className="hidden lg:block lg:w-56 lg:shrink-0 lg:self-stretch">
                <PageToc targetId={contentId} label={tocLabel} />
              </aside>
            ) : null}
          </div>
        ) : (
          <div className={className || undefined}>{children}</div>
        )}
      </div>
    </div>
  );
}
