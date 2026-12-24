import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { LabArticle } from "@/components/lab/lab-article";
import { Talks } from "@/components/lab/talks";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/ui/json-ld";
import { labItems } from "@/content/lab";
import { isLocale } from "@/lib/i18n";
import { findLabVersion, labPath } from "@/lib/lab";
import { languageAlternates } from "@/lib/metadata";
import { readLocale } from "@/lib/page";
import { getSiteUrl } from "@/lib/site-url";

type LabArticleParams = { params: Promise<{ locale: string; slug: string }> };

/** Only the articles that exist; any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = labItems.flatMap((item) =>
    Object.values(item.languages).map((version) => version.slug),
  );
  return [...new Set(slugs)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LabArticleParams): Promise<Metadata> {
  const locale = await readLocale(params);
  const found = findLabVersion((await params).slug, locale);
  if (!found) return {};

  const { item, language, version } = found;
  const { title, description } = version.seo ?? {
    title: `${version.title} · Amawa Lab`,
    description: version.summary,
  };
  // A piece without a version in this language points to the language it was written in.
  const canonical = labPath(isLocale(language) ? language : locale, version.slug);
  const paths = Object.fromEntries(
    Object.entries(item.languages)
      .filter(([other]) => isLocale(other))
      .map(([other, { slug }]) => [other, isLocale(other) ? labPath(other, slug) : slug]),
  );

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(paths) },
    openGraph: { type: "article", title, description, url: canonical, images: [item.photo.src] },
    twitter: { card: "summary_large_image", title, description, images: [item.photo.src] },
  };
}

export default async function LabArticlePage({ params }: LabArticleParams) {
  const locale = await readLocale(params);
  const found = findLabVersion((await params).slug, locale);
  if (!found) notFound();

  const { item, language, version } = found;
  const translated = item.languages[locale];
  if (language !== locale && translated) permanentRedirect(labPath(locale, translated.slug));

  return (
    <PageShell locale={locale} view="lab">
      <LabArticle locale={locale} item={item} language={language} version={version} />
      <Talks locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": item.category === "tools" ? "CreativeWork" : "Article",
          headline: version.title,
          description: version.summary,
          inLanguage: language,
          image: `${getSiteUrl()}${item.photo.src}`,
          url: `${getSiteUrl()}${labPath(locale, version.slug)}`,
          publisher: { "@type": "Organization", name: "Amawa Ventures", url: getSiteUrl() },
          ...(item.author ? { author: { "@type": "Person", name: item.author } } : {}),
          ...(item.date ? { datePublished: item.date } : {}),
        }}
      />
    </PageShell>
  );
}
