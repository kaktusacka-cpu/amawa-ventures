import Image from "next/image";
import Link from "next/link";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { photos } from "@/content/images";
import { learningThroughContributionCopy } from "@/content/pages/learning-through-contribution";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const experienceCardsMedia = [
  { photo: photos.refugio },
  { photo: photos.cumbre },
  { photo: photos.montana },
  { photo: photos.circulo },
];

export function LearningThroughContributionPage({ locale }: { locale: Locale }) {
  const t = learningThroughContributionCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero caso-hero">
        <Image
          src={photos.senderista}
          alt={t.hero.alt}
          style={{ objectPosition: "50% 45%" }}
          sizes="100vw"
          preload
        />
        <div className="wrap">
          <p className="lab">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
          <p className="facts2">{t.hero.text}</p>
          <p className="small">{t.hero.text2}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="caso-volver">
            <Link href={path("cases")}>{t.purpose.link}</Link>
          </p>
          <div className="caso-dos">
            <h2>{t.purpose.title}</h2>
            <div className="caso-txt">
              {t.purpose.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.purpose.title2}</h2>
            <div className="caso-txt">
              {t.purpose.paragraphs2.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.experience.title}</h2>
          <div className="mini3 caso-dim">
            {t.experience.cards.map((item, index) => {
              const media = experienceCardsMedia[index];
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
          <h2>{t.figures.title}</h2>
          <ul className="caso-cifras cuatro">
            {t.figures.items.map((item) => (
              <li key={item.label}>
                <b>{item.label}</b>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
          <h2 className="h2b">{t.figures.title2}</h2>
          <ol className="caso-linea">
            {t.figures.items2.map((item) => (
              <li key={item.heading}>
                <b>{item.label}</b>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="caso-dos">
            <h2>{t.learning.title}</h2>
            <div className="caso-txt">
              {t.learning.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.learning.title2}</h2>
            <PartnerLogos locale={locale} ids={["ewe", "accessnepal", "chainforchange"]} />
          </div>
        </div>
      </section>

      <section className="saliendo">
        <Image src={photos.nieve} alt={t.closing.alt} sizes="100vw" />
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
