import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/images";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function NextEditionSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="next">
      <Image src={photos.valenciaPano} className="next-bg" alt={t.nextEdition.alt} sizes="100vw" />
      <div className="wrap">
        <div>
          <span className="lab">{t.nextEdition.tag}</span>
          <strong>{t.nextEdition.label}</strong>
          <span className="facts2">{t.nextEdition.detail}</span>
        </div>
        <Link className="btn btn-yellow" href={path("immersion")}>
          {t.nextEdition.cta}
        </Link>
      </div>
    </section>
  );
}
