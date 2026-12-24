import type { Locale } from "@/lib/i18n";

/** Every page of the site. Links use these names, so an address changes in one place. */
export const routes = {
  home: "",
  services: "#lineas",
  programs: "programs",
  bridge: "bridge",
  bridgeToSpain: "bridge#bridge-a-espana",
  bridgeToEurope: "bridge#bridge-a-europa",
  immersion: "immersion-2027",
  innovationSafaris: "innovation-safaris",
  experiences: "experiences",
  offsites: "experiences#offsites",
  nepal: "nepal-2027",
  cases: "cases",
  boost4market: "cases/boost4market",
  learningThroughContribution: "cases/learning-through-contribution",
  buildingStrongerBusinesses: "cases/building-stronger-businesses",
  about: "about",
  lab: "lab",
  contact: "contact",
  legalNotice: "legal-notice",
  privacy: "privacy",
  cookies: "cookies",
} as const;

export type RouteName = keyof typeof routes;

export function routePath(locale: Locale, route: RouteName): string {
  const target = routes[route];
  return target ? `/${locale}/${target}` : `/${locale}`;
}
