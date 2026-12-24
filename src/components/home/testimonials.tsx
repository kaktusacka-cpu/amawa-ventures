import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";
import { people } from "@/content/images";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

const testimonialsMedia = [
  { photo: people.carolinaSalinas, initials: "", href: null, route: "boost4market" as const },
  { photo: null, initials: "CF", href: "https://www.mamaglow.app", route: null },
  { photo: people.pedroChaparro, initials: "", href: "https://learningbuddi.es", route: null },
  { photo: people.amirEsSabbany, initials: "", href: "https://tuytu.tech", route: null },
];

export function TestimonialsSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band voice2">
      <div className="wrap">
        <h2 data-eb={t.testimonials.eyebrow}>{t.testimonials.title}</h2>
        <TestimonialCarousel
          locale={locale}
          items={t.testimonials.testimonials.map((item, index) => {
            const { route, ...media } = testimonialsMedia[index];
            return { ...item, ...media, href: route ? path(route) : media.href };
          })}
        />
      </div>
    </section>
  );
}
