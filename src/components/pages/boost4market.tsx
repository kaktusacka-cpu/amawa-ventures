import Image from "next/image";
import Link from "next/link";
import { photos, people } from "@/content/images";
import { boost4marketCopy } from "@/content/pages/boost4market";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function Boost4marketPage({ locale }: { locale: Locale }) {
  const t = boost4marketCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero caso-hero">
        <Image src={photos.teatro} alt={t.hero.alt} sizes="100vw" preload />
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
            <Link href={path("cases")}>{t.challenge.link}</Link>
          </p>
          <div className="caso-dos">
            <h2>{t.challenge.title}</h2>
            <div className="caso-txt">
              {t.challenge.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.challenge.title2}</h2>
            <div className="caso-txt">
              {t.challenge.paragraphs2.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.figures.title}</h2>
          <ul className="caso-cifras">
            {t.figures.items.map((item) => (
              <li key={item.label}>
                <b>{item.label}</b>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="small">{t.figures.text}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="caso-dos">
            <h2>{t.results.title}</h2>
            <div className="caso-txt">
              {t.results.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.results.title2}</h2>
            <div className="caso-txt">
              <p>{t.results.text}</p>
              <ul className="caso-lista">
                {t.results.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="small">{t.results.text2}</p>
            </div>
          </div>
          <a
            className="caso-prensa"
            href="https://valenciaplaza.com/valenciaplaza/tierra-de-empresas/del-laboratorio-al-mercado-aimplas-conecta-tecnologia-talento-y-emprendimiento-para-crear-nuevas-oportunidades-de-negocio"
            target="_blank"
            rel="noopener"
          >
            <span className="caso-medio">{t.results.detail}</span>
            <strong>{t.results.label}</strong>
            <span className="go">{t.results.link}</span>
          </a>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.testimonials.title}</h2>
          <figure className="caso-voz">
            <div className="tfoto">
              <Image src={people.carolinaSalinas} alt="" sizes="132px" />
            </div>
            <div>
              <blockquote>
                {t.testimonials.paragraphs.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </blockquote>
              <figcaption>
                <b>{t.testimonials.label}</b>
                <span>{t.testimonials.detail}</span>
                <a className="link" href="https://www.aimplas.es" target="_blank" rel="noopener">
                  {t.testimonials.link}
                </a>
              </figcaption>
            </div>
          </figure>
          <div className="caso-voces">
            {t.testimonials.quotes.map((item) => (
              <figure key={item.label}>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <b>{item.label}</b>
                  <span>{item.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
