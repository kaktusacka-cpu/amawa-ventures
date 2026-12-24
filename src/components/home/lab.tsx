import Link from "next/link";
import { LabCards } from "@/components/lab/lab-cards";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function LabSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band">
      <div className="wrap">
        <div className="head-row">
          <h2 data-eb={t.lab.eyebrow}>{t.lab.title}</h2>
          <Link className="link" href={path("lab")}>
            {t.lab.link}
          </Link>
        </div>
        <p className="lede" style={{ margin: "0 auto 28px", textAlign: "center" }}>
          {t.lab.lead}
        </p>
        <LabCards locale={locale} limit={3} className="posts" />
      </div>
    </section>
  );
}
