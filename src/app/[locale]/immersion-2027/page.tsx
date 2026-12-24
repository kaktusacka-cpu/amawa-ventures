import { ImmersionPage } from "@/components/pages/immersion";
import { JsonLd } from "@/components/ui/json-ld";
import { metadataCopy } from "@/content/metadata";
import { createPage } from "@/lib/page";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";

function ImmersionWithEvent({ locale }: { locale: Locale }) {
  const { description } = metadataCopy[locale].immersion;
  const siteUrl = getSiteUrl();

  return (
    <>
      <ImmersionPage locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: "Valencia Startup Immersion 2027",
          description,
          startDate: "2027-02-17",
          endDate: "2027-02-26",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: "Valencia",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Valencia",
              addressCountry: "ES",
            },
          },
          organizer: { "@type": "Organization", name: "Amawa Ventures", url: siteUrl },
          url: `${siteUrl}${routePath(locale, "immersion")}`,
        }}
      />
    </>
  );
}

const { Page, generateMetadata } = createPage({ name: "immersion", component: ImmersionWithEvent });

export { generateMetadata };
export default Page;
