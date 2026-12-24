import { labPhotos } from "@/content/images";
import type { LabItem } from "./types";

export const successIsAlsoFelt: LabItem = {
  id: "a4",
  category: "insights",
  format: "reflection",
  photo: labPhotos.exito,
  alt: {
    es: "Un grupo de personas camina por un sendero iluminado por el sol en un bosque",
    en: "A group of people walking along a sunlit forest path",
  },
  credit: {
    es: "Foto: Jim Barton · CC BY-SA 2.0 · Wikimedia Commons",
    en: "Photo: Jim Barton · CC BY-SA 2.0 · Wikimedia Commons",
  },
  tags: ["project-success", "human-experience", "beyond-kpis", "perception-reality"],
  related: ["f1"],
  tool: { id: "f1", label: { es: "Ver la herramienta", en: "See the tool" } },
  languages: {
    es: {
      slug: "el-exito-tambien-se-siente",
      title: "El éxito también se siente",
      summary: "La dimensión humana del éxito en la gestión de proyectos y la innovación.",
      seo: {
        title: "Cómo medir el éxito de un proyecto · Amawa Lab",
        description:
          "La dimensión humana del éxito en la gestión de proyectos y la innovación, más allá de los datos.",
      },
      body: `
<p><strong>Podemos medir el éxito de un proyecto, pero ¿podemos medir cómo lo viven las personas?</strong></p>
<p>Mi participación en las Jornadas de Digitalización e Innovación de la Universitat de València y en el 20.º aniversario del PMI Valencia Chapter me hizo volver a reflexionar sobre algo que, después de años trabajando en innovación y emprendimiento, sigue resonando en mí: la percepción de las personas para las que trabajamos es una de las variables más importantes del éxito de cualquier proyecto.</p>
<p>El informe <a href="https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/project_success_report_2024.pdf" target="_blank" rel="noopener">Maximizing Project Success (2024)</a>, del Project Management Institute, recoge una conclusión especialmente interesante: la perspectiva de los beneficiarios directos debería tener el doble de influencia que la de otros perfiles a la hora de evaluar el éxito de un proyecto.</p>
<p>Podemos cumplir los plazos, respetar el presupuesto y alcanzar todos los indicadores previstos. Pero si las personas no perciben el valor de lo que hemos creado, ¿podemos hablar realmente de éxito?</p>
<h2>Entre lo que decimos, lo que hacemos y lo que sentimos</h2>
<p>Recuerdo que, cuando desarrollábamos un producto digital, me fascinaba observar las diferencias entre lo que nuestros usuarios nos contaban en las entrevistas y lo que los datos revelaban sobre su comportamiento real en la aplicación.</p>
<p>No porque quisieran engañarnos, sino porque las personas no siempre tenemos una visión objetiva de nosotros mismos.</p>
<p>Ya en 1977, los psicólogos Richard E. Nisbett y Timothy D. Wilson exploraban esta cuestión en su artículo <a href="https://doi.org/10.1037/0033-295X.84.3.231" target="_blank" rel="noopener"><em>Telling More Than We Can Know</em></a>, poniendo de manifiesto las limitaciones de nuestra capacidad para identificar y explicar los procesos mentales que influyen en nuestro comportamiento.</p>
<p>Interpretamos nuestras experiencias desde las emociones, los recuerdos, las expectativas y las sensaciones.</p>
<p>Y aquí aparece una paradoja que me parece fascinante: nuestra percepción puede ser subjetiva, imprecisa e incluso contradictoria y, sin embargo, es capaz de determinar si consideramos algo un éxito o un fracaso.</p>
<p>Los datos nos ayudaban a entender qué hacían nuestros usuarios. Las conversaciones, cómo vivían e interpretaban la experiencia. Ambas perspectivas eran necesarias, incluso cuando parecían contradecirse.</p>
<p>Quizás uno de nuestros grandes retos como profesionales de la innovación sea precisamente aprender a trabajar con esa contradicción, en lugar de intentar eliminarla.</p>
<h2>Lo que no cabe en una hoja de cálculo</h2>
<p>Vivimos en un mundo cada vez más automatizado, en el que intentamos medir, optimizar y predecir prácticamente todo.</p>
<p>Como profesionales, necesitamos datos para tomar mejores decisiones. Como personas, necesitamos sentir que aquello que hacemos, utilizamos o experimentamos tiene valor y sentido.</p>
<p>Y quizás, a medida que la tecnología nos permita comprender y predecir mejor el comportamiento humano, nuestra capacidad de escuchar, interpretar y conectar con otras personas sea todavía más valiosa.</p>
<p>Por suerte, todavía hay una parte de nosotros que no responde a una hoja de cálculo.</p>
<p>Ojalá no perdamos nunca esa parte tan humana.</p>
<p>A partir de esta reflexión, hemos desarrollado <em>Human Success Lens</em>, una herramienta para evaluar el éxito de un proyecto integrando los resultados medidos, los comportamientos observados y las experiencias de las personas.</p>
`,
      refs: `
<li>Project Management Institute (2024). <em>Maximizing Project Success.</em></li>
<li>Nisbett, R. E., &amp; Wilson, T. D. (1977). Telling more than we can know: Verbal reports on mental processes. <em>Psychological Review, 84</em>(3), 231–259.</li>
`,
    },
    en: {
      slug: "success-is-also-felt",
      title: "Success is also felt",
      summary: "The human dimension of success in project management and innovation.",
      seo: {
        title: "How to measure the success of a project · Amawa Lab",
        description:
          "The human dimension of success in project management and innovation, beyond the data.",
      },
      body: `
<p><strong>We can measure a project's success, but can we measure how people experience it?</strong></p>
<p>Taking part in the Digitalisation and Innovation Conference at the Universitat de València and in the 20th anniversary of the PMI Valencia Chapter made me reflect once more on something that, after years of working in innovation and entrepreneurship, still resonates with me: the perception of the people we work for is one of the most important variables in the success of any project.</p>
<p>The Project Management Institute's report <a href="https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/project_success_report_2024.pdf" target="_blank" rel="noopener">Maximizing Project Success (2024)</a> reaches a particularly interesting conclusion: the perspective of direct beneficiaries should carry twice the weight of other profiles when assessing a project's success.</p>
<p>We can meet the deadlines, stay within budget and hit every planned indicator. But if people don't perceive the value of what we have created, can we really talk about success?</p>
<h2>Between what we say, what we do and what we feel</h2>
<p>I remember that, when we were developing a digital product, I was fascinated by the differences between what our users told us in interviews and what the data revealed about their real behaviour in the app.</p>
<p>Not because they wanted to deceive us, but because we people do not always have an objective view of ourselves.</p>
<p>As early as 1977, the psychologists Richard E. Nisbett and Timothy D. Wilson explored this question in their paper <a href="https://doi.org/10.1037/0033-295X.84.3.231" target="_blank" rel="noopener"><em>Telling More Than We Can Know</em></a>, highlighting the limits of our ability to identify and explain the mental processes that influence our behaviour.</p>
<p>We interpret our experiences through emotions, memories, expectations and sensations.</p>
<p>And here a paradox appears that I find fascinating: our perception can be subjective, imprecise and even contradictory, and yet it can determine whether we consider something a success or a failure.</p>
<p>The data helped us understand what our users did. The conversations, how they lived and interpreted the experience. Both perspectives were necessary, even when they seemed to contradict each other.</p>
<p>Perhaps one of our great challenges as innovation professionals is precisely to learn to work with that contradiction, rather than trying to eliminate it.</p>
<h2>What doesn't fit in a spreadsheet</h2>
<p>We live in an increasingly automated world, in which we try to measure, optimise and predict practically everything.</p>
<p>As professionals, we need data to make better decisions. As people, we need to feel that what we do, use or experience has value and meaning.</p>
<p>And perhaps, as technology lets us better understand and predict human behaviour, our ability to listen, interpret and connect with other people will become even more valuable.</p>
<p>Fortunately, there is still a part of us that does not respond to a spreadsheet.</p>
<p>Let's hope we never lose that very human part.</p>
<p>Out of this reflection we have developed <em>Human Success Lens</em>, a tool for assessing a project's success by integrating measured results, observed behaviour and people's experiences.</p>
`,
      refs: `
<li>Project Management Institute (2024). <em>Maximizing Project Success.</em></li>
<li>Nisbett, R. E., &amp; Wilson, T. D. (1977). Telling more than we can know: Verbal reports on mental processes. <em>Psychological Review, 84</em>(3), 231–259.</li>
`,
    },
  },
};
