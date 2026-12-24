import { labItems } from "@/content/lab";
import { labTags, type LabItem, type LabLanguage, type LabVersion } from "@/content/lab/types";
import { routePath } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";
import { normalize } from "@/lib/text";

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

export function labPath(locale: Locale, slug: string) {
  return `${routePath(locale, "lab")}/${slug}`;
}

export function readingMinutes(version: LabVersion) {
  return Math.max(1, Math.round(stripHtml(version.body).split(" ").length / 200));
}

export function getLabItem(id: string): LabItem | undefined {
  return labItems.find((item) => item.id === id);
}

/** Looks first in the language of the address, because a piece can share its slug between languages. */
export function findLabVersion(slug: string, locale: Locale) {
  const matches = labItems.flatMap((item) =>
    Object.entries(item.languages)
      .filter(([, version]) => version.slug === slug)
      .map(([language, version]) => ({ item, language: language as LabLanguage, version })),
  );
  return matches.find(({ language }) => language === locale) ?? matches[0] ?? null;
}

/** What a card needs; light enough to send to the browser. */
export type LabSummary = Pick<LabItem, "id" | "category" | "format" | "photo" | "tags"> & {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
};

export function summarize(item: LabItem, locale: Locale): LabSummary | null {
  const version = item.languages[locale];
  if (!version) return null;
  const { id, category, format, photo, tags } = item;
  const { slug, title, summary } = version;
  return {
    id,
    category,
    format,
    photo,
    tags,
    slug,
    title,
    summary,
    minutes: readingMinutes(version),
  };
}

const isSummary = (item: LabSummary | null): item is LabSummary => item !== null;

export function getLabSummaries(locale: Locale, ids?: string[]): LabSummary[] {
  const items = ids ? ids.map(getLabItem).filter((item) => item !== undefined) : labItems;
  return items.map((item) => summarize(item, locale)).filter(isSummary);
}

/** Text in which the Lab search looks, by piece. */
export function getLabSearchIndex(locale: Locale): Record<string, string> {
  return Object.fromEntries(
    labItems.flatMap((item) => {
      const version = item.languages[locale];
      if (!version) return [];
      const topics = item.tags.map((tag) => labTags[tag][locale]).join(" ");
      return [
        [
          item.id,
          normalize([version.title, version.summary, topics, stripHtml(version.body)].join(" ")),
        ],
      ];
    }),
  );
}

/** The pieces chosen by hand first, then those that share more topics. Three at most. */
export function getRelated(item: LabItem, locale: Locale): LabSummary[] {
  const shared = (other: LabItem) => other.tags.filter((tag) => item.tags.includes(tag)).length;
  const others = labItems
    .filter(
      (other) => other.id !== item.id && !item.related.includes(other.id) && shared(other) > 0,
    )
    .sort((a, b) => shared(b) - shared(a))
    .map((other) => other.id);
  return getLabSummaries(locale, [...item.related, ...others]).slice(0, 3);
}

/** Turns href="lab:slug" into the real address of the piece. */
export function resolveLabLinks(html: string, locale: Locale) {
  return html.replace(
    /href="lab:([\w-]+)"/g,
    (_, slug: string) => `href="${labPath(locale, slug)}"`,
  );
}
