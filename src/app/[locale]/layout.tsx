import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { BrandSymbols } from "@/components/ui/brand-marks";
import { JsonLd } from "@/components/ui/json-ld";
import { siteConfig } from "@/config/site";
import { locales } from "@/lib/i18n";
import { readLocale } from "@/lib/page";
import { getSiteUrl } from "@/lib/site-url";
import "@/styles/index.css";

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "Amawa Ventures", template: "%s · Amawa Ventures" },
  icons: { icon: "/logo-amawa-mark.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = { children: ReactNode; params: Promise<{ locale: string }> };

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = await readLocale(params);

  return (
    <html lang={locale} className={`${newsreader.variable} ${inter.variable}`}>
      <body className="site">
        <SkipLink locale={locale} />
        <BrandSymbols />
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Amawa Ventures",
            legalName: "Amawa Ventures s. r. o.",
            url: getSiteUrl(),
            logo: `${getSiteUrl()}/logo-amawa-full.svg`,
            email: siteConfig.email,
            founder: { "@type": "Person", name: "Martina Luckaničová" },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Hemerkova 1320/12",
              postalCode: "040 23",
              addressLocality: "Košice",
              addressCountry: "SK",
            },
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
