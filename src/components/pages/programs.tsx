import Image from "next/image";
import { ServiceTabs } from "@/components/ui/service-tabs";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import { Icon } from "@/components/ui/icon";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CaseCard } from "@/components/cases/case-card";
import { getCases } from "@/content/cases";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { photos } from "@/content/images";
import { programsCopy } from "@/content/pages/programs";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const goalsItemsMedia = [
  { icon: "users" },
  { icon: "rocket" },
  { icon: "flask" },
  { icon: "target" },
  { icon: "bulb" },
  { icon: "growth" },
];
const servicesCardsMedia = [
  { photo: photos.sesion },
  { photo: photos.mesa },
  { photo: photos.workshop },
  { photo: photos.audiencia },
  { photo: photos.taller },
  { photo: photos.conferencia },
];

export function ProgramsPage({ locale }: { locale: Locale }) {
  const t = programsCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="page-hero">
        <Image src={photos.sesion} alt={t.hero.alt} sizes="100vw" preload />
        <div className="wrap">
          <p className="name">{t.hero.tag}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.text}</p>
        </div>
      </section>

      <ServiceTabs locale={locale} current="programs" />

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{t.about.title}</h2>
            <p className="lede" style={{ marginTop: "20px" }}>
              {t.about.lead}
            </p>
            <p className="lede detail">{t.about.lead2}</p>
            <h3 className="forwho">{t.about.heading}</h3>
            <p className="lede">{t.about.lead3}</p>
          </div>
          <RotatingPhotos
            images={[photos.sesion, photos.workshop, photos.teatro, photos.taller]}
            className="tall"
            offset={0}
          />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.goals.title}</h2>
          <ul className="impulsar">
            {t.goals.items.map((item, index) => {
              const media = goalsItemsMedia[index];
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
          <h2>{t.programs.title}</h2>
          <p className="lede" style={{ marginTop: "18px", maxWidth: "64ch" }}>
            {t.programs.lead}
          </p>
          <div className="offers">
            <article className="offer">
              <Image
                src={photos.taller}
                alt={t.programs.alt}
                sizes="(max-width: 760px) 100vw, 400px"
              />
              <div className="offer-body">
                <h3>{t.programs.heading}</h3>
                <p className="offer-sub">{t.programs.text}</p>
                <p>{t.programs.text2}</p>
                <div>
                  <p className="goals-t">{t.programs.text3}</p>
                  <ul className="goals">
                    {t.programs.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Link className="link" href={path("contact")}>
                    {t.programs.link}
                  </Link>
                </div>
                <p className="offer-caso">
                  <Link href={path("boost4market")}>{t.programs.link2}</Link>
                </p>
              </div>
            </article>
            <article className="offer">
              <Image
                src={photos.teatro}
                alt={t.programs.alt2}
                sizes="(max-width: 760px) 100vw, 400px"
              />
              <div className="offer-body">
                <h3>{t.programs.heading2}</h3>
                <p>{t.programs.text4}</p>
                <div>
                  <Link className="link" href={path("contact")}>
                    {t.programs.link3}
                  </Link>
                </div>
              </div>
            </article>
            <article className="offer">
              <Image
                src={photos.reunion}
                alt={t.programs.alt3}
                sizes="(max-width: 760px) 100vw, 400px"
              />
              <div className="offer-body">
                <h3>{t.programs.heading3}</h3>
                {t.programs.paragraphs.map((item) => (
                  <p key={item}>{item}</p>
                ))}
                <div>
                  <Link className="link" href={path("contact")}>
                    {t.programs.link4}
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.services.title}</h2>
          <p className="lede" style={{ marginTop: "16px" }}>
            {t.services.lead}
          </p>
          <div className="mini3 tres">
            {t.services.cards.map((item, index) => {
              const media = servicesCardsMedia[index];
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
          <p className="prog-cta">
            <Link className="btn btn-solid" href={path("contact")}>
              {t.services.cta}
            </Link>
          </p>
        </div>
      </section>

      <section className="band" style={{ "--tone": "#17695c" } as CSSProperties}>
        <div className="wrap">
          <h2>{t.approach.title}</h2>
          <ol className="steps cuatro">
            {t.approach.items.map((item) => (
              <li key={item.heading}>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="head-row">
            <h2>{t.featuredProjects.title}</h2>
            <Link className="link" href={path("cases")}>
              {t.featuredProjects.link}
            </Link>
          </div>
          <div className="prog-casos">
            {getCases(locale)
              .filter((item) => item.line === "programs")
              .map((item) => (
                <CaseCard
                  key={item.title}
                  item={
                    item.programsText
                      ? { ...item, subtitle: undefined, text: item.programsText }
                      : item
                  }
                  locale={locale}
                />
              ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingBottom: "0" }}>
        <div className="wrap">
          <h2>{t.partners.title}</h2>
          <PartnerLogos
            locale={locale}
            ids={["ickk", "technicom", "oceanica", "inqb", "skylab", "startupvalencia", "redit", "aimplas", "verbal", "inovia"]}
            style={{ marginTop: "32px" }}
          />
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
    </>
  );
}
