import Image from "next/image";
import Link from "next/link";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import { RelatedLab } from "@/components/lab/related-lab";
import { photos } from "@/content/images";
import { immersionCopy } from "@/content/pages/immersion";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const takeawaysCardsMedia = [
  { photo: photos.reunion },
  { photo: photos.cac },
  { photo: photos.workshop },
];

export function ImmersionPage({ locale }: { locale: Locale }) {
  const t = immersionCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero">
        <Image src={photos.valenciaPano} alt={t.hero.alt} sizes="100vw" preload />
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
        <div className="wrap split">
          <div>
            <h2>{t.about.title}</h2>
            <p className="lede" style={{ marginTop: "20px" }}>
              {t.about.lead}
            </p>
            <div className="factgrid">
              {t.about.items.map((item) => (
                <div key={item.label}>
                  <span>{item.detail}</span>
                  <b>{item.label}</b>
                </div>
              ))}
            </div>
          </div>
          <RotatingPhotos
            images={[photos.cac, photos.conferencia, photos.audiencia, photos.workshop]}
            alts={t.about.photoAlts}
            className="tall"
            offset={0}
          />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.takeaways.title}</h2>
          <div className="mini3">
            {t.takeaways.cards.map((item, index) => {
              const media = takeawaysCardsMedia[index];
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
          <h2>{t.faq.title}</h2>
          <div className="faq">
            {t.faq.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="saliendo">
        <Image src={photos.audiencia} alt={t.closing.alt} sizes="100vw" />
        <div className="wrap">
          <h2>{t.closing.title}</h2>
          <Link className="btn btn-yellow" href={path("contact")}>
            {t.closing.cta}
          </Link>
        </div>
      </section>

      <RelatedLab locale={locale} ids={["a1"]} />
    </>
  );
}
