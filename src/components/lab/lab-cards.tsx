import type { Locale } from "@/lib/i18n";
import { getLabSummaries } from "@/lib/lab";
import { LabCard } from "./lab-card";

type LabCardsProps = { locale: Locale; ids?: string[]; limit?: number; className?: string };

export function LabCards({ locale, ids, limit, className = "lab-grid" }: LabCardsProps) {
  return (
    <div className={className}>
      {getLabSummaries(locale, ids)
        .slice(0, limit)
        .map((item) => (
          <LabCard key={item.id} item={item} locale={locale} />
        ))}
    </div>
  );
}
