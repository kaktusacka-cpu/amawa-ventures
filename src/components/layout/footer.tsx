import Link from "next/link";
import { siteCopy } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { routePath, type RouteName } from "@/lib/routes";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { nav, footer } = siteCopy[locale];
  const pages: [RouteName, string][] = [
    ["home", nav.home],
    ["bridge", "Bridge"],
    ["programs", "Programs"],
    ["experiences", "Experiences"],
    ["cases", nav.cases],
    ["about", nav.about],
    ["lab", "Lab"],
    ["contact", nav.contact],
  ];
  const legal: [RouteName, string][] = [
    ["legalNotice", footer.legalNotice],
    ["privacy", footer.privacy],
    ["cookies", footer.cookies],
  ];
  const links = (items: [RouteName, string][]) =>
    items.map(([route, label]) => (
      <Link key={route} href={routePath(locale, route)}>
        {label}
      </Link>
    ));

  return (
    <footer>
      <div className="wrap">
        <span>{footer.place}</span>
        <nav aria-label={footer.label}>{links(pages)}</nav>
      </div>
      <div className="wrap pie-legal">
        <span>{footer.company}</span>
        <nav aria-label={footer.legalLabel}>{links(legal)}</nav>
      </div>
    </footer>
  );
}
