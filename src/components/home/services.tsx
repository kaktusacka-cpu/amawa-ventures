import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/images";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const itemsMedia = [
  { href: "programs", photo: photos.sesion },
  { href: "bridge", photo: photos.valencia },
  { href: "experiences", photo: photos.costa },
] as const;

export function ServicesSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band" id="lineas">
      <div className="wrap">
        <h2 data-eb={t.services.eyebrow}>{t.services.title}</h2>
        <p className="lede" style={{ marginBottom: "32px" }}>
          {t.services.lead}
        </p>
        <div className="lines">
          {t.services.items.map((item, index) => {
            const media = itemsMedia[index];
            return (
              <Link key={item.heading} className="line" href={path(media.href)}>
                <Image src={media.photo} alt={item.alt} sizes="(max-width: 760px) 100vw, 400px" />
                <div className="line-body">
                  <span className="name">{item.tag}</span>
                  <h3>{item.heading}</h3>
                  <p>{item.text}</p>
                  <p>{item.text2}</p>
                  <span className="go">{item.link}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
