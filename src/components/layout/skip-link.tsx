import type { Locale } from "@/lib/i18n";

const text: Record<Locale, string> = { es: "Ir al contenido", en: "Skip to content" };

export function SkipLink({ locale }: { locale: Locale }) {
  return (
    <a className="skip-link" href="#main-content">
      {text[locale]}
    </a>
  );
}
