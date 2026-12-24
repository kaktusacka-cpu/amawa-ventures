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

/**
 * Title and description of each page for search engines, browser tabs and shared links.
 * Titles are shown exactly as written here; only the legal pages get the company name added.
 */
export const metadataCopy: Record<Locale, Record<PageName, PageMetadata>> = {
  es: {
    home: {
      title: "Amawa Ventures: innovación y negocios entre España y Europa Central",
      description:
        "Innovación, emprendimiento y negocios entre España y Europa Central y del Este. Programas, entrada en nuevos mercados y experiencias para equipos.",
    },
    programs: {
      title: "Programas de innovación y emprendimiento para empresas y universidades",
      description:
        "Diseñamos programas a medida: bootcamps, intraemprendimiento y transferencia tecnológica para empresas, universidades y centros tecnológicos.",
    },
    bridge: {
      title: "Internacionalización de empresas entre España y Europa Central",
      description:
        "Ayudamos a startups y empresas a validar el mercado, encontrar clientes y dar los primeros pasos (soft landing) en España o Europa Central y del Este.",
    },
    immersion: {
      title: "Valencia Startup Immersion 2027: bootcamp para startups",
      description:
        "Bootcamp en Valencia para startups de Eslovaquia que quieren entrar en el mercado español. Del 17 al 26 de febrero de 2027, con REDIT.",
    },
    innovationSafaris: {
      title: "Innovation Safaris: viajes de innovación a medida · Amawa",
      description:
        "Visitas a empresas, startups, universidades y centros de innovación, con una agenda a medida para equipos directivos e instituciones.",
    },
    experiences: {
      title: "Team building para empresas y directivos en Valencia · Amawa",
      description:
        "Team building en la naturaleza, retiros para directivos (offsites) y expediciones en grupo en Valencia, Nepal y Eslovaquia.",
    },
    nepal: {
      title: "Nepal 2027: trekking en grupo por Manaslu · Amawa",
      description:
        "Expedición internacional en grupo por la región de Manaslu, en los Himalayas de Nepal. Del 19 de marzo al 4 de abril de 2027.",
    },
    cases: {
      title: "Casos de éxito en innovación e internacionalización · Amawa",
      description:
        "Proyectos reales de innovación, internacionalización y aprendizaje: de dónde partían, qué hicimos y qué resultados tuvieron.",
    },
    boost4market: {
      title: "Boost4Market: transferencia tecnológica con AIMPLAS · Amawa",
      description:
        "Seis semanas para explorar el mercado de tres tecnologías de AIMPLAS con equipos de estudiantes y profesionales. Reto y resultados.",
    },
    learningThroughContribution: {
      title: "Prácticas internacionales y deporte inclusivo en Nepal",
      description:
        "Learning Through Contribution: movilidad y prácticas Erasmus+ en Nepal para estudiantes y docentes, con el Consorcio EWE.",
    },
    buildingStrongerBusinesses: {
      title: "Mentoring para startups y empresas · Amawa",
      description:
        "Building Stronger Businesses: estrategia, clientes, ventas y pitch. Más de 120 startups y spin-offs mentorizadas por la fundadora.",
    },
    about: {
      title: "Quiénes somos: Martina Luckaničová y su equipo · Amawa",
      description:
        "Amawa Ventures trabaja en innovación y negocio internacional desde Valencia y Košice. Conoce a su fundadora y al Amawa Collective.",
    },
    lab: {
      title: "Amawa Lab: artículos sobre innovación y emprendimiento",
      description:
        "Artículos, reflexiones y herramientas sobre startups, innovación y aprendizaje, escritos por el equipo de Amawa Ventures.",
    },
    contact: {
      title: "Contacto: primera llamada de 30 minutos sin coste · Amawa",
      description:
        "Cuéntanos qué necesitas. La primera llamada dura 30 minutos, no tiene coste y sirve para entender tu caso y ver cómo ayudarte.",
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
      title: "Amawa Ventures: innovation across Spain and Central Europe",
      description:
        "Innovation, entrepreneurship and business between Spain and Central and Eastern Europe. Programmes, market entry and team experiences.",
    },
    programs: {
      title: "Innovation and entrepreneurship programmes for companies and universities",
      description:
        "We design tailor-made programmes: bootcamps, intrapreneurship and technology transfer for companies, universities and technology centres.",
    },
    bridge: {
      title: "Market entry in Spain and Central & Eastern Europe · Amawa",
      description:
        "We help startups and companies validate the market, find clients and take their first steps (soft landing) in Spain or Central and Eastern Europe.",
    },
    immersion: {
      title: "Valencia Startup Immersion 2027: enter the Spanish market",
      description:
        "A bootcamp in Valencia for startups from Slovakia that want to enter the Spanish market. 17 to 26 February 2027, with REDIT.",
    },
    innovationSafaris: {
      title: "Innovation Safaris: innovation study tours · Amawa",
      description:
        "Visits to companies, startups, universities and innovation centres, with a tailor-made agenda for leadership teams and institutions.",
    },
    experiences: {
      title: "Team building and executive offsites in Valencia · Amawa",
      description:
        "Offsites for leadership teams, team building in nature and group expeditions in Valencia, Nepal and Slovakia.",
    },
    nepal: {
      title: "Nepal 2027: Manaslu group trek · Amawa",
      description:
        "An international group expedition through the Manaslu region, in the Himalayas of Nepal. From 19 March to 4 April 2027.",
    },
    cases: {
      title: "Innovation and internationalisation case studies · Amawa",
      description:
        "Real innovation, internationalisation and learning projects: where they started, what we did and what results they had.",
    },
    boost4market: {
      title: "Boost4Market: technology transfer with AIMPLAS · Amawa",
      description:
        "Six weeks exploring the market for three AIMPLAS technologies with teams of students and professionals. Challenge and results.",
    },
    learningThroughContribution: {
      title: "International internships and inclusive sport in Nepal",
      description:
        "Learning Through Contribution: Erasmus+ mobility and internships in Nepal for students and teachers, with the EWE Consortium.",
    },
    buildingStrongerBusinesses: {
      title: "Mentoring for startups and companies · Amawa",
      description:
        "Building Stronger Businesses: strategy, customers, sales and pitch. More than 120 startups and spin-offs mentored by our founder.",
    },
    about: {
      title: "About us: Martina Luckaničová and the team · Amawa",
      description:
        "Amawa Ventures works in innovation and international business from Valencia and Košice. Meet its founder and the Amawa Collective.",
    },
    lab: {
      title: "Amawa Lab: articles on innovation and entrepreneurship",
      description:
        "Articles, reflections and tools on startups, innovation and learning, written by the Amawa Ventures team.",
    },
    contact: {
      title: "Contact: free first 30-minute call · Amawa",
      description:
        "Tell us what you need. The first call lasts 30 minutes, is free of charge and helps us understand your case and how we can help.",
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
