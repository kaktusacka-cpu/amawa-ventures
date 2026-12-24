import Link from "next/link";
import { siteCopy } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";

const tabs = [
  { route: "programs", name: "Amawa Programs" },
  { route: "bridge", name: "Amawa Bridge" },
  { route: "experiences", name: "Amawa Experiences" },
] as const;

type ServiceTabsProps = { locale: Locale; current: (typeof tabs)[number]["route"] };

export function ServiceTabs({ locale, current }: ServiceTabsProps) {
  return (
    <nav className="svc-tabs" aria-label={siteCopy[locale].nav.servicesLabel}>
      <div className="wrap">
        {tabs.map(({ route, name }) => (
          <Link
            key={route}
            href={routePath(locale, route)}
            // The visitor stays at the same height of the page when changing tab
            scroll={false}
            aria-current={route === current ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
