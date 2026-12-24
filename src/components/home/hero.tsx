import Link from "next/link";
import { BrandVideo } from "@/components/ui/brand-video";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function HeroSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="hero h-ess" data-hero="6">
      <div className="wrap">
        <h1>{t.hero.title}</h1>
        <p className="say">{t.hero.text}</p>
        <p className="sub2">{t.hero.text2}</p>
        <div className="cta">
          <Link className="btn btn-solid" href={path("immersion")}>
            {t.hero.cta}
          </Link>
          <Link className="btn btn-ghost" href={path("contact")}>
            {t.hero.cta2}
          </Link>
        </div>
        <BrandVideo label={t.hero.videoLabel} />
      </div>
    </section>
  );
}
