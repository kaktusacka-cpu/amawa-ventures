import { LegalDraftNote } from "@/components/ui/legal-draft-note";
import { legalNoticeCopy } from "@/content/pages/legal-notice";
import type { Locale } from "@/lib/i18n";

export function LegalNoticePage({ locale }: { locale: Locale }) {
  const t = legalNoticeCopy[locale];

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
            <ul>
              {t.body.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                {t.body.item} <a href="mailto:info@amawaventures.com">{t.body.link}</a>
              </li>
            </ul>
            <h2>{t.body.title2}</h2>
            {t.body.paragraphs.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <h2>{t.body.title3}</h2>
            {t.body.paragraphs2.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <h2>{t.body.title4}</h2>
            <p>{t.body.text2}</p>
            <h2>{t.body.title5}</h2>
            <p>{t.body.text3}</p>
            <h2>{t.body.title6}</h2>
            <p>{t.body.text4}</p>
          </div>
        </div>
      </section>
    </>
  );
}
