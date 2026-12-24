"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { locales, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { en: "English", es: "Español" };
const order = [...locales].reverse();

/** Same page in the other language. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <span className="lang" role="group" aria-label={label}>
      {order.map((option, index) => (
        <Fragment key={option}>
          {index > 0 ? <span aria-hidden="true">/</span> : null}
          <Link
            href={rest ? `/${option}/${rest}` : `/${option}`}
            hrefLang={option}
            lang={option}
            aria-label={names[option]}
            aria-current={option === locale ? "true" : undefined}
            scroll={false}
          >
            {option.toUpperCase()}
          </Link>
        </Fragment>
      ))}
    </span>
  );
}
