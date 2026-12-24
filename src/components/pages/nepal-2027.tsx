import Image from "next/image";
import Link from "next/link";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import { photos } from "@/content/images";
import { nepal2027Copy } from "@/content/pages/nepal-2027";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const dimensionsCardsMedia = [
  { photo: photos.circulo },
  { photo: photos.refugio },
  { photo: photos.cumbre },
  { photo: photos.montana },
];

export function Nepal2027Page({ locale }: { locale: Locale }) {
  const t = nepal2027Copy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero caso-hero">
        <Image
          src={photos.nieve}
          alt={t.hero.alt}
          style={{ objectPosition: "100% 50%" }}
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
            <Link href={path("experiences")}>{t.about.link}</Link>
          </p>
          <div className="split al-start">
            <div className="caso-txt">
              <h2 style={{ marginBottom: "20px" }}>{t.about.title}</h2>
              {t.about.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <div>
              <div className="factgrid" style={{ marginTop: "0" }}>
                {t.about.items.map((item) => (
                  <div key={item.label}>
                    <span>{item.detail}</span>
                    <b>{item.label}</b>
                  </div>
                ))}
              </div>
              <RotatingPhotos
                images={[photos.montana]}
                alts={t.about.photoAlts}
                className="tall"
                style={{ marginTop: "24px" }}
                offset={0}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.dimensions.title}</h2>
          <div className="mini3 caso-dim">
            {t.dimensions.cards.map((item, index) => {
              const media = dimensionsCardsMedia[index];
              return (
                <article key={item.heading} className="mini">
                  <Image src={media.photo} alt={item.alt} sizes="(max-width: 760px) 100vw, 400px" />
                  <div>
                    <h3>{item.heading}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="caso-dos">
            <h2>{t.audience.title}</h2>
            <div className="caso-txt">
              {t.audience.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="saliendo">
        <Image src={photos.senderista} alt={t.closing.alt} sizes="100vw" />
        <div className="wrap">
          <h2>{t.closing.title}</h2>
          <Link className="btn btn-yellow" href={path("contact")}>
            {t.closing.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
