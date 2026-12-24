import { LegalDraftNote } from "@/components/ui/legal-draft-note";
import { privacyCopy } from "@/content/pages/privacy";
import type { Locale } from "@/lib/i18n";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = privacyCopy[locale];

  return (
    <>
      <section className="wrap plain-hero legal-top">
        <h1>{t.hero.title}</h1>
        <p className="small">{t.hero.text}</p>
        <LegalDraftNote locale={locale} />
      </section>

      <section className="band" style={{ paddingTop: "12px" }}>
        <div className="wrap">
          <div className="legal">
            <p>{t.body.text}</p>
            <h2>{t.body.title}</h2>
            <p>
              {t.body.text2} <a href="mailto:info@amawaventures.com">{t.body.link}</a>
            </p>
            <h2>{t.body.title2}</h2>
            <h3>{t.body.heading}</h3>
            <p>{t.body.text3}</p>
            <h3>{t.body.heading2}</h3>
            <p>{t.body.text4}</p>
            <h3>{t.body.heading3}</h3>
            <p>{t.body.text5}</p>
            <h3>{t.body.heading4}</h3>
            <p>{t.body.text6}</p>
            <h2>{t.body.title3}</h2>
            <p>{t.body.text7}</p>
            <ul>
              {t.body.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{t.body.text8}</p>
            <h2>{t.body.title4}</h2>
            <ul>
              {t.body.items2.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>{t.body.title5}</h2>
            <p>
              {t.body.text9} <a href="mailto:info@amawaventures.com">{t.body.link2}</a>{" "}
              {t.body.text10}
            </p>
            <p>{t.body.text11}</p>
            <h2>{t.body.title6}</h2>
            <p>{t.body.text12}</p>
            <h2>{t.body.title7}</h2>
            <p>{t.body.text13}</p>
            <h2>{t.body.title8}</h2>
            <p>{t.body.text14}</p>
          </div>
        </div>
      </section>
    </>
  );
}
