# Plan: page frame, page title and news components (v0.6.0)

Status: implemented on branch feat/page-components, 2026-12-04 (not tagged).

## Why

Three apps carry their own copies of the same page parts:

| Part | Kasane (`iiif/iiif-kasane`) | Awase (`genji/awase`) | Utsushi (`toyo/tei-iiif-editor`, `apps/editor`) |
|---|---|---|---|
| `PageContainer` (wide / text frame) | `src/components/layout/PageContainer.tsx` | same, plus a white panel in `text` | same, plus `sidebar` / `mobileNav` for `/docs` |
| `PageToc` ("On this page") | `src/components/layout/PageToc.tsx` | identical to Kasane | copy |
| Page title (serif h1 + one line) | written inline in each page | `PageHero` (blue band, portal type) | written inline, different sizes per page |
| News list (`/news`) | `NewsListContent.tsx`: rows copied by hand from `News`, because `News` always renders an h2 | same rows inside a `Panel` | cards with an excerpt (does not match the others) |
| News detail (`/news/:id`) | back link, date, serif h1, body | `PageHero` with back link | date, sans h1, body, back / older / newer below |

`News` cannot be used on a `/news` page because its heading is fixed to an h2 inside a padded `section`.
So each app re-typed the list, and the copies have drifted (Utsushi's news looks unlike its own `/docs`).

## What to add

All new components are presentational and keep the existing rules of this package:
no dependency on Next.js, next-intl or a router (links go through `LinkLike`, labels come in as props),
Tailwind classes with `--ds-*` tokens only, `"use client"` on files that use hooks.

### 1. `PageContainer`

The Kasane frame, with Utsushi's two optional props.

```ts
interface PageContainerProps {
  width?: "wide" | "text";          // default "wide"
  toc?: boolean;                     // text width only; default true
  tocLabel?: string;                 // default "On this page"
  sidebar?: React.ReactNode;         // text width only: left column on lg+
  mobileNav?: React.ReactNode;       // text width only: shown above the text below lg
  className?: string;
  children: React.ReactNode;
}
export const PAGE_FRAME = "container mx-auto px-4";
```

- Classes are taken from Kasane unchanged (`min-h-[60vh] py-8 sm:py-12`, `max-w-3xl`, `lg:w-56` right column),
  so Kasane can switch with no visual change.
- The background stays with the app (Kasane paints `--ds-bg` here; Awase relies on its grey ground).
  Decided: the frame paints no background; the page shell does. Kasane must paint `--ds-bg` on its shell when it switches.

### 2. `PageToc`

The Kasane component, with `next-intl` replaced by a `label` prop. Behaviour unchanged:
reads the h2 headings inside `targetId`, gives them ids, highlights the current one, hidden below lg and when there is one heading or none.

### 3. `PageTitle`

```ts
interface PageTitleProps {
  title: React.ReactNode;
  lead?: React.ReactNode;   // one muted line under the title
  meta?: React.ReactNode;   // small line above the title (a date on a news page)
  back?: { href: string; label: string };   // small link above everything (detail pages)
  LinkComponent?: LinkLike;
  className?: string;
}
```

Renders the "standard" type title used by Kasane and the Utsushi docs:
`h1` `text-3xl font-bold` in `--ds-font-serif`, lead `mt-2 text-sm text-[var(--ds-fg-muted)]`.
Always an h1: one per page.

The portal type's blue band (Awase's `PageHero`) is **not** in this release (see "Not in this release").

### 4. `NewsList`

The `<ul>` part of `News`, without the heading and the section padding.

```ts
interface NewsListProps {
  items: NewsItem[];        // the existing NewsItem type
  emptyText?: string;
  LinkComponent?: LinkLike;
  className?: string;
}
```

`News` is rewritten as `SectionHeading` + `NewsList` inside the same `section`, so its output does not change
(no breaking change for existing users of `News`).

### 5. `NewsArticle`

The body of a news detail page.

```ts
interface NewsArticleProps {
  date: string;                     // already formatted
  dateTime?: string;                // machine value for <time>, defaults to `date`
  title: React.ReactNode;
  back?: { href: string; label: string };
  older?: { href: string; label: string };
  newer?: { href: string; label: string };
  LinkComponent?: LinkLike;
  children: React.ReactNode;        // the body: paragraphs, video, image, buttons — the app decides
  className?: string;
}
```

Layout: back link (top, as on Kasane) → `PageTitle` with the date as `meta` → children with `space-y-6` →
older / newer links at the bottom (Utsushi has them; Kasane and Awase can leave them out).
Meant to be placed inside `<PageContainer width="text">`.

## Release

This package is installed from GitHub tags (`github:nakamura196/react-ui#v0.5.0`), not from npm
(`npm view @nakamura196/react-ui` returns 404). "Publishing" 0.6.0 means: merge, bump `package.json`,
push the tag `v0.6.0`. The tag is pushed only after the owner agrees.

Before tagging, Utsushi is tried against the branch commit (`github:nakamura196/react-ui#<sha>`)
on its `feat/news-docs-style` worktree.

## Order of work

1. This package: add the five components, `typecheck`, update `README.md` and the component list in the docs.
2. Utsushi (`feat/news-docs-style`): point to the branch commit, replace `components/layout/PageContainer.tsx`,
   `PageToc.tsx`, `src/pages/News.tsx`, `src/pages/NewsDetail.tsx`; title of `/docs` Overview with `PageTitle`.
   Screenshots before and after (ja/en, light/dark, 375px and 1440px) and the existing e2e (`news-list`, `news-not-found` test ids kept).
3. With the owner's agreement: tag `v0.6.0`, point Utsushi to the tag, PR.
4. Kasane and Awase: switch when each repository is next touched (not part of this work).

## Not in this release

- Awase's portal type parts (`PageHero` band, `Panel`, grey ground). They use Awase-only tokens (`--aw-band`, `--aw-panel`).
  Adding them belongs with a decision on portal-type tokens in `tokens.css` (`--ds-blue-900` band per the guidelines).
- Excerpts in the news list. Utsushi's current cards show the first 90 characters; the shared list shows date + title only, as Kasane does.
