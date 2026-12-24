import Link from "next/link";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const itemsMedia = [
  { href: "immersion", className: "badge b-now" },
  { href: "nepal", className: "badge b-now" },
  { href: "contact", className: "badge b-now" },
  { href: "innovationSafaris", className: "badge b-up" },
  { href: "contact", className: "badge b-up" },
  { href: "programs", className: "badge b-up" },
  { href: "contact", className: "badge b-up" },
  { href: "offsites", className: "badge b-up" },
  { href: "experiences", className: "badge b-up" },
] as const;

export function AgendaSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band" id="agenda">
      <div className="wrap">
        <h2 data-eb={t.agenda.eyebrow}>{t.agenda.title}</h2>
        <div className="agenda">
          {t.agenda.items.map((item, index) => {
            const media = itemsMedia[index];
            return (
              <Link key={item.heading} className="ag" href={path(media.href)}>
                <span className={media.className}>{item.badge}</span>
                <span>
                  <h3>{item.heading}</h3>
                  <p>{item.text}</p>
                </span>
                <span className="go">{item.link}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
