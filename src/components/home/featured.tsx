import Link from "next/link";
import { CaseCard } from "@/components/cases/case-card";
import { getCases } from "@/content/cases";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function FeaturedSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band" id="destacados">
      <div className="wrap">
        <div className="head-row">
          <h2 data-eb={t.featured.eyebrow}>{t.featured.title}</h2>
          <Link className="link" href={path("cases")}>
            {t.featured.link}
          </Link>
        </div>
        <div className="cases3" id="home-cases">
          {getCases(locale)
            .filter((item) => item.featured)
            .map((item) => (
              <CaseCard key={item.title} item={item} locale={locale} compact />
            ))}
        </div>
      </div>
    </section>
  );
}
