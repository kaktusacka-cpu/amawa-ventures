import { labPhotos } from "@/content/images";
import type { LabItem } from "./types";

export const theFalseMaturityOfAStartup: LabItem = {
  id: "a5",
  category: "insights",
  format: "reflection",
  photo: labPhotos.madurez,
  alt: {
    es: "Una plántula joven brota de la tierra",
    en: "A young seedling sprouting from the soil",
  },
  credit: {
    es: "Foto: Path slopu · CC BY-SA 4.0 · Wikimedia Commons",
    en: "Photo: Path slopu · CC BY-SA 4.0 · Wikimedia Commons",
  },
  tags: ["entrepreneurship", "market-validation", "experimentation-validation"],
  related: ["a3", "f2"],
  series: "Learning from Founders",
  service: {
    route: "programs",
    question: {
      es: "¿Acompañas a startups o diseñas aceleradoras?",
      en: "Do you support startups or design accelerator programmes?",
    },
    button: { es: "Descubre Programs", en: "Discover Programs" },
  },
  languages: {
    es: {
      slug: "la-falsa-madurez-de-una-startup",
      title: "La falsa madurez de una startup",
      summary:
        "¿Estamos avanzando en el negocio o en nuestra capacidad de demostrar que avanzamos?",
      seo: {
        title: "Cómo saber si tu startup avanza de verdad · Amawa Lab",
        description:
          "La falsa madurez de una startup: ¿avanza el negocio o nuestra capacidad de demostrar que avanzamos?",
      },
      body: `
<p>“¿Cómo podemos vender mejor nuestro producto?”, “¿Cómo enfocaríamos el pitch?”, “¿Cómo podemos convencer al cliente?”.</p>
<p>Son preguntas con las que llegan muchos emprendedores a mis mentorías. Y, sin embargo, pocas veces empezamos hablando directamente de ventas. Cuando comenzamos a profundizar en el negocio, aparecen preguntas anteriores que todavía necesitan respuesta: a quién nos dirigimos exactamente, qué necesidad estamos resolviendo, qué valor estamos creando para ese cliente y qué evidencias tenemos de que ese valor se traduce en una oportunidad de negocio.</p>
<p>Lo que parecía un problema de ejecución acaba siendo, en ocasiones, un problema de concepción.</p>
<p>Estas lagunas aparecen incluso en proyectos que, a primera vista, parecen bastante avanzados. Tienen un producto desarrollado, una presentación comercial, contactos con potenciales clientes e incluso pilotos. Pero sus fundamentos empresariales no siempre han madurado al mismo ritmo.</p>
<h2>Avanzar no es necesariamente madurar</h2>
<p>Solemos interpretar los hitos alcanzados como señales de madurez. Es comprensible: un prototipo, una reunión comercial o una primera venta son resultados tangibles. Sin embargo, también es posible construir mucho sobre hipótesis que apenas hemos contrastado.</p>
<p>Una reunión con un potencial cliente puede ser una señal de interés. No necesariamente de intención de compra. Un piloto puede demostrar que una tecnología funciona. No necesariamente que existe un modelo de negocio viable.</p>
<p>La cuestión no es restar valor a estos logros, sino preguntarnos qué sabemos realmente gracias a ellos.</p>
<p>En un estudio publicado en <em>Management Science</em> en 2020, Camuffo y sus colaboradores analizaron qué ocurría cuando se enseñaba a los emprendedores a formular predicciones y contrastar sus hipótesis de forma más rigurosa. Una investigación posterior, publicada en 2024 y basada en cuatro experimentos aleatorizados con 759 empresas, encontró que este enfoque favorecía el descarte de ideas y una mayor selectividad a la hora de cambiar de estrategia.<sup>[1][2]</sup></p>
<p>Descartar una hipótesis también puede ser una forma de progreso, aunque no siempre resulte fácil explicarlo en un informe de resultados.</p>
<h2>¿Y cómo acompañamos ese progreso?</h2>
<p>Desde mi experiencia en programas de aceleración, he observado en alguna ocasión un desajuste entre el ritmo del programa y el proceso de aprendizaje de los equipos. Mientras la agenda pedía avanzar hacia nuevos objetivos, una empresa todavía necesitaba trabajar sobre su propuesta de valor y su cliente.</p>
<p>Los programas necesitan estructura, plazos y resultados. Y pueden ser excelentes espacios de aprendizaje: una investigación de Hallen, Cohen y Bingham destaca precisamente el papel que desempeña el acceso intensivo a asesoramiento diverso, organizado con un ritmo adecuado.<sup>[3]</sup></p>
<p>Pero me pregunto si, en nuestro afán por ayudar a los emprendedores a avanzar, a veces damos por resueltas preguntas que todavía están abiertas.</p>
<p>¿Qué ocurre cuando las evidencias obtenidas durante una aceleración llevan a un equipo a cuestionar una decisión que parecía tomada? ¿Somos capaces de reconocer ese aprendizaje como progreso, aunque implique revisar su hoja de ruta?</p>
<p>No se trata de alargar indefinidamente la fase de exploración, sino de evitar que la necesidad de cumplir un hito sustituya a la necesidad de comprender.</p>
<h2>Dos formas de mirar el progreso</h2>
<p>Me gustaría que, además de preguntarnos qué ha construido una startup, nos preguntemos qué ha aprendido.</p>
<p>Y ese aprendizaje no termina cuando encontramos un modelo de negocio viable. Las hipótesis que sostienen nuestro éxito hoy pueden dejar de ser válidas ante cambios tecnológicos, nuevas necesidades o nuevas dinámicas de mercado.</p>
<p><strong>¿Qué estamos dando por cierto hoy que, si dejara de serlo, pondría en cuestión todo lo que estamos construyendo?</strong></p>
<p>Esta reflexión también nos interpela a quienes acompañamos a emprendedores. Yo misma estoy aprendiendo a respetar mejor el ritmo del equipo, a contener mis ganas de aportar nuevas ideas y a valorar lo que sucede entre una mentoría y la siguiente.</p>
<p>Porque, al final, una de las capacidades que más admiro en los emprendedores no es la de construir algo rápidamente, sino la de hacerse buenas preguntas, buscar respuestas y utilizar lo aprendido para tomar mejores decisiones.</p>
<p>Quizás la madurez de una startup no se refleje solamente en cuánto ha avanzado, sino también en la solidez del conocimiento sobre el que decide seguir avanzando.</p>
`,
      refs: `
<li>Camuffo, A., Cordova, A., Gambardella, A. y Spina, C. (2020). <em>A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial</em>. Management Science, 66(2), 564–586. <a href="https://doi.org/10.1287/mnsc.2018.3249" target="_blank" rel="noopener">doi.org/10.1287/mnsc.2018.3249</a></li>
<li>Camuffo, A., Gambardella, A., Messinese, D., Novelli, E., Paolucci, E. y Spina, C. (2024). <em>A scientific approach to entrepreneurial decision-making: Large-scale replication and extension</em>. Strategic Management Journal, 45(6), 1209–1237. <a href="https://doi.org/10.1002/smj.3580" target="_blank" rel="noopener">doi.org/10.1002/smj.3580</a></li>
<li>Hallen, B. L., Cohen, S. L. y Bingham, C. B. (2020). <em>Do Accelerators Work? If So, How?</em> Organization Science, 31(2), 378–414. <a href="https://doi.org/10.1287/orsc.2019.1304" target="_blank" rel="noopener">doi.org/10.1287/orsc.2019.1304</a></li>
`,
    },
    en: {
      slug: "the-false-maturity-of-a-startup",
      title: "The false maturity of a startup",
      summary:
        "Are we moving the business forward, or our ability to show that we are moving forward?",
      seo: {
        title: "How to know if your startup is really moving on · Amawa Lab",
        description:
          "The false maturity of a startup: is the business moving forward, or only our ability to show that it is?",
      },
      body: `
<p>"How can we sell our product better?", "How should we approach the pitch?", "How can we convince the customer?"</p>
<p>These are the questions many entrepreneurs bring to my mentoring sessions. And yet we rarely start by talking about sales directly. As we start to dig into the business, earlier questions come up that still need answers: exactly who we are addressing, what need we are solving, what value we are creating for that customer and what evidence we have that this value translates into a business opportunity.</p>
<p>What looked like an execution problem sometimes turns out to be a conception problem.</p>
<p>These gaps appear even in projects that, at first glance, look quite advanced. They have a developed product, a sales presentation, contacts with potential customers and even pilots. But their business foundations have not always matured at the same pace.</p>
<h2>Moving forward is not necessarily maturing</h2>
<p>We tend to read the milestones we reach as signs of maturity. It is understandable: a prototype, a sales meeting or a first sale are tangible results. However, it is also possible to build a lot on hypotheses we have barely tested.</p>
<p>A meeting with a potential customer can be a sign of interest. Not necessarily of intent to buy. A pilot can show that a technology works. Not necessarily that a viable business model exists.</p>
<p>The point is not to downplay these achievements, but to ask ourselves what we really know thanks to them.</p>
<p>In a study published in <em>Management Science</em> in 2020, Camuffo and colleagues analysed what happened when entrepreneurs were taught to formulate predictions and test their hypotheses more rigorously. A later piece of research, published in 2024 and based on four randomised experiments with 759 companies, found that this approach encouraged discarding ideas and greater selectivity when changing strategy.<sup>[1][2]</sup></p>
<p>Discarding a hypothesis can also be a form of progress, even if it is not always easy to explain in a results report.</p>
<h2>And how do we support that progress?</h2>
<p>From my experience in acceleration programmes, I have occasionally seen a mismatch between the pace of the programme and the teams' learning process. While the agenda called for moving on to new goals, a company still needed to work on its value proposition and its customer.</p>
<p>Programmes need structure, deadlines and results. And they can be excellent spaces for learning: research by Hallen, Cohen and Bingham highlights precisely the role of intensive access to diverse advice, organised at a suitable pace.<sup>[3]</sup></p>
<p>But I wonder whether, in our eagerness to help entrepreneurs move forward, we sometimes treat as settled questions that are still open.</p>
<p>What happens when the evidence gathered during an acceleration leads a team to question a decision that seemed made? Are we able to recognise that learning as progress, even if it means revisiting their roadmap?</p>
<p>The aim is not to extend the exploration phase indefinitely, but to prevent the need to hit a milestone from replacing the need to understand.</p>
<h2>Two ways of looking at progress</h2>
<p>I would like us to ask not only what a startup has built, but also what it has learned.</p>
<p>And that learning does not end when we find a viable business model. The hypotheses that sustain our success today can stop being valid in the face of technological change, new needs or new market dynamics.</p>
<p><strong>What are we taking for granted today that, if it stopped being true, would call into question everything we are building?</strong></p>
<p>This reflection also applies to those of us who support entrepreneurs. I myself am learning to respect the team's pace better, to hold back my urge to contribute new ideas and to value what happens between one mentoring session and the next.</p>
<p>Because, in the end, one of the qualities I admire most in entrepreneurs is not the ability to build something quickly, but the ability to ask good questions, look for answers and use what they have learned to make better decisions.</p>
<p>Perhaps a startup's maturity is reflected not only in how far it has advanced, but also in how solid the knowledge is on which it decides to keep advancing.</p>
`,
      refs: `
<li>Camuffo, A., Cordova, A., Gambardella, A. and Spina, C. (2020). <em>A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial</em>. Management Science, 66(2), 564–586. <a href="https://doi.org/10.1287/mnsc.2018.3249" target="_blank" rel="noopener">doi.org/10.1287/mnsc.2018.3249</a></li>
<li>Camuffo, A., Gambardella, A., Messinese, D., Novelli, E., Paolucci, E. and Spina, C. (2024). <em>A scientific approach to entrepreneurial decision-making: Large-scale replication and extension</em>. Strategic Management Journal, 45(6), 1209–1237. <a href="https://doi.org/10.1002/smj.3580" target="_blank" rel="noopener">doi.org/10.1002/smj.3580</a></li>
<li>Hallen, B. L., Cohen, S. L. and Bingham, C. B. (2020). <em>Do Accelerators Work? If So, How?</em> Organization Science, 31(2), 378–414. <a href="https://doi.org/10.1287/orsc.2019.1304" target="_blank" rel="noopener">doi.org/10.1287/orsc.2019.1304</a></li>
`,
    },
  },
};
