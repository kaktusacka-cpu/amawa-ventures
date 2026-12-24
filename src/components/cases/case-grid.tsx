"use client";

import { useState } from "react";
import type { CaseItem, CaseLine } from "@/content/cases";
import type { Locale } from "@/lib/i18n";
import { CaseCard } from "./case-card";

const lines: { id: CaseLine; name: string }[] = [
  { id: "programs", name: "Programs" },
  { id: "bridge", name: "Bridge" },
  { id: "experiences", name: "Experiences" },
];

type CaseGridProps = { locale: Locale; items: CaseItem[]; labels: { filter: string; all: string } };

export function CaseGrid({ locale, items, labels }: CaseGridProps) {
  const [line, setLine] = useState<CaseLine | null>(null);
  const shown = line ? items.filter((item) => item.line === line) : items;

  return (
    <>
      <div className="filters" role="group" aria-label={labels.filter}>
        <button type="button" aria-pressed={line === null} onClick={() => setLine(null)}>
          {labels.all}
        </button>
        {lines.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={line === id} onClick={() => setLine(id)}>
            {name}
          </button>
        ))}
      </div>
      <div className="case-grid">
        {shown.map((item) => (
          <CaseCard key={item.title} item={item} locale={locale} />
        ))}
      </div>
    </>
  );
}
