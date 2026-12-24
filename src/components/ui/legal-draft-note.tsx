import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/i18n";

const text: Record<Locale, string> = {
  es: "Borrador: pendiente de revisión legal",
  en: "Draft: pending legal review",
};

export function LegalDraftNote({ locale }: { locale: Locale }) {
  if (!siteConfig.legalTextsAreDrafts) return null;
  return (
    <p>
      <span className="status">{text[locale]}</span>
    </p>
  );
}
