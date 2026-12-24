import type { MetadataRoute } from "next";
import { labItems } from "@/content/lab";
import { metadataCopy, type PageName } from "@/content/metadata";
import { locales, type Locale } from "@/lib/i18n";
import { labPath } from "@/lib/lab";
import { isDraft } from "@/lib/metadata";
import { routePath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";

/** One entry per address, each with its version in the other language. */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entries = (paths: Partial<Record<Locale, string>>) => {
    const languages = Object.fromEntries(
      Object.entries(paths).map(([locale, path]) => [locale, `${siteUrl}${path}`]),
    );
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  };

  const pages = (Object.keys(metadataCopy.en) as PageName[])
    .filter((page) => !isDraft(page))
    .flatMap((page) =>
      entries(Object.fromEntries(locales.map((locale) => [locale, routePath(locale, page)]))),
    );
  const articles = labItems.flatMap((item) =>
    entries(
      Object.fromEntries(
        locales.flatMap((locale) => {
          const version = item.languages[locale];
          return version ? [[locale, labPath(locale, version.slug)]] : [];
        }),
      ),
    ),
  );
  return [...pages, ...articles];
}
