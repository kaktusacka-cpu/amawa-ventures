"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";

const copy: Record<Locale, { title: string; text: string; link: string }> = {
  es: {
    title: "No encontramos esta página",
    text: "Puede que la dirección haya cambiado.",
    link: "Volver al inicio",
  },
  en: {
    title: "We could not find this page",
    text: "The address may have changed.",
    link: "Back to the home page",
  },
};

export default function NotFound() {
  const first = usePathname().split("/")[1] ?? "";
  const locale = isLocale(first) ? first : defaultLocale;
  const t = copy[locale];

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="wrap plain-hero" style={{ minHeight: "50vh" }}>
        <h1>{t.title}</h1>
        <p className="lede">{t.text}</p>
        <p style={{ marginTop: "24px" }}>
          <Link className="btn btn-ink" href={routePath(locale, "home")}>
            {t.link}
          </Link>
        </p>
      </section>
    </main>
  );
}
