import Image from "next/image";
import type { CSSProperties } from "react";
import { partners, type PartnerId } from "@/content/partners";
import type { Locale } from "@/lib/i18n";

type PartnerLogosProps = {
  locale: Locale;
  ids: PartnerId[];
  small?: boolean;
  /** Seven logos side by side on large screens */
  oneRow?: boolean;
  style?: CSSProperties;
};

export function PartnerLogos({
  locale,
  ids,
  small = false,
  oneRow = false,
  style,
}: PartnerLogosProps) {
  return (
    <div
      className={["logos", small && "small", oneRow && "one-row"].filter(Boolean).join(" ")}
      style={style}
    >
      {ids.map((id) => {
        const { logo, name, url } = partners[id];
        return (
          <a
            key={id}
            className="logo"
            href={url}
            target="_blank"
            rel="noopener"
            title={locale === "es" ? `Abrir la web de ${name}` : `Open the ${name} website`}
          >
            <Image src={logo} alt={name} data-logo={id} sizes="230px" />
          </a>
        );
      })}
    </div>
  );
}
