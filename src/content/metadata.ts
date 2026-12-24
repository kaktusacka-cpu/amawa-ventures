import type { Locale } from "@/lib/i18n";

/** Pages with their own address. The Lab articles take their data from src/content/lab. */
export type PageName =
  | "home"
  | "programs"
  | "bridge"
  | "immersion"
  | "innovationSafaris"
  | "experiences"
  | "nepal"
  | "cases"
  | "boost4market"
  | "learningThroughContribution"
  | "buildingStrongerBusinesses"
  | "about"
  | "lab"
  | "contact"
  | "legalNotice"
  | "privacy"
  | "cookies";

type PageMetadata = { title: string; description: string };

/** Title and description of each page for search engines and shared links. */
export const metadataCopy: Record<Locale, Record<PageName, PageMetadata>> = {
  es: {
    home: {
      title: "Amawa Ventures",
      description:
        "Programas de innovación, desarrollo de negocio internacional y experiencias de aprendizaje. Conectamos España con Europa Central y del Este.",
    },
    programs: {
      title: "Amawa Programs",
      description:
        "Programas de innovación, emprendimiento y desarrollo empresarial a medida para empresas, universidades, centros tecnológicos e instituciones.",
    },
    bridge: {
      title: "Amawa Bridge",
      description:
        "Conectamos los ecosistemas de innovación de Europa Central y del Este con España: inmersiones de startups, delegaciones y misiones de innovación.",
    },
    immersion: {
      title: "Valencia Startup Immersion 2027",
      description:
        "Bootcamp en Valencia del 17 al 26 de febrero de 2027 para startups de Eslovaquia que quieran conocer el mercado español. Con REDIT.",
    },
    innovationSafaris: {
      title: "Innovation Safaris",
      description:
        "Inmersiones a medida en ecosistemas de innovación para equipos directivos, empresas, hubs, instituciones y universidades.",
    },
    experiences: {
      title: "Amawa Experiences",
      description:
        "Expediciones, team building estratégico y retiros para equipos, docentes y estudiantes en Nepal, la costa de Valencia y Eslovaquia.",
    },
    nepal: {
      title: "Nepal 2027 – En el corazón de los Himalayas",
      description:
        "Expedición internacional en grupo por la región de Manaslu, en Nepal, del 19 de marzo al 4 de abril de 2027.",
    },
    cases: {
      title: "Casos de éxito",
      description:
        "Proyectos de Amawa Ventures en innovación, internacionalización y aprendizaje, con su contexto, su reto y sus resultados.",
    },
    boost4market: {
      title: "Boost4Market",
      description:
        "Seis semanas para llevar tres tecnologías de AIMPLAS del laboratorio al mercado con talento emprendedor. Reto, programa y resultados.",
    },
    learningThroughContribution: {
      title: "Learning Through Contribution",
      description:
        "Programa internacional de movilidad educativa y prácticas en Nepal con EWE Consortium, deporte inclusivo y comunidades locales.",
    },
    buildingStrongerBusinesses: {
      title: "Building Stronger Businesses",
      description:
        "Estrategia y desarrollo de negocio para startups: más de 120 startups y spin-offs mentorizadas por la fundadora de Amawa.",
    },
    about: {
      title: "Nosotros",
      description:
        "Quiénes somos, de dónde viene el nombre Amawa y el equipo de profesionales de Amawa Collective, entre Valencia y Košice.",
    },
    lab: {
      title: "Amawa Lab",
      description:
        "Artículos, reflexiones y herramientas sobre innovación, emprendimiento y aprendizaje del equipo de Amawa Ventures.",
    },
    contact: {
      title: "Contacto",
      description:
        "Cuéntanos qué necesitas. Primera llamada de 30 minutos, sin coste, para entender tu contexto y ver qué oferta encaja.",
    },
    legalNotice: {
      title: "Aviso legal",
      description: "Titular de la web de Amawa Ventures y condiciones de uso.",
    },
    privacy: {
      title: "Política de privacidad",
      description:
        "Qué datos personales recoge Amawa Ventures, para qué los usa y qué derechos tienes.",
    },
    cookies: {
      title: "Política de cookies",
      description: "Qué guarda en tu dispositivo la web de Amawa Ventures.",
    },
  },
  en: {
    home: {
      title: "Amawa Ventures",
      description:
        "Innovation programmes, international business development and learning experiences. We connect Spain with Central and Eastern Europe.",
    },
    programs: {
      title: "Amawa Programs",
      description:
        "Tailor-made innovation, entrepreneurship and business development programmes for companies, universities, technology centres and institutions.",
    },
    bridge: {
      title: "Amawa Bridge",
      description:
        "We connect the innovation ecosystems of Central and Eastern Europe with Spain: startup immersions, delegations and innovation missions.",
    },
    immersion: {
      title: "Valencia Startup Immersion 2027",
      description:
        "Bootcamp in Valencia from 17 to 26 February 2027 for startups from Slovakia that want to get to know the Spanish market. With REDIT.",
    },
    innovationSafaris: {
      title: "Innovation Safaris",
      description:
        "Tailor-made immersions in innovation ecosystems for leadership teams, companies, hubs, institutions and universities.",
    },
    experiences: {
      title: "Amawa Experiences",
      description:
        "Expeditions, strategic team building and retreats for teams, educators and students in Nepal, the Valencia coast and Slovakia.",
    },
    nepal: {
      title: "Nepal 2027 – In the heart of the Himalayas",
      description:
        "International group expedition through the Manaslu region of Nepal, from 19 March to 4 April 2027.",
    },
    cases: {
      title: "Success stories",
      description:
        "Projects by Amawa Ventures in innovation, internationalisation and learning, with their context, challenge and results.",
    },
    boost4market: {
      title: "Boost4Market",
      description:
        "Six weeks to take three AIMPLAS technologies from the lab to the market with entrepreneurial talent. Challenge, programme and results.",
    },
    learningThroughContribution: {
      title: "Learning Through Contribution",
      description:
        "International mobility and internship programme in Nepal with the EWE Consortium, inclusive sport and local communities.",
    },
    buildingStrongerBusinesses: {
      title: "Building Stronger Businesses",
      description:
        "Strategy and business development for startups: more than 120 startups and spin-offs mentored by the founder of Amawa.",
    },
    about: {
      title: "About",
      description:
        "Who we are, where the name Amawa comes from and the professionals of the Amawa Collective, between Valencia and Košice.",
    },
    lab: {
      title: "Amawa Lab",
      description:
        "Articles, reflections and tools on innovation, entrepreneurship and learning by the Amawa Ventures team.",
    },
    contact: {
      title: "Contact",
      description:
        "Tell us what you need. A first 30-minute call, free of charge, to understand your context and see what fits.",
    },
    legalNotice: {
      title: "Legal notice",
      description: "Owner of the Amawa Ventures website and terms of use.",
    },
    privacy: {
      title: "Privacy policy",
      description:
        "What personal data Amawa Ventures collects, how it is used and what rights you have.",
    },
    cookies: {
      title: "Cookies policy",
      description: "What the Amawa Ventures website stores on your device.",
    },
  },
};
