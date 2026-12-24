import { labPhotos } from "@/content/images";
import type { LabItem } from "./types";

export const planFirstOrRealityFirst: LabItem = {
  id: "a3",
  category: "insights",
  format: "reflection",
  photo: labPhotos.plan,
  alt: {
    es: "Poste con señales de senderismo eslovacas en una encrucijada de caminos",
    en: "Slovak hiking signpost at a path junction",
  },
  credit: {
    es: "Foto: Scharl (WT-shared) · Dominio público · Wikimedia Commons",
    en: "Photo: Scharl (WT-shared) · Public domain · Wikimedia Commons",
  },
  tags: ["experimentation-validation", "program-design", "innovation-mgmt"],
  related: ["a5"],
  author: "Martina Luckaničová",
  service: {
    route: "programs",
    question: {
      es: "¿Estás diseñando un programa de innovación?",
      en: "Are you designing an innovation programme?",
    },
    button: { es: "Descubre Programs", en: "Discover Programs" },
  },
  languages: {
    sk: {
      slug: "najskor-plan-alebo-realita",
      title: "Najskôr plán alebo realita?",
      summary:
        "Máme tendenciu veci preplánovať. Čo je v tejto chvíli najdôležitejšie, čo ešte nevieme?",
      body: `
<p>V poslednom čase som mala možnosť pozorovať jeden zaujímavý vzorec. Zvonku sa, samozrejme, rozpoznáva ľahšie ako zvnútra, hoci aj ja sama doň občas skĺznem.</p>
<p><strong>Máme tendenciu veci preplánovať.</strong></p>
<p>Nemyslím tým meniť plány. Myslím plánovať všetko do najmenších detailov, akoby sme sa tým snažili znížiť neistotu predtým, než svoj nápad konfrontujeme s realitou. Dôvodov, prečo odkladáme stretnutie s realitou, môže byť veľa. Výsledok je však často rovnaký; namiesto overovania pokračujeme v plánovaní.</p>
<p>A tak plánujeme. A plánujeme. Takáto príprava môže byť skvelým tréningom premýšľania o komplexite.</p>
<p>Problém nastane, keď si detailnosť pomýlime so znižovaním neistoty. Môžeme mať prepracovanejší plán, ale informácie, na ktorých stojí, nemusia byť o nič lepšie. Ak celý systém postavíme na množstve neoverených predpokladov, neistota nezmizne. Iba ju schováme do plánu.</p>
<p>Predstavme si napríklad, že vytvoríme program prepájajúci firmy so startupmi. Spustíme ho a firmy sa nezapájajú. Čo sme sa vlastne dozvedeli?</p>
<ul>
<li>Že firmy nemajú záujem spolupracovať so startupmi?</li>
<li>Alebo sme oslovili nesprávnych ľudí?</li>
<li>Nevedeli pomenovať vhodný challenge?</li>
<li>Nerozumeli tomu, čo od nich program vyžaduje? Bol vstup príliš náročný? Nevideli dostatočnú hodnotu?</li>
<li>Prišla ponuka v nesprávnom čase?</li>
<li>Alebo sme ju jednoducho zle komunikovali?</li>
</ul>
<p>Jeden výsledok. Množstvo možných vysvetlení.</p>
<p>Ak sme všetky tieto predpoklady vložili do jedného veľkého riešenia, je oveľa ťažšie rozlíšiť, ktorý z nich bol nesprávny. A ani pri úspechu nemusí byť jasné, čo bolo rozhodujúce.</p>
<p>Problémom teda nie je iba riziko neúspechu. Problémom je nízka kvalita učenia.</p>
<p>Preto mi v prostredí s vysokou mierou neistoty dáva väčší zmysel nepýtať sa hneď: Ako má vyzerať celý proces? Ale skôr: Čo je v tejto chvíli najdôležitejšie, čo ešte nevieme? A aký je najjednoduchší spôsob, ako to zistiť?</p>
<p>Hodnota ďalšieho kroku totiž nie je len v tom, či uspeje, ale aj v tom, koľko relevantnej informácie nám prinesie pre ďalšie rozhodnutie.</p>
<p>Namiesto snahy navrhnúť správne riešenie na prvýkrát tak vytvárame sériu menších rozhodnutí, pri ktorých každé ďalšie stojí na o niečo lepších informáciách.</p>
<p>Tento spôsob uvažovania dobre poznáme zo startupového prostredia. Rovnako dôležitý je však pri navrhovaní inovačných programov, služieb, verejných iniciatív či nových foriem spolupráce, kde môže byť miera neistoty ešte vyššia.</p>
<p>Preto najskôr nehľadám dokonalý proces.</p>
<p>Hľadám prvý krok, ktorý nám prinesie užitočnú informáciu pre ďalšie rozhodnutie.</p>
<p>Keď už vieme, čo funguje, môžeme cestu systematizovať, zlepšovať a postupne z nej vytvoriť opakovateľný proces.</p>
<p>Poradie je podľa mňa dôležité:</p>
<p><strong>Najskôr overiť. Potom systematizovať. A až potom optimalizovať.</strong></p>
<p>Možno teda nejde o to plánovať menej. Ale vedieť rozlíšiť, kedy potrebujeme lepší plán a kedy potrebujeme lepšiu informáciu z reality. 🤔</p>
`,
    },
    en: {
      slug: "plan-first-or-reality-first",
      title: "Plan first or reality first?",
      summary: "We tend to over-plan. What is the most important thing we don’t yet know?",
      seo: {
        title: "Plan first or reality first? Avoid over-planning · Amawa Lab",
        description:
          "We tend to over-plan. What is the most important thing we don’t yet know?",
      },
      body: `
<p>Lately I have had the chance to observe an interesting pattern. It is, of course, easier to spot from the outside than from within, although I slip into it myself from time to time.</p>
<p><strong>We tend to over-plan.</strong></p>
<p>I don't mean changing plans. I mean planning everything down to the smallest detail, as if that could reduce uncertainty before we confront our idea with reality. There can be many reasons why we put off meeting reality. But the result is often the same: instead of testing, we carry on planning.</p>
<p>So we plan. And we plan. This kind of preparation can be great training in thinking about complexity.</p>
<p>The problem starts when we mistake detail for reduced uncertainty. We may have a more elaborate plan, but the information it rests on may be no better. If we build the whole system on a pile of untested assumptions, the uncertainty does not go away. We just hide it inside the plan.</p>
<p>Imagine, for example, that we create a programme that connects companies with startups. We launch it and the companies don't take part. What have we actually learned?</p>
<ul>
<li>That companies are not interested in working with startups?</li>
<li>Or that we approached the wrong people?</li>
<li>That they couldn't name a suitable challenge?</li>
<li>That they didn't understand what the programme required of them? Was the barrier to entry too high? Did they not see enough value?</li>
<li>Did the offer arrive at the wrong time?</li>
<li>Or did we simply communicate it badly?</li>
</ul>
<p>One result. Many possible explanations.</p>
<p>If we put all these assumptions into one big solution, it is much harder to tell which of them was wrong. And even when it succeeds, it may not be clear what made the difference.</p>
<p>So the problem is not only the risk of failure. The problem is the low quality of learning.</p>
<p>That is why, in an environment of high uncertainty, it makes more sense to me not to ask straight away: what should the whole process look like? But rather: what is the most important thing we don't yet know right now? And what is the simplest way to find out?</p>
<p>The value of the next step lies not only in whether it succeeds, but also in how much relevant information it brings us for the next decision.</p>
<p>Instead of trying to design the right solution on the first attempt, we create a series of smaller decisions, each one resting on slightly better information.</p>
<p>We know this way of thinking well from the startup world. But it is just as important when designing innovation programmes, services, public initiatives or new forms of collaboration, where the level of uncertainty can be even higher.</p>
<p>So first of all, I don't look for the perfect process.</p>
<p>I look for the first step that will give us useful information for the next decision.</p>
<p>Once we know what works, we can systematise the path, improve it and gradually turn it into a repeatable process.</p>
<p>I think the order matters:</p>
<p><strong>First verify. Then systematise. And only then optimise.</strong></p>
<p>Perhaps, then, it is not about planning less. It is about being able to tell when we need a better plan and when we need better information from reality. 🤔</p>
`,
    },
  },
};
