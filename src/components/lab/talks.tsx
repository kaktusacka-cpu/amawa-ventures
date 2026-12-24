import { labCopy } from "@/content/lab/copy";
import type { Locale } from "@/lib/i18n";

export function Talks({ locale }: { locale: Locale }) {
  const t = labCopy[locale];

  return (
    <section className="band tint">
      <div className="wrap">
        <h2>{t.talksTitle}</h2>
        <p className="lede" style={{ marginTop: "16px" }}>
          {t.talksLead}
        </p>
        <div className="rows">
          {t.talks.map((talk) => (
            <div key={talk.type}>
              <b>{talk.type}</b>
              <span>{talk.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
