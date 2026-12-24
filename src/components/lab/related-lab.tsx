import Link from "next/link";
import { labCopy } from "@/content/lab/copy";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";
import { LabCards } from "./lab-cards";

/** "From the Lab" block on the service pages. */
export function RelatedLab({ locale, ids }: { locale: Locale; ids: string[] }) {
  const t = labCopy[locale];

  return (
    <section className="band lab-rel">
      <div className="wrap">
        <div className="head-row">
          <h2>{t.fromLab}</h2>
          <Link className="link" href={routePath(locale, "lab")}>
            {t.seeLab}
          </Link>
        </div>
        <LabCards locale={locale} ids={ids} />
      </div>
    </section>
  );
}
