/**
 * Languages of the site. English is the default.
 *
 * Slovak: the previous site had it, and /sk addresses are redirected to English
 * for now (see next.config.ts). To bring it back, add "sk" here: TypeScript will
 * then point to every text that still needs its Slovak version.
 */
export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
