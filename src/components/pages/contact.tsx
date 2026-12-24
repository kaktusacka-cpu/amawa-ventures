import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/config/site";
import { contactCopy } from "@/content/pages/contact";
import type { Locale } from "@/lib/i18n";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = contactCopy[locale];

  return (
    <>
      <section className="wrap plain-hero">
        <h1>{t.title}</h1>
        <p className="lede">{t.lead}</p>
      </section>
      <section className="band" style={{ paddingTop: "24px" }}>
        <div className="wrap contact-grid">
          <ContactForm locale={locale} />
          <div>
            <div className="aside-card">
              <h3>{t.calendarTitle}</h3>
              <p>{t.calendarText}</p>
              <a className="link" href={siteConfig.calendarUrl} target="_blank" rel="noopener">
                {t.calendarTitle}
              </a>
            </div>
            <div className="aside-card">
              <h3>{t.emailTitle}</h3>
              <a className="copy" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              <p className="small">{t.place}</p>
            </div>
            <div className="aside-card">
              <h3>{t.projectsTitle}</h3>
              <p>{t.projectsText}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
