import { CaseGrid } from "@/components/cases/case-grid";
import { casesCopy, getCases } from "@/content/cases";
import type { Locale } from "@/lib/i18n";

export function CasesPage({ locale }: { locale: Locale }) {
  const t = casesCopy[locale];

  return (
    <>
      <section className="wrap plain-hero">
        <h1>{t.title}</h1>
        <p className="lede">{t.lead}</p>
      </section>
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 112px)" }}>
        <CaseGrid locale={locale} items={getCases(locale)} labels={t} />
      </section>
    </>
  );
}
