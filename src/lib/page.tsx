import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { PageShell } from "@/components/layout/page-shell";
import type { PageName } from "@/content/metadata";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type LocaleParams = { params: Promise<{ locale: string }> };

export async function readLocale(params: LocaleParams["params"]): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

type PageOptions = {
  name: PageName;
  component: ComponentType<{ locale: Locale }>;
  /** Name used by the styles of that page. By default, the page name. */
  view?: string;
  closing?: boolean;
};

/** Builds the two things every route file exports: the page and its metadata. */
export function createPage({ name, component: Content, view = name, closing }: PageOptions) {
  async function Page({ params }: LocaleParams) {
    const locale = await readLocale(params);
    return (
      <PageShell locale={locale} view={view} closing={closing}>
        <Content locale={locale} />
      </PageShell>
    );
  }

  async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    return pageMetadata(await readLocale(params), name);
  }

  return { Page, generateMetadata };
}
