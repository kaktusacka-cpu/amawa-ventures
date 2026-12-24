import { ApproachWheel } from "@/components/ui/approach-wheel";
import Link from "next/link";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function ApproachSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band" id="areas">
      <ApproachWheel
        locale={locale}
        eyebrow={t.approach.eyebrow}
        title={t.approach.title}
        lead={t.approach.lead}
        areas={t.approach.areas}
      >
        <Link
          className="link"
          href={path("about")}
          style={{ display: "inline-block", marginTop: "24px" }}
        >
          {t.approach.link}
        </Link>
      </ApproachWheel>
    </section>
  );
}
