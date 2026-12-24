import Image from "next/image";
import Link from "next/link";
import { labCopy } from "@/content/lab/copy";
import { labCategories, labFormats, labTags } from "@/content/lab/types";
import type { Locale } from "@/lib/i18n";
import type { LabSummary } from "@/lib/lab";
import { routePath } from "@/lib/routes";

export function LabCard({ item, locale }: { item: LabSummary; locale: Locale }) {
  const lab = routePath(locale, "lab");
  const href = `${lab}/${item.slug}`;

  return (
    <article className="lab-card">
      <Link className="lab-cover" href={href} tabIndex={-1} aria-hidden="true">
        <Image src={item.photo} alt="" sizes="(max-width: 700px) 100vw, 400px" />
      </Link>
      <div className="lab-card-body">
        <p className="lab-kicker">
          <span className="lab-cat" data-c={item.category}>
            {labCategories[item.category][locale]}
          </span>
          <span>{labFormats[item.format][locale]}</span>
          <span>
            {item.minutes} {labCopy[locale].minutes}
          </span>
        </p>
        <h3>
          <Link className="lab-link" href={href}>
            {item.title}
          </Link>
        </h3>
        <p className="lab-sum">{item.summary}</p>
        <ul className="lab-tags">
          {item.tags.map((tag) => (
            <li key={tag}>
              <Link className="lab-tag" href={`${lab}?tag=${tag}`}>
                {labTags[tag][locale]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
