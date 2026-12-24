import { labPhotos } from "@/content/images";
import type { LabItem } from "./types";

export const humanSuccessLens: LabItem = {
  id: "f1",
  category: "tools",
  format: "framework",
  photo: labPhotos.lens,
  alt: {
    es: "Una lente convexa que muestra un paisaje invertido",
    en: "A convex lens showing an upside-down landscape",
  },
  credit: {
    es: "Foto: AntanO · CC BY-SA 4.0 · Wikimedia Commons",
    en: "Photo: AntanO · CC BY-SA 4.0 · Wikimedia Commons",
  },
  tags: ["project-success", "beyond-kpis", "perception-reality", "human-experience"],
  related: ["a4"],
  languages: {
    es: {
      slug: "human-success-lens",
      title: "Human Success Lens",
      summary:
        "Una herramienta para evaluar el éxito de un proyecto integrando los resultados medidos, los comportamientos observados y las experiencias de las personas.",
      seo: {
        title: "Human Success Lens: evaluar el éxito de un proyecto · Amawa",
        description:
          "Herramienta para evaluar un proyecto con sus resultados, los comportamientos observados y las experiencias de las personas.",
      },
      body: `
<h2>Para qué sirve</h2>
<p>Human Success Lens es una herramienta para evaluar el éxito de un proyecto integrando tres miradas: los resultados medidos, los comportamientos observados y las experiencias de las personas.</p>
<p>Nace de la reflexión del artículo <a href="lab:el-exito-tambien-se-siente">El éxito también se siente</a>.</p>
<h2>Para quién</h2>
<p>Project managers, responsables de innovación, consultores y equipos que diseñan, gestionan o evalúan proyectos.</p>
<h2>Cuándo utilizarla</h2>
<ul><li>Durante el seguimiento de un proyecto.</li><li>En entrevistas con las personas beneficiarias.</li><li>En la evaluación de resultados e impacto.</li></ul>
<h2>Ilustración</h2>
`,
    },
    en: {
      slug: "human-success-lens",
      title: "Human Success Lens",
      summary:
        "A tool for assessing a project’s success by integrating measured results, observed behaviour and people’s experiences.",
      seo: {
        title: "Human Success Lens: assess a project’s success · Amawa",
        description:
          "A tool to assess a project through its results, observed behaviour and people’s experiences.",
      },
      body: `
<h2>What it is for</h2>
<p>Human Success Lens is a tool for assessing a project's success by bringing together three perspectives: measured results, observed behaviour and people's experiences.</p>
<p>It grows out of the reflection in the article <a href="lab:success-is-also-felt">Success is also felt</a>.</p>
<h2>Who it is for</h2>
<p>Project managers, innovation leaders, consultants and teams involved in designing, managing or evaluating projects.</p>
<h2>When to use it</h2>
<ul><li>During project monitoring and review.</li><li>In interviews with project beneficiaries.</li><li>When evaluating results and impact.</li></ul>
<h2>Illustration</h2>
`,
    },
  },
};
