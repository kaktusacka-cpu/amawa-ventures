import Image from "next/image";
import { ServiceTabs } from "@/components/ui/service-tabs";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { RelatedLab } from "@/components/lab/related-lab";
import { photos } from "@/content/images";
import { experiencesCopy } from "@/content/pages/experiences";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const offersCardsMedia = [
  { photo: photos.montana },
  { photo: photos.costa },
  { photo: photos.sendero },
  { photo: photos.cumbre },
];
const offersCards2Media = [
  { photo: photos.circulo },
  { photo: photos.refugio },
  { photo: photos.rio },
];

export function ExperiencesPage({ locale }: { locale: Locale }) {
  const t = experiencesCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="page-hero">
        <Image src={photos.montana} alt={t.hero.alt} sizes="100vw" preload />
        <div className="wrap">
          <p className="name">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
        </div>
      </section>

      <ServiceTabs locale={locale} current="experiences" />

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
            images={[photos.cumbre, photos.rafting, photos.senderista, photos.costa]}
            className="tall"
            offset={0}
          />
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
                      <Link className="link" href={path("contact")}>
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
              <Image src={photos.montana} alt="" sizes="(max-width: 760px) 100vw, 400px" />
              <div>
                <h3>{t.offers.heading}</h3>
                <p>{t.offers.text}</p>
                <p>
                  <Link className="link" href={path("nepal")}>
                    {t.offers.link}
                  </Link>
                </p>
              </div>
            </article>
            {t.offers.cards2.map((item, index) => {
              const media = offersCards2Media[index];
              return (
                <article key={item.heading} className="mini">
                  <Image src={media.photo} alt="" sizes="(max-width: 760px) 100vw, 400px" />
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

      <section className="band" id="offsites">
        <div className="wrap split">
          <div className="caso-txt">
            <h2>{t.offsites.title}</h2>
            <h3 style={{ margin: "10px 0 18px" }}>{t.offsites.heading}</h3>
            {t.offsites.paragraphs.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <p>
              <Link className="link" href={path("contact")}>
                {t.offsites.link}
              </Link>
            </p>
          </div>
          <RotatingPhotos
            images={[photos.sendero]}
            alts={t.offsites.photoAlts}
            className="tall"
            offset={1}
          />
        </div>
      </section>

      <section className="band" style={{ "--tone": "#17695c", paddingTop: "0" } as CSSProperties}>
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
              <Link className="link" href={path("learningThroughContribution")}>
                {t.successStory.link}
              </Link>
            </p>
            <p style={{ marginTop: "10px" }}>
              <Link className="link" href={path("cases")}>
                {t.successStory.link2}
              </Link>
            </p>
          </div>
          <div>
            <h3 className="forwho" style={{ marginTop: "0" }}>
              {t.successStory.heading2}
            </h3>
            <PartnerLogos locale={locale} ids={["accessnepal", "oceanica"]} small />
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

      <RelatedLab locale={locale} ids={["a2"]} />
    </>
  );
}
