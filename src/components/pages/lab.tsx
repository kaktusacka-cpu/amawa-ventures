import { Suspense } from "react";
import { LabCards } from "@/components/lab/lab-cards";
import { LabExplorer } from "@/components/lab/lab-explorer";
import { Talks } from "@/components/lab/talks";
import { labCopy } from "@/content/lab/copy";
import type { Locale } from "@/lib/i18n";
import { getLabSearchIndex, getLabSummaries } from "@/lib/lab";

export function LabPage({ locale }: { locale: Locale }) {
  const t = labCopy[locale];

  return (
    <>
      <section className="wrap plain-hero lab-hero">
        <p className="lab-eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="lede">{t.lead}</p>
      </section>
      <section className="band lab-body" style={{ paddingTop: "8px" }}>
        <div className="wrap">
          {/* The fallback puts every piece in the HTML, for search engines */}
          <Suspense fallback={<LabCards locale={locale} />}>
            <LabExplorer
              locale={locale}
              items={getLabSummaries(locale)}
              index={getLabSearchIndex(locale)}
            />
          </Suspense>
        </div>
      </section>
      <Talks locale={locale} />
    </>
  );
}
