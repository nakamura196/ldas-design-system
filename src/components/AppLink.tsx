import * as React from "react";
import type { LinkLike } from "./types";

/** Internal: an app link through LinkComponent when given, otherwise a plain <a>. */
export function AppLink({
  href,
  className,
  children,
  LinkComponent,
  external,
  rel,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  LinkComponent?: LinkLike;
  external?: boolean;
  rel?: string;
}) {
  if (external || !LinkComponent) {
    return (
      <a
        href={href}
        className={className}
        rel={external ? "noopener noreferrer" : rel}
        {...(external ? { target: "_blank" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <LinkComponent href={href} className={className}>
      {children}
    </LinkComponent>
  );
}
