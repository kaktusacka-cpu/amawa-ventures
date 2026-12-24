import { HeroSection } from "./hero";
import { NextEditionSection } from "./next-edition";
import { ServicesSection } from "./services";
import { EcosystemsSection } from "./ecosystems";
import { PathsSection } from "./paths";
import { FeaturedSection } from "./featured";
import { NetworkSection } from "./network";
import { TestimonialsSection } from "./testimonials";
import { ApproachSection } from "./approach";
import { AgendaSection } from "./agenda";
import { LabSection } from "./lab";
import type { Locale } from "@/lib/i18n";

/** Home page. Each block lives in its own file; change the order here. */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <HeroSection locale={locale} />
      <NextEditionSection locale={locale} />
      <ServicesSection locale={locale} />
      <EcosystemsSection locale={locale} />
      <PathsSection locale={locale} />
      <FeaturedSection locale={locale} />
      <NetworkSection locale={locale} />
      <TestimonialsSection locale={locale} />
      <ApproachSection locale={locale} />
      <AgendaSection locale={locale} />
      <LabSection locale={locale} />
    </>
  );
}
