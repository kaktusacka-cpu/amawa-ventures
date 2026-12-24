"use client";

import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { labCopy } from "@/content/lab/copy";
import { labCategories, labTags, type LabCategory, type LabTag } from "@/content/lab/types";
import type { Locale } from "@/lib/i18n";
import type { LabSummary } from "@/lib/lab";
import { normalize } from "@/lib/text";
import { LabCard } from "./lab-card";

type Filters = { category: LabCategory | null; tag: LabTag | null; query: string };

type LabExplorerProps = {
  locale: Locale;
  items: LabSummary[];
  /** Searchable text of each piece, in lower case and without accents */
  index: Record<string, string>;
};

const categories = Object.keys(labCategories) as LabCategory[];
const tags = Object.keys(labTags) as LabTag[];

/** Keeps the filters in the address, so a filtered list can be shared. */
function saveInAddress({ category, tag, query }: Filters) {
  const params = new URLSearchParams();
  if (category) params.set("cat", category);
  if (tag) params.set("tag", tag);
  if (query.trim()) params.set("q", query.trim());
  const search = params.toString();
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
}

export function LabExplorer({ locale, items, index }: LabExplorerProps) {
  const t = labCopy[locale];
  const params = useSearchParams();
  const category = categories.find((id) => id === params.get("cat")) ?? null;
  const tag = tags.find((id) => id === params.get("tag")) ?? null;
  const [query, setQuery] = useState(params.get("q") ?? "");
  const search = normalize(useDeferredValue(query));

  const matches = (item: LabSummary, by: { category: LabCategory | null; tag: LabTag | null }) =>
    (!by.category || item.category === by.category) &&
    (!by.tag || item.tags.includes(by.tag)) &&
    (!search || index[item.id].includes(search));

  const update = (change: Partial<Filters>) => {
    const next = { category, tag, query, ...change };
    if (change.query !== undefined) setQuery(change.query);
    saveInAddress(next);
  };

  const shown = items.filter((item) => matches(item, { category, tag }));
  const emptyCategory =
    category && !tag && !search && !items.some((item) => item.category === category);

  return (
    <>
      <div className="lab-tools">
        <label className="lab-search">
          <span className="sr-only">{t.search}</span>
          <input
            type="search"
            autoComplete="off"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(event) => update({ query: event.target.value })}
          />
        </label>
      </div>
      <div className="lab-chips" role="group" aria-label={t.categories}>
        {[null, ...categories].map((id) => (
          <button
            key={id ?? "all"}
            type="button"
            className="chip"
            aria-pressed={category === id}
            onClick={() => update({ category: id })}
          >
            {id ? labCategories[id][locale] : t.all}{" "}
            <span>{items.filter((item) => matches(item, { category: id, tag })).length}</span>
          </button>
        ))}
      </div>
      <div className="lab-topics">
        <span className="lab-topics-l">{t.topics}</span>
        <div className="lab-chips lab-chips-s" role="group" aria-label={t.topics}>
          {tags
            .filter((id) => items.some((item) => item.tags.includes(id)))
            .map((id) => {
              const total = items.filter((item) => matches(item, { category, tag: id })).length;
              return (
                <button
                  key={id}
                  type="button"
                  className="chip chip-s"
                  aria-pressed={tag === id}
                  disabled={total === 0 && tag !== id}
                  onClick={() => update({ tag: tag === id ? null : id })}
                >
                  {labTags[id][locale]} <span>{total}</span>
                </button>
              );
            })}
        </div>
      </div>
      <div className="lab-status">
        <p className="small" aria-live="polite">
          {shown.length} {shown.length === 1 ? t.one : t.many}
        </p>
        {category || tag || query ? (
          <button
            type="button"
            className="lab-reset"
            onClick={() => update({ category: null, tag: null, query: "" })}
          >
            {t.clear}
          </button>
        ) : null}
      </div>
      {shown.length > 0 ? (
        <div className="lab-grid">
          {shown.map((item) => (
            <LabCard key={item.id} item={item} locale={locale} />
          ))}
        </div>
      ) : (
        <p className="lab-empty">{emptyCategory ? t.emptyCategory : t.none}</p>
      )}
    </>
  );
}
