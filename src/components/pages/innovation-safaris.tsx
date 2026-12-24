import Image from "next/image";
import Link from "next/link";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import { Icon } from "@/components/ui/icon";
import type { CSSProperties } from "react";
import { photos } from "@/content/images";
import { innovationSafarisCopy } from "@/content/pages/innovation-safaris";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const exploreItemsMedia = [
  { icon: "growth" },
  { icon: "users" },
  { icon: "target" },
  { icon: "flask" },
  { icon: "rocket" },
  { icon: "bulb" },
];

export function InnovationSafarisPage({ locale }: { locale: Locale }) {
  const t = innovationSafarisCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero caso-hero">
        <Image
          src={photos.sesion}
          alt={t.hero.alt}
          style={{ objectPosition: "50% 40%" }}
          sizes="100vw"
          preload
        />
        <div className="wrap">
          <p className="lab">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
          <p className="facts2">{t.hero.text}</p>
          <Link className="btn btn-yellow" href={path("contact")}>
            {t.hero.cta}
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="caso-volver">
            <Link href={path("bridge")}>{t.about.link}</Link>
          </p>
          <div className="split">
            <div className="caso-txt">
              <h2 style={{ marginBottom: "20px" }}>{t.about.title}</h2>
              {t.about.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <RotatingPhotos
              images={[photos.mesa, photos.teatro, photos.taller, photos.cac]}
              className="tall"
              offset={0}
            />
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.explore.title}</h2>
          <ul className="impulsar solo">
            {t.explore.items.map((item, index) => {
              const media = exploreItemsMedia[index];
              return (
                <li key={item.text}>
                  <Icon name={media.icon} />
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="caso-dos">
            <h2>{t.experience.title}</h2>
            <div className="caso-txt">
              <p>{t.experience.text}</p>
              <ul className="caso-lista">
                {t.experience.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.experience.title2}</h2>
            <div className="caso-txt">
              <ul className="caso-lista">
                {t.experience.items2.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint" style={{ "--tone": "#17695c" } as CSSProperties}>
        <div className="wrap">
          <h2>{t.process.title}</h2>
          <ol className="steps cuatro">
            {t.process.items.map((item) => (
              <li key={item.heading}>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="caso-dos">
            <h2>{t.ecosystems.title}</h2>
            <div className="caso-txt">
              {t.ecosystems.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.ecosystems.title2}</h2>
            <div className="caso-txt">
              {t.ecosystems.paragraphs2.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="saliendo">
        <Image src={photos.audiencia} alt={t.closing.alt} sizes="100vw" />
        <div className="wrap">
          <h2>{t.closing.title}</h2>
          <p className="lede">{t.closing.lead}</p>
          <Link className="btn btn-yellow" href={path("contact")}>
            {t.closing.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
