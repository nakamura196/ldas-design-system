"use client";

import * as React from "react";

// "On this page" list for pages meant to be read (help, terms, news, docs).
// It reads the h2 headings inside `targetId`, so the page content needs no change.
// Shown only when the page has two or more sections: one link is not a table of contents.
// PageContainer hides its column below lg.

type Item = { id: string; text: string };

// Distance from the top of the window at which a heading counts as "being read".
const ACTIVE_OFFSET = 48;

function slugify(text: string): string {
  return text
    .trim()
    .replace(/[\s　]+/g, "-")
    .replace(/[^\p{L}\p{N}_-]/gu, "")
    .toLowerCase();
}

function collect(root: HTMLElement): Item[] {
  const used = new Set<string>();
  return Array.from(root.querySelectorAll("h2")).map((h, i) => {
    let id = h.id;
    if (!id) {
      const base = slugify(h.textContent ?? "") || `section-${i + 1}`;
      id = base;
      for (
        let n = 2;
        used.has(id) || (document.getElementById(id) && document.getElementById(id) !== h);
        n++
      ) {
        id = `${base}-${n}`;
      }
      h.id = id;
    }
    used.add(id);
    h.style.scrollMarginTop = "1.5rem";
    return { id, text: h.textContent?.trim() ?? "" };
  });
}

export interface PageTocProps {
  /** id of the element whose h2 headings are listed. */
  targetId: string;
  /** Title of the list (default "On this page"). */
  label?: string;
}

export function PageToc({ targetId, label = "On this page" }: PageTocProps) {
  const [items, setItems] = React.useState<Item[]>([]);
  const [active, setActive] = React.useState<string | null>(null);

  // Read the headings, and again when the content changes (some pages load it later).
  React.useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const update = () => {
      const next = collect(root);
      setItems((prev) =>
        prev.length === next.length &&
        prev.every((p, i) => p.id === next[i].id && p.text === next[i].text)
          ? prev
          : next,
      );
    };
    update();
    // The ids are added after the browser looked for the #hash, so jump to it now.
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash) root.querySelector(`[id="${CSS.escape(hash)}"]`)?.scrollIntoView({ block: "start" });
    const observer = new MutationObserver(update);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [targetId]);

  // The current section is the last heading that has scrolled past the top of the window.
  React.useEffect(() => {
    if (items.length < 2) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current: string | null = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = item.id;
      }
      // At the very bottom the last sections may never reach the top: mark the last one.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = items[items.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label={label} className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--ds-fg-muted)]">
        {label}
      </p>
      <ul className="space-y-1 border-l border-[var(--ds-border)] text-sm">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  const el = document.getElementById(item.id);
                  if (!el) return;
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                  history.replaceState(null, "", `#${encodeURIComponent(item.id)}`);
                }}
                className={`-ml-px block border-l-2 py-1 pl-3 leading-snug transition-colors ${
                  isActive
                    ? "border-[var(--ds-primary)] font-medium text-[var(--ds-fg)]"
                    : "border-transparent text-[var(--ds-fg-muted)] hover:text-[var(--ds-fg)]"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
