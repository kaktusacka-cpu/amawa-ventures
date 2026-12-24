import { BrandFrame } from "@/components/ui/brand-marks";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ApproachWheel } from "@/components/ui/approach-wheel";
import { RotatingPhotos } from "@/components/ui/rotating-photos";
import { TeamGrid } from "@/components/ui/team-grid";
import Link from "next/link";
import { PartnerLogos } from "@/components/ui/partner-logos";
import { photos, team } from "@/content/images";
import { aboutCopy } from "@/content/pages/about";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const nameOriginItemsMedia = [
  { tone: "var(--sun)" },
  { tone: "var(--sea)" },
  { tone: "var(--clay)" },
];
const teamMedia = [
  {
    photo: team.ralphMichaud,
    initials: "",
    href: "https://www.linkedin.com/in/ralphmichaud/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.jarmilaMuzykova,
    initials: "",
    href: "https://www.linkedin.com/in/jarmila-muzykova/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.alfredoGimenez,
    initials: "",
    href: "https://www.linkedin.com/in/alfredo-gimenez-millan/",
    linkLabel: "LinkedIn",
  },
  {
    photo: null,
    initials: "KV",
    href: "https://www.linkedin.com/in/karina-ordenar-el-caos/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.davidMunoz,
    initials: "",
    href: "https://www.linkedin.com/in/david-munoz-tirado/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.inkoMarcaide,
    initials: "",
    href: "https://www.linkedin.com/in/inko-marcaide/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.dianaMeri,
    initials: "",
    href: "https://www.linkedin.com/in/diana-meri/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.carmenTomas,
    initials: "",
    href: "https://www.linkedin.com/in/carmentomas1/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.alfonsoGonzalez,
    initials: "",
    href: "https://www.linkedin.com/in/alfonso-xos%C3%A9-gonz%C3%A1lez-cabarcos-7b4a8488/",
    linkLabel: "LinkedIn",
  },
  { photo: team.coquePerez, initials: "", href: null, linkLabel: "" },
  {
    photo: team.fernandoEstelles,
    initials: "",
    href: "https://www.linkedin.com/in/fernando-estell%C3%A9s-mart%C3%ADnez-622758155/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.fannyCollado,
    initials: "",
    href: "https://www.linkedin.com/in/fanny-collado-5b7a5914/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.stefaniaPuzderova,
    initials: "",
    href: "https://www.linkedin.com/in/%C5%A1tef%C3%A1nia-puzderov%C3%A1/",
    linkLabel: "LinkedIn",
    lang: "en",
  },
  {
    photo: team.jorgeGomez,
    initials: "",
    href: "https://www.linkedin.com/in/gomezayalajorge/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.dominikaKolackovska,
    initials: "",
    href: "https://www.linkedin.com/in/dominika-kola%C4%8Dkovsk%C3%A1-026263158/",
    linkLabel: "LinkedIn",
  },
  {
    photo: team.jenniferMiller,
    initials: "",
    href: "https://podcasts.apple.com/es/podcast/the-joy-chronicles/id6787450306",
    linkLabel: "Podcast",
    lang: "en",
  },
  { photo: null, initials: "MC", href: null, linkLabel: "" },
  { photo: null, initials: "MP", href: null, linkLabel: "" },
];

export function AboutPage({ locale }: { locale: Locale }) {
  const t = aboutCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <>
      <section className="wrap nos-hero">
        <div>
          <h1>{t.hero.title}</h1>
          <p className="lede">{t.hero.lead}</p>
        </div>
        <div className="frame nos-frame" aria-hidden="true">
          <BrandFrame />
        </div>
      </section>

      <section className="band" style={{ paddingBlock: "24px 0" }}>
        <div className="wrap caso-dos">
          <h2>{t.intro.title}</h2>
          <div className="caso-txt">
            {t.intro.paragraphs.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div>
            <blockquote className="origin">{t.founderQuote.quote}</blockquote>
            <p style={{ marginTop: "18px", fontWeight: "500" }}>{t.founderQuote.text}</p>
          </div>
          <Image
            src={photos.sendero}
            alt={t.founderQuote.alt}
            sizes="(max-width: 860px) 100vw, 600px"
          />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>{t.nameOrigin.title}</h2>
          <div className="name-grid">
            {t.nameOrigin.items.map((item, index) => {
              const media = nameOriginItemsMedia[index];
              return (
                <div key={item.label} style={{ "--tone": media.tone } as CSSProperties}>
                  <b>{item.label}</b>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
          <p className="after-lines">{t.nameOrigin.text}</p>
          <p style={{ marginTop: "8px", fontWeight: "500" }}>{t.nameOrigin.text2}</p>
          <p style={{ marginTop: "8px", color: "var(--muted)" }}>{t.nameOrigin.text3}</p>
        </div>
      </section>

      <section className="band">
        <ApproachWheel
          locale={locale}
          eyebrow={t.approach.eyebrow}
          title={t.approach.title}
          lead={t.approach.lead}
          areas={t.approach.areas}
        ></ApproachWheel>
        <div className="wrap caso-dos nos-cree">
          <div>
            <h2>{t.approach.title2}</h2>
            <ul className="beliefs">
              {t.approach.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="caso-txt">
            {t.approach.paragraphs.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "0" }}>
        <div className="wrap mosaic">
          <figure className="a">
            <RotatingPhotos
              images={[photos.rafting, photos.workshop, photos.circulo]}
              alts={t.photos.photoAlts}
              offset={0}
            />
          </figure>
          <figure className="b">
            <RotatingPhotos
              images={[photos.refugio, photos.conferencia, photos.sesion]}
              alts={t.photos.photoAlts2}
              offset={1}
            />
          </figure>
          <figure className="c">
            <RotatingPhotos
              images={[photos.montana, photos.audiencia, photos.nieve]}
              alts={t.photos.photoAlts3}
              offset={2}
            />
          </figure>
          <figure className="d">
            <RotatingPhotos
              images={[photos.rio, photos.cac, photos.mesa]}
              alts={t.photos.photoAlts4}
              offset={3}
            />
          </figure>
        </div>
      </section>

      <section className="band tint" id="collective">
        <div className="wrap">
          <div className="eq-intro">
            <h2>{t.collective.title}</h2>
            <p className="eq-sub">{t.collective.text}</p>
            {t.collective.paragraphs.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <TeamGrid
            members={t.collective.members.map((member, index) => ({
              ...member,
              ...teamMedia[index],
            }))}
          />
          <div className="eq-intro eq-fin">
            <h3>{t.collective.heading}</h3>
            <p>{t.collective.text2}</p>
            <Link className="btn btn-yellow" href={path("contact")}>
              {t.collective.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <Image src={photos.mesa} alt={t.founder.alt} sizes="(max-width: 860px) 100vw, 600px" />
          <div>
            <h2>{t.founder.title}</h2>
            <p style={{ marginTop: "8px", fontWeight: "500" }}>{t.founder.text}</p>
            <div className="caso-txt" style={{ marginTop: "20px" }}>
              {t.founder.paragraphs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <p style={{ marginTop: "18px" }}>
              <a
                className="link"
                href="https://www.linkedin.com/in/martinaluckanic/"
                target="_blank"
                rel="noopener"
              >
                {t.founder.link}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <h2 style={{ marginBottom: "12px" }}>{t.partners.title}</h2>
          <p className="lede" style={{ marginBottom: "32px" }}>
            {t.partners.lead}
          </p>
          <PartnerLogos
            locale={locale}
            ids={[
              "valenciainnovationcapital",
              "redit",
              "startupvalencia",
              "opentop",
              "camara",
              "skylab",
              "aimplas",
              "ickk",
              "technicom",
              "inovia",
              "inqb",
              "oceanica",
              "upv",
              "uv",
              "ue",
              "tuytu",
              "mamaglow",
              "learningbuddies",
              "accessnepal",
              "verbal",
              "ewe",
              "chainforchange",
              "takingtime",
            ]}
          />
        </div>
      </section>
    </>
  );
}
