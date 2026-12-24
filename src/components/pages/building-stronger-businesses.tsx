import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { photos, people } from "@/content/images";
import { buildingStrongerBusinessesCopy } from "@/content/pages/building-stronger-businesses";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const areasItemsMedia = [
  { icon: "compass" },
  { icon: "search" },
  { icon: "layers" },
  { icon: "trend" },
  { icon: "presentation" },
  { icon: "team" },
];

export function BuildingStrongerBusinessesPage({ locale }: { locale: Locale }) {
  const t = buildingStrongerBusinessesCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="imm-hero caso-hero">
        <Image
          src={photos.sesion}
          alt={t.hero.alt}
          style={{ objectPosition: "60% 50%" }}
          sizes="100vw"
          preload
        />
        <div className="wrap">
          <p className="lab">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
          <p className="facts2">{t.hero.text}</p>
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
          <h2>{t.areas.title}</h2>
          <ul className="caso-amb">
            {t.areas.items.map((item, index) => {
              const media = areasItemsMedia[index];
              return (
                <li key={item.heading}>
                  <Icon name={media.icon} />
                  <h3>{item.heading}</h3>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t.stories.title}</h2>
          <div className="caso-hist">
            <article>
              <p className="caso-medio">{t.stories.text}</p>
              <h3>{t.stories.heading}</h3>
              <p>{t.stories.text2}</p>
              <p>
                <span>{t.stories.detail}</span> <b>{t.stories.label}</b>
                {t.stories.text3}
              </p>
            </article>
            <article>
              <p className="caso-medio">{t.stories.text4}</p>
              <h3>{t.stories.heading2}</h3>
              <p>{t.stories.text5}</p>
              <p>
                <span>{t.stories.detail2}</span> <b>{t.stories.label2}</b>
                {t.stories.text6}
              </p>
              <p className="small">{t.stories.text7}</p>
              <a
                className="link"
                href="https://www.hijiffy.com/es/news/resumen-del-2026-en-hijiffy"
                target="_blank"
                rel="noopener"
              >
                {t.stories.link}
              </a>
            </article>
            <article>
              <p className="caso-medio">{t.stories.text8}</p>
              <h3>{t.stories.heading3}</h3>
              {t.stories.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.experience.title}</h2>
          <div className="caso-120">
            <b>{t.experience.label}</b>
            <div className="caso-txt">
              <h3>{t.experience.heading}</h3>
              <p>{t.experience.text}</p>
              <p className="small">{t.experience.text2}</p>
            </div>
          </div>
          <div className="caso-dos">
            <h2>{t.experience.title2}</h2>
            <figure className="caso-txt caso-firma">
              <blockquote>
                {t.experience.paragraphs.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </blockquote>
              <figcaption>
                <b>{t.experience.label2}</b>
                <span>{t.experience.detail}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t.testimonials.title}</h2>
          <div className="caso-par">
            <figure>
              <div className="tfoto tini" aria-hidden="true">
                {t.testimonials.text}
              </div>
              <blockquote>
                {t.testimonials.paragraphs.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </blockquote>
              <figcaption>
                <b>{t.testimonials.label}</b>
                <span>{t.testimonials.detail}</span>
                <a className="link" href="https://www.mamaglow.app" target="_blank" rel="noopener">
                  {t.testimonials.link}
                </a>
              </figcaption>
            </figure>
            <figure>
              <div className="tfoto">
                <Image src={people.pedroChaparro} alt="" sizes="132px" />
              </div>
              <blockquote>
                <p>{t.testimonials.text2}</p>
              </blockquote>
              <figcaption>
                <b>{t.testimonials.label2}</b>
                <span>{t.testimonials.detail2}</span>
                <span>{t.testimonials.detail3}</span>
                <a className="link" href="https://learningbuddi.es" target="_blank" rel="noopener">
                  {t.testimonials.link2}
                </a>
              </figcaption>
            </figure>
          </div>
          <h2 className="h2b">{t.testimonials.title2}</h2>
          <PartnerLogos
            oneRow
            locale={locale}
            ids={["camara", "opentop", "startupvalencia", "ickk", "inovia", "technicom", "inqb"]}
          />
        </div>
      </section>
    </>
  );
}
