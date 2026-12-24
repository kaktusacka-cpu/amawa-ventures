import type { StaticImageData } from "next/image";
import { photos } from "@/content/images";
import type { Locale } from "@/lib/i18n";
import type { RouteName } from "@/lib/routes";

export type CaseLine = "programs" | "bridge" | "experiences";

export type CaseItem = {
  line: CaseLine;
  /** Shown on the home page */ featured: boolean;
  tone: string;
  photo: StaticImageData;
  photoName: string;
  alt: string;
  tag: string;
  title: string;
  subtitle?: string;
  text: string;
  /** Shorter text for the Amawa Programs page, where it replaces the subtitle too */
  programsText?: string;
  figures: { value: string; label: string }[];
  /** Page of the project, when it has one */ route?: RouteName;
  cta?: string;
  status?: string;
};

const cases: Record<Locale, CaseItem[]> = {
  es: [
    {
      line: "programs",
      featured: true,
      tone: "var(--sun)",
      photo: photos.teatro,
      photoName: "teatro",
      alt: "Presentación de proyectos ante el público",
      tag: "Amawa Programs, AIMPLAS",
      title: "Boost4Market",
      text: "Diseño y ejecución de un programa de innovación y transferencia tecnológica que permitió identificar nuevas aplicaciones comerciales para tecnologías de AIMPLAS y conectar su capacidad investigadora con el talento emprendedor.",
      figures: [
        { value: "6", label: "semanas" },
        { value: "3", label: "tecnologías" },
        { value: "12", label: "expertos y mentores" },
      ],
      route: "boost4market",
      cta: "Descubre el proyecto",
    },
    {
      line: "bridge",
      featured: true,
      tone: "var(--sea)",
      photo: photos.cac,
      photoName: "cac",
      alt: "Pasarela de la Ciudad de las Artes y las Ciencias de Valencia",
      tag: "Amawa Bridge, REDIT",
      title: "Valencia Startup Immersion 2027",
      text: "Programa de inmersión empresarial y desarrollo de negocio internacional para startups interesadas en explorar el mercado español.",
      figures: [
        { value: "17–26", label: "de febrero de 2027" },
        { value: "10", label: "días en Valencia" },
        { value: "3", label: "entidades colaboradoras" },
      ],
      route: "immersion",
      cta: "Ver la convocatoria",
    },
    {
      line: "experiences",
      featured: true,
      tone: "var(--clay)",
      photo: photos.montana,
      photoName: "montana",
      alt: "Un monje camina frente a una cordillera nevada en Nepal",
      tag: "Amawa Experiences, EWE Consortium",
      title: "Learning Through Contribution",
      text: "Diseño y desarrollo de un programa internacional de movilidad educativa y prácticas profesionales en Nepal que conecta el aprendizaje aplicado, el deporte inclusivo y la cooperación con comunidades locales.",
      figures: [
        { value: "3", label: "ediciones de prácticas" },
        { value: "15", label: "movilidades de estudiantes" },
        { value: "53", label: "docentes" },
      ],
      route: "learningThroughContribution",
      cta: "Descubre el proyecto",
    },
    {
      line: "programs",
      featured: false,
      tone: "var(--sun)",
      photo: photos.workshop,
      photoName: "workshop",
      alt: "Sesión de trabajo con emprendedores",
      tag: "Amawa Programs",
      title: "Building Stronger Businesses",
      subtitle: "Estrategia y desarrollo de negocio para startups",
      programsText:
        "Acompañamiento estratégico a startups, spin-offs y empresas para fortalecer sus modelos de negocio, identificar oportunidades y definir estrategias de crecimiento.",
      text: "Ayudamos a emprendedores a ordenar sus ideas, cuestionar sus hipótesis, identificar oportunidades y definir estrategias que les permitan construir negocios más sólidos y tomar mejores decisiones.",
      figures: [
        {
          value: "120+",
          label:
            "startups y spin-offs mentorizadas a lo largo de la trayectoria profesional de nuestra fundadora",
        },
      ],
      route: "buildingStrongerBusinesses",
      cta: "Descubre el proyecto",
    },
    {
      line: "bridge",
      featured: false,
      tone: "var(--sea)",
      photo: photos.valencia,
      photoName: "valencia",
      alt: "Valencia al atardecer",
      tag: "Amawa Bridge",
      title: "Opening New Markets",
      subtitle: "Validación de mercado y desarrollo de negocio internacional",
      text: "Acompañamos a una empresa tecnológica del sector marítimo de Europa Central en la exploración del mercado español, identificando oportunidades comerciales, potenciales socios estratégicos y vías de entrada al sector.",
      figures: [],
      status: "Proyecto en curso",
    },
  ],
  en: [
    {
      line: "programs",
      featured: true,
      tone: "var(--sun)",
      photo: photos.teatro,
      photoName: "teatro",
      alt: "Project presentations in front of an audience",
      tag: "Amawa Programs, AIMPLAS",
      title: "Boost4Market",
      text: "Design and delivery of an innovation and technology transfer programme that identified new commercial applications for AIMPLAS technologies and connected its research capacity with entrepreneurial talent.",
      figures: [
        { value: "6", label: "weeks" },
        { value: "3", label: "technologies" },
        { value: "12", label: "experts and mentors" },
      ],
      route: "boost4market",
      cta: "Discover the project",
    },
    {
      line: "bridge",
      featured: true,
      tone: "var(--sea)",
      photo: photos.cac,
      photoName: "cac",
      alt: "Walkway at Valencia's City of Arts and Sciences",
      tag: "Amawa Bridge, REDIT",
      title: "Valencia Startup Immersion 2027",
      text: "A business immersion and international business development programme for startups interested in exploring the Spanish market.",
      figures: [
        { value: "17–26", label: "February 2027" },
        { value: "10", label: "days in Valencia" },
        { value: "3", label: "partner organisations" },
      ],
      route: "immersion",
      cta: "See the call",
    },
    {
      line: "experiences",
      featured: true,
      tone: "var(--clay)",
      photo: photos.montana,
      photoName: "montana",
      alt: "A monk walks in front of a snow-covered mountain range in Nepal",
      tag: "Amawa Experiences, EWE Consortium",
      title: "Learning Through Contribution",
      text: "Design and development of an international programme of educational mobility and work placements in Nepal that connects applied learning, inclusive sport and cooperation with local communities.",
      figures: [
        { value: "3", label: "placement editions" },
        { value: "15", label: "student mobilities" },
        { value: "53", label: "teachers" },
      ],
      route: "learningThroughContribution",
      cta: "Discover the project",
    },
    {
      line: "programs",
      featured: false,
      tone: "var(--sun)",
      photo: photos.workshop,
      photoName: "workshop",
      alt: "Working session with entrepreneurs",
      tag: "Amawa Programs",
      title: "Building Stronger Businesses",
      subtitle: "Strategy and business development for startups",
      programsText:
        "Strategic support for startups, spin-offs and companies to strengthen their business models, identify opportunities and define growth strategies.",
      text: "We help entrepreneurs organise their ideas, question their assumptions, identify opportunities and define strategies to build stronger businesses and make better decisions.",
      figures: [
        { value: "120+", label: "startups and spin-offs mentored throughout our founder's career" },
      ],
      route: "buildingStrongerBusinesses",
      cta: "Discover the project",
    },
    {
      line: "bridge",
      featured: false,
      tone: "var(--sea)",
      photo: photos.valencia,
      photoName: "valencia",
      alt: "Valencia at dusk",
      tag: "Amawa Bridge",
      title: "Opening New Markets",
      subtitle: "Market validation and international business development",
      text: "We support a maritime technology company from Central Europe in exploring the Spanish market, identifying commercial opportunities, potential strategic partners and ways into the sector.",
      figures: [],
      status: "Ongoing project",
    },
  ],
};

export const getCases = (locale: Locale) => cases[locale];

export const casesCopy = {
  es: {
    title: "Casos de éxito",
    lead: "Proyectos realizados y en marcha, con su contexto, su reto y su resultado.",
    filter: "Filtrar por línea",
    all: "Todos",
  },
  en: {
    title: "Success stories",
    lead: "Completed and ongoing projects, with their context, their challenge and their result.",
    filter: "Filter by line",
    all: "All",
  },
};
