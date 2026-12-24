import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { ClosingBlock } from "./closing-block";

type PageShellProps = {
  locale: Locale;
  /** Name used by the styles that belong to one page only */
  view: string;
  /** The contact block at the end. Off on Contact and on the legal pages. */
  closing?: boolean;
  children: ReactNode;
};

export function PageShell({ locale, view, closing = true, children }: PageShellProps) {
  return (
    <main id="main-content" tabIndex={-1}>
      <div data-view={view}>{children}</div>
      {closing ? <ClosingBlock locale={locale} /> : null}
    </main>
  );
}
