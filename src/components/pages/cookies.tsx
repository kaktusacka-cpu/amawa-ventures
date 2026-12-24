import { LegalDraftNote } from "@/components/ui/legal-draft-note";
import Link from "next/link";
import { cookiesCopy } from "@/content/pages/cookies";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function CookiesPage({ locale }: { locale: Locale }) {
  const t = cookiesCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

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
              <li>{t.body.item}</li>
            </ul>
            <h2>{t.body.title2}</h2>
            <p>{t.body.text2}</p>
            <h2>{t.body.title3}</h2>
            <p>{t.body.text3}</p>
            <h2>{t.body.title4}</h2>
            <p>
              {t.body.text4} <Link href={path("privacy")}>{t.body.link}</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
