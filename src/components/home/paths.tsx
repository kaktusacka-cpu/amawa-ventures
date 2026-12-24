import Link from "next/link";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const itemsMedia = [{ href: "programs" }, { href: "bridge" }, { href: "experiences" }] as const;

export function PathsSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band" id="caminos">
      <div className="wrap">
        <h2>{t.paths.title}</h2>
        <div className="paths3">
          {t.paths.items.map((item, index) => {
            const media = itemsMedia[index];
            return (
              <Link key={item.heading} className="pcard" href={path(media.href)}>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
                <span className="go">{item.link}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
