import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { CaseItem } from "@/content/cases";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";

type CaseCardProps = { item: CaseItem; locale: Locale; /** Without subtitle */ compact?: boolean };

export function CaseCard({ item, locale, compact = false }: CaseCardProps) {
  return (
    <article className="case" style={{ "--tone": item.tone } as CSSProperties}>
      <Image
        className={`ph-${item.photoName}`}
        src={item.photo}
        alt={item.alt}
        sizes="(max-width: 860px) 100vw, 580px"
      />
      <div className="case-body">
        <span className="tag">{item.tag}</span>
        <h3>{item.title}</h3>
        {item.subtitle && !compact ? <p className="sub">{item.subtitle}</p> : null}
        <p>{item.text}</p>
        {item.figures.length > 0 ? (
          <ul className="cnum">
            {item.figures.map((figure) => (
              <li key={figure.label}>
                <b>{figure.value}</b>
                <span>{figure.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {item.status ? <span className="status">{item.status}</span> : null}
        {item.route ? (
          <Link className="link" href={routePath(locale, item.route)}>
            {item.cta}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
