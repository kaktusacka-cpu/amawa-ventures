import { PartnerLogos } from "@/components/ui/partner-logos";
import { homeCopy } from "@/content/pages/home";
import type { Locale } from "@/lib/i18n";

export function NetworkSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];

  return (
    <section className="band">
      <div className="wrap">
        <h2 style={{ marginBottom: "12px" }} data-eb={t.network.eyebrow}>
          {t.network.title}
        </h2>
        <p className="lede" style={{ marginBottom: "32px" }}>
          {t.network.lead}
        </p>
        <PartnerLogos
          locale={locale}
          ids={[
            "valenciainnovationcapital",
            "redit",
            "startupvalencia",
            "opentop",
            "camara",
            "skylab",
            "aimplas",
            "ickk",
            "technicom",
            "inovia",
            "inqb",
            "oceanica",
            "upv",
            "uv",
            "ue",
            "tuytu",
            "mamaglow",
            "learningbuddies",
            "accessnepal",
            "verbal",
            "ewe",
            "chainforchange",
            "takingtime",
          ]}
        />
      </div>
    </section>
  );
}
