import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { siteCopy } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";

/** "Talk to us" block at the end of most pages. */
export function ClosingBlock({ locale }: { locale: Locale }) {
  const t = siteCopy[locale].closing;

  return (
    <section className="band close">
      <div className="wrap">
        <h2 data-eb={t.eyebrow}>
          {t.title1}
          <br />
          {t.title2}
        </h2>
        <div className="paths dos">
          <div className="path main">
            <h3>{t.projectTitle}</h3>
            <p>{t.projectText}</p>
            <p className="peq">{t.projectNote}</p>
            <Link className="btn" href={routePath(locale, "contact")}>
              {t.projectCta}
            </Link>
          </div>
          <NewsletterForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
