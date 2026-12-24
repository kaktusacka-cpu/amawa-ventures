import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { metadataCopy, type PageName } from "@/content/metadata";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";

const legalPages: PageName[] = ["legalNotice", "privacy", "cookies"];

export const isDraft = (page: PageName) =>
  siteConfig.legalTextsAreDrafts && legalPages.includes(page);

/** Addresses of the same page in every language, for search engines. */
export function languageAlternates(paths: Partial<Record<Locale, string>>) {
  const fallback = paths[defaultLocale];
  return { ...paths, ...(fallback ? { "x-default": fallback } : {}) };
}

export function pageMetadata(locale: Locale, page: PageName): Metadata {
  const { title, description } = metadataCopy[locale][page];
  const path = routePath(locale, page);
  const paths = Object.fromEntries(locales.map((other) => [other, routePath(other, page)]));

  return {
    title:
      page === "home"
        ? {
            absolute: `${title} · ${locale === "es" ? "Innovación entre España y Europa Central" : "Innovation between Spain and Central Europe"}`,
          }
        : title,
    description,
    alternates: { canonical: path, languages: languageAlternates(paths) },
    openGraph: {
      type: "website",
      siteName: "Amawa Ventures",
      title,
      description,
      url: path,
      locale,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: isDraft(page) ? { index: false, follow: true } : undefined,
  };
}
