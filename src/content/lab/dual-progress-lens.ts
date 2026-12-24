import { photos } from "@/content/images";
import type { LabItem } from "./types";

export const dualProgressLens: LabItem = {
  id: "f2",
  category: "tools",
  format: "framework",
  photo: photos.workshop,
  alt: {
    es: "Sesión de trabajo con un grupo alrededor de una mesa",
    en: "Working session with a group around a table",
  },
  credit: { es: "", en: "" },
  tags: ["entrepreneurship", "market-validation", "experimentation-validation"],
  related: ["a5"],
  languages: {
    es: {
      slug: "dual-progress-lens",
      title: "Dual Progress Lens",
      summary:
        "Doble mirada del progreso emprendedor. Una herramienta de reflexión y diagnóstico que permite distinguir entre los avances observables de una startup y el conocimiento que ha adquirido sobre su negocio.",
      seo: {
        title: "Dual Progress Lens: mide el progreso de tu startup · Amawa",
        description:
          "Herramienta para distinguir entre los avances visibles de una startup y lo que ha aprendido sobre su negocio.",
      },
      body: `
<h2>Lo que hemos construido y lo que hemos aprendido</h2>
<p>Una herramienta de reflexión para detectar cuándo la ejecución avanza más rápido que el conocimiento del negocio.</p>
<p>Está relacionada con la reflexión <a href="lab:la-falsa-madurez-de-una-startup">La falsa madurez de una startup</a>.</p>
<h2>¿Para quién?</h2>
<p>Emprendedores, mentores, responsables de aceleradoras y profesionales que acompañan proyectos empresariales.</p>
<h2>¿Cuándo utilizarla?</h2>
<ul><li>Durante sesiones de mentoría.</li><li>En el seguimiento de programas de emprendimiento.</li><li>Al evaluar hitos y definir los siguientes pasos.</li></ul>
<h2>La herramienta</h2>
<div class="lab-table" role="region" aria-label="Dual Progress Lens" tabindex="0"><table>
<thead><tr><th scope="col">Progreso observable<small>Visión del mentor o de la institución</small></th><th scope="col">Progreso en conocimiento<small>Visión de la startup</small></th><th scope="col">Pregunta de reflexión</th></tr></thead>
<tbody>
<tr><th scope="row">Producto</th><td>Necesidades contrastadas</td><td>¿Qué necesidad hemos confirmado y para quién?</td></tr>
<tr><th scope="row">MVP</th><td>Hipótesis descartadas</td><td>¿Qué creíamos saber que ha resultado no ser cierto?</td></tr>
<tr><th scope="row">Pilotos</th><td>Evidencias de mercado</td><td>¿Qué evidencia tenemos de algo más que interés?</td></tr>
<tr><th scope="row">Pitch</th><td>Decisiones revisadas</td><td>¿Qué decisión hemos cambiado a raíz de lo aprendido?</td></tr>
<tr><th scope="row">Contactos comerciales</th><td>Incertidumbres reducidas</td><td>¿Qué incertidumbre relevante hemos conseguido reducir?</td></tr>
<tr><th scope="row">Modelo financiero</th><td>Nuevas oportunidades</td><td>¿Qué oportunidad hemos descubierto que merece ser explorada?</td></tr>
</tbody></table></div>
<p>Las dos perspectivas son complementarias. Las filas son ejemplos, no equivalencias obligatorias. Selecciona solo las preguntas relevantes para el proyecto.</p>
<h2>Cómo utilizarla</h2>
<ol><li>Identifica los hitos alcanzados.</li><li>Contrasta qué evidencia y aprendizaje han generado.</li><li>Decide qué hipótesis conviene explorar a continuación.</li></ol>
<h2>Pregunta de cierre</h2>
<p><strong>¿Qué estamos dando por cierto hoy que, si dejara de serlo, pondría en cuestión todo lo que estamos construyendo?</strong></p>
<p class="small">Marco conceptual de Amawa Lab. No es una escala de madurez validada.</p>
`,
    },
    en: {
      slug: "dual-progress-lens-en",
      title: "Dual Progress Lens",
      summary:
        "A dual view of entrepreneurial progress. A reflection and diagnostic tool that distinguishes between a startup’s observable progress and what it has learned about its business.",
      seo: {
        title: "Dual Progress Lens: assess your startup’s progress · Amawa",
        description:
          "A tool to tell a startup’s visible progress apart from what it has learned about its business.",
      },
      body: `
<h2>What we have built and what we have learned</h2>
<p>A reflection tool to identify when execution is moving faster than our understanding of the business.</p>
<p>It is related to the reflection <a href="lab:the-false-maturity-of-a-startup">The false maturity of a startup</a>.</p>
<h2>Who is it for?</h2>
<p>Entrepreneurs, mentors, accelerator managers and professionals who support business projects.</p>
<h2>When to use it?</h2>
<ul><li>During mentoring sessions.</li><li>When monitoring entrepreneurship programs.</li><li>When assessing milestones and defining next steps.</li></ul>
<h2>The tool</h2>
<div class="lab-table" role="region" aria-label="Dual Progress Lens" tabindex="0"><table>
<thead><tr><th scope="col">Observable progress<small>Mentor or institution perspective</small></th><th scope="col">Progress in understanding<small>Startup perspective</small></th><th scope="col">Reflection question</th></tr></thead>
<tbody>
<tr><th scope="row">Product</th><td>Needs validated</td><td>What need have we confirmed, and for whom?</td></tr>
<tr><th scope="row">MVP</th><td>Assumptions disproved</td><td>What did we think we knew that turned out not to be true?</td></tr>
<tr><th scope="row">Pilots</th><td>Market evidence</td><td>What evidence do we have beyond expressions of interest?</td></tr>
<tr><th scope="row">Pitch</th><td>Decisions revisited</td><td>What decision have we changed based on what we learned?</td></tr>
<tr><th scope="row">Sales contacts</th><td>Uncertainties reduced</td><td>What significant uncertainty have we reduced?</td></tr>
<tr><th scope="row">Financial model</th><td>New opportunities</td><td>What new opportunity have we discovered that is worth exploring?</td></tr>
</tbody></table></div>
<p>Both perspectives are complementary. The rows are examples, not fixed pairings. Select only the questions relevant to the project.</p>
<h2>How to use it</h2>
<ol><li>Identify the milestones achieved.</li><li>Assess what evidence and learning they generated.</li><li>Decide which assumption is worth investigating next.</li></ol>
<h2>Closing question</h2>
<p><strong>What are we taking for granted today that, if it ceased to be true, would call into question everything we are building?</strong></p>
<p class="small">A conceptual tool by Amawa Lab. Not a validated maturity scale.</p>
`,
    },
  },
};
