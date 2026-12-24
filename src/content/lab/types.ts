import type { StaticImageData } from "next/image";
import type { Locale } from "@/lib/i18n";
import type { RouteName } from "@/lib/routes";

type Localized = Record<Locale, string>;

/** Languages an article can be written in (one of them is still only in Slovak and English). */
export type LabLanguage = Locale | "sk";

export const labCategories = {
  tools: { es: "Frameworks y herramientas", en: "Frameworks & Tools" },
  insights: { es: "Insights", en: "Insights" },
  experiments: { es: "Experimentos", en: "Experiments" },
  worth: { es: "Vale la pena explorar", en: "Worth Exploring" },
} satisfies Record<string, Localized>;

export const labTags = {
  "innovation-mgmt": { es: "Gestión de la innovación", en: "Innovation Management" },
  "program-design": { es: "Diseño de programas", en: "Program Design" },
  "tech-transfer": { es: "Transferencia tecnológica", en: "Technology Transfer" },
  "market-validation": { es: "Validación de mercado", en: "Market Validation" },
  entrepreneurship: { es: "Emprendimiento", en: "Entrepreneurship" },
  "project-success": { es: "Éxito de proyectos", en: "Project Success" },
  "human-experience": { es: "Experiencia humana", en: "Human Experience" },
  "beyond-kpis": { es: "Más allá de los KPI", en: "Beyond KPIs" },
  "perception-reality": { es: "Percepción vs. realidad", en: "Perception vs. Reality" },
  "experimentation-validation": {
    es: "Experimentación y validación",
    en: "Experimentation & Validation",
  },
  internationalization: { es: "Internacionalización", en: "Internationalization" },
  "nature-movement": { es: "Naturaleza y movimiento", en: "Nature & Movement" },
} satisfies Record<string, Localized>;

export const labFormats = {
  article: { es: "Artículo", en: "Article" },
  reflection: { es: "Reflexión", en: "Reflection" },
  framework: { es: "Framework", en: "Framework" },
} satisfies Record<string, Localized>;

export type LabCategory = keyof typeof labCategories;
export type LabTag = keyof typeof labTags;

export type LabVersion = {
  slug: string;
  title: string;
  summary: string;
  /** Title and description for search engines and shared links, when they differ from the page */
  seo?: { title: string; description: string };
  /** HTML written by the team. Links to other pieces are written as href="lab:slug". */
  body: string;
  /** Sources, as a list of <li> */
  refs?: string;
};

export type LabItem = {
  id: string;
  category: LabCategory;
  format: keyof typeof labFormats;
  photo: StaticImageData;
  alt: Localized;
  credit: Localized;
  tags: LabTag[];
  /** Ids of the pieces to suggest at the end */
  related: string[];
  author?: string;
  /** Publication date, as YYYY-MM-DD */
  date?: string;
  series?: string;
  /** Button to another piece of the Lab */
  tool?: { id: string; label: Localized };
  /** Box that leads to one of the services */
  service?: { route: RouteName; question: Localized; button: Localized };
  languages: Partial<Record<LabLanguage, LabVersion>>;
};
