import Image from "next/image";
import { ServiceTabs } from "@/components/ui/service-tabs";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { RelatedLab } from "@/components/lab/related-lab";
import { photos } from "@/content/images";
import { bridgeCopy } from "@/content/pages/bridge";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const offersCardsMedia = [
  { photo: photos.valencia, href: "immersion" },
  { photo: photos.sesion, href: "contact" },
] as const;

export function BridgePage({ locale }: { locale: Locale }) {
  const t = bridgeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="page-hero">
        <Image src={photos.valencia} alt={t.hero.alt} sizes="100vw" preload />
        <div className="wrap">
          <p className="name">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
        </div>
      </section>

      <ServiceTabs locale={locale} current="bridge" />

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{t.about.title}</h2>
            <p className="lede" style={{ marginTop: "20px" }}>
              {t.about.lead}
            </p>
            {t.about.paragraphs.map((item) => (
              <p key={item} className="lede detail">
                {item}
              </p>
            ))}
            <h3 className="forwho">{t.about.heading}</h3>
            <p className="lede">{t.about.lead2}</p>
          </div>
          <RotatingPhotos
            images={[photos.valencia, photos.cac, photos.conferencia, photos.audiencia]}
            className="tall"
            offset={0}
          />
        </div>
      </section>

      <section className="band" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <h2>{t.directions.title}</h2>
          <div className="dirs both">
            <div id="bridge-a-espana">
              <h3>{t.directions.heading}</h3>
              <ul>
                {t.directions.items.map((item) => (
                  <li key={item.label}>
                    <b>{item.label}</b> {item.item}
                  </li>
                ))}
              </ul>
            </div>
            <div id="bridge-a-europa">
              <h3>{t.directions.heading2}</h3>
              <ul>
                {t.directions.items2.map((item) => (
                  <li key={item.label}>
                    <b>{item.label}</b> {item.item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.offers.title}</h2>
          <div className="offers">
            {t.offers.cards.map((item, index) => {
              const media = offersCardsMedia[index];
              return (
                <article key={item.heading} className="offer">
                  <Image src={media.photo} alt={item.alt} sizes="(max-width: 760px) 100vw, 400px" />
                  <div className="offer-body">
                    <h3>{item.heading}</h3>
                    <p>{item.text}</p>
                    <div>
                      <Link className="link" href={path(media.href)}>
                        {item.link}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <h2 className="h2b">{t.offers.title2}</h2>
          <div className="mini3">
            <article className="mini">
              <Image src={photos.conferencia} alt="" sizes="(max-width: 760px) 100vw, 400px" />
              <div>
                <h3>{t.offers.heading}</h3>
                <p>{t.offers.text}</p>
              </div>
            </article>
            <article className="mini">
              <Image src={photos.cac} alt="" sizes="(max-width: 760px) 100vw, 400px" />
              <div>
                <h3>{t.offers.heading2}</h3>
                <p>{t.offers.text2}</p>
                <p>
                  <Link className="link" href={path("innovationSafaris")}>
                    {t.offers.link}
                  </Link>
                </p>
              </div>
            </article>
            <article className="mini">
              <Image src={photos.reunion} alt="" sizes="(max-width: 760px) 100vw, 400px" />
              <div>
                <h3>{t.offers.heading3}</h3>
                <p>{t.offers.text3}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band" style={{ "--tone": "#17695c" } as CSSProperties}>
        <div className="wrap">
          <h2>{t.process.title}</h2>
          <ol className="steps">
            {t.process.items.map((item) => (
              <li key={item.heading}>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split al-start">
          <div>
            <h2>{t.successStory.title}</h2>
            <h3 style={{ marginTop: "20px" }}>{t.successStory.heading}</h3>
            <p style={{ marginTop: "10px", maxWidth: "56ch" }}>{t.successStory.text}</p>
            <p style={{ marginTop: "18px" }}>
              <Link className="link" href={path("cases")}>
                {t.successStory.link}
              </Link>
            </p>
          </div>
          <div>
            <h3 className="forwho" style={{ marginTop: "0" }}>
              {t.successStory.heading2}
            </h3>
            <PartnerLogos
              locale={locale}
              ids={[
                "startupvalencia",
                "camara",
                "uv",
                "upv",
                "opentop",
                "ickk",
                "technicom",
                "inqb",
              ]}
              small
            />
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

      <RelatedLab locale={locale} ids={["a1"]} />
    </>
  );
}
