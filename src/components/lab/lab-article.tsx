import Image from "next/image";
import Link from "next/link";
import { labCopy } from "@/content/lab/copy";
import {
  labCategories,
  labFormats,
  labTags,
  type LabItem,
  type LabLanguage,
  type LabVersion,
} from "@/content/lab/types";
import type { Locale } from "@/lib/i18n";
import { getLabItem, getRelated, labPath, readingMinutes, resolveLabLinks } from "@/lib/lab";
import { routePath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";
import { LabCard } from "./lab-card";
import { ShareButtons } from "./share-buttons";

type LabArticleProps = {
  locale: Locale;
  item: LabItem;
  language: LabLanguage;
  version: LabVersion;
};

export function LabArticle({ locale, item, language, version }: LabArticleProps) {
  const t = labCopy[locale];
  const lab = routePath(locale, "lab");
  const related = getRelated(item, locale);
  const tool = item.tool ? getLabItem(item.tool.id)?.languages[locale] : undefined;
  const otherVersions = Object.entries(item.languages).filter(([other]) => other !== language);

  return (
    <article className="wrap lab-article" lang={language === locale ? undefined : language}>
      <p className="lab-crumb">
        <Link href={lab}>← {t.title}</Link>
      </p>
      {language !== locale ? (
        <aside className="lab-notice" role="note" lang={locale}>
          <p>
            <strong>{t.notAvailable}</strong> {t.viewing} {t.languages[language]}.
          </p>
          <p className="lab-notice-a">
            {otherVersions.map(([other, { slug }]) => (
              <Link key={other} className="btn btn-ghost" href={labPath(locale, slug)}>
                {t.readIn} {t.languages[other as LabLanguage]}
              </Link>
            ))}
            <Link className="btn btn-ink" href={lab}>
              {t.backToLab}
            </Link>
          </p>
        </aside>
      ) : null}
      <header className="lab-head">
        <p className="lab-kicker">
          <Link className="lab-cat" data-c={item.category} href={`${lab}?cat=${item.category}`}>
            {labCategories[item.category][locale]}
          </Link>
          <span>{labFormats[item.format][locale]}</span>
          {item.series ? <span>{item.series}</span> : null}
        </p>
        <h1>{version.title}</h1>
        <p className="lede">{version.summary}</p>
        <p className="lab-meta">
          {item.author ? <span>{item.author}</span> : null}
          {item.date ? (
            <time dateTime={item.date}>
              {new Date(item.date).toLocaleDateString(locale, {
                dateStyle: "long",
                timeZone: "UTC",
              })}
            </time>
          ) : null}
          <span>
            {readingMinutes(version)} {t.minutes}
          </span>
        </p>
        <ul className="lab-tags">
          {item.tags.map((tag) => (
            <li key={tag}>
              <Link className="lab-tag" href={`${lab}?tag=${tag}`}>
                {labTags[tag][locale]}
              </Link>
            </li>
          ))}
        </ul>
      </header>
      <figure className="lab-fig">
        <Image
          src={item.photo}
          alt={item.alt[locale]}
          sizes="(max-width: 1200px) 100vw, 1160px"
          preload
        />
        {item.credit[locale] ? <figcaption>{item.credit[locale]}</figcaption> : null}
      </figure>
      {/* The text is HTML kept in src/content/lab and written by the team: it never comes from visitors. */}
      <div
        className="lab-prose"
        dangerouslySetInnerHTML={{ __html: resolveLabLinks(version.body, locale) }}
      />
      {item.tool && tool ? (
        <p className="lab-cta">
          <Link className="btn btn-solid" href={labPath(locale, tool.slug)}>
            {item.tool.label[locale]} →
          </Link>
        </p>
      ) : null}
      <ShareButtons locale={locale} url={`${getSiteUrl()}${labPath(locale, version.slug)}`} />
      {version.refs ? (
        <section className="lab-refs">
          <h2>{t.sources}</h2>
          <ul dangerouslySetInnerHTML={{ __html: version.refs }} />
        </section>
      ) : null}
      {item.service ? (
        <aside className="lab-service">
          <p className="lab-service-q">{item.service.question[locale]}</p>
          <Link className="btn btn-ink" href={routePath(locale, item.service.route)}>
            {item.service.button[locale]} →
          </Link>
        </aside>
      ) : null}
      {related.length > 0 ? (
        <section className="lab-related">
          <h2>{t.related}</h2>
          <div className="lab-grid">
            {related.map((other) => (
              <LabCard key={other.id} item={other} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
