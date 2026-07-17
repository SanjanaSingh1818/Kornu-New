export interface ServiceContent {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  price: number;
  duration: string;
  heroImage: string;
  shortIntro: string;
  longDescription: string;
  bullets: string[];
  prerequisites: string[];
  targetAudience: string[];
  faq: { q: string; a: string }[];
}

export const services: ServiceContent[] = [
  {
    slug: "b-korkort-manuell",
    title: "B-Körkort Manuell Växellåda",
    seoTitle: "B-Körkort för Manuell Bil i Stockholm | Kornu Trafikskola",
    seoDescription:
      "Ta ditt B-körkort med manuell växellåda hos Kornu Trafikskola i Stockholm. Personliga körlektioner, teori och hög godkännandegrad. Boka idag!",
    price: 8400,
    duration: "Flexibel upplärningstid, oftast 6-10 veckor",
    heroImage: "/images/instructor-teaching.jpg",
    shortIntro:
      "Komplett utbildning för personbil med manuell växellåda. Vi vägleder dig från första körlektionen ända upp till godkänt förarprov.",
    longDescription:
      "Vår manuella B-körkortsutbildning är utformad för dig som vill ha full kontroll över bilen och maximal flexibilitet i framtiden – ett manuellt körkort gäller nämligen även för automatbilar. Vi använder moderna, miljövänliga och lättkörda bilar. Våra certifierade trafiklärare arbetar evidensbaserat och utgår alltid från din inlärningstakt.",
    bullets: [
      "8 st körlektioner à 40 minuter",
      "Digitalt teorimaterial och obegränsade teoriprov",
      "Personlig utbildningsplan och löpande feedback",
      "Lån av skolbil vid Trafikverkets uppkörning (ingår i paketet)",
      "Möjlighet att kombinera med Riskettan & Risktvåan",
    ],
    prerequisites: [
      "Giltigt körkortstillstånd från Transportstyrelsen",
      "Genomfört syntest",
      "Fyllt 18 år",
    ],
    targetAudience: [
      "Dig som vill ha full flexibilitet att köra alla typer av personbilar",
      "Dig som uppskattar strukturerad upplärning med steg-för-steg övning",
    ],
    faq: [
      {
        q: "Vad är skillnaden mellan manuell och automat?",
        a: "Med ett manuellt körkort får du även köra automatväxlade bilar. Om du däremot väljer enbart automat får du inte köra manuella bilar. Manuellt körkort ger alltså störst frihet.",
      },
      {
        q: "Hur många körlektioner behöver jag?",
        a: "I genomsnitt behöver en nybörjare mellan 10 och 20 lektioner beroende på tidigare erfarenhet. Vårt paket innehåller 8 lektioner och du kan enkelt lägga till fler.",
      },
    ],
  },
  {
    slug: "b-korkort-automat",
    title: "B-Körkort Automatväxlad (Tesla)",
    seoTitle: "B-Körkort Automat (Elbil) i Stockholm | Kör Tesla | Kornu",
    seoDescription:
      "Ta körkort på automatväxlad Tesla Model 3 hos Kornu. Lugna, moderna elbilar med snabb acceleration och hög säkerhet. Boka din körkortsutbildning idag!",
    price: 8400,
    duration: "Flexibel upplärningstid",
    heroImage: "/images/hero-driving-school.jpg",
    shortIntro:
      "Allt fler väljer att ta körkort på automatväxlad elbil. Hos oss kör du i splitter nya Tesla Model 3 – perfekt för dig som värdesätter komfort och hållbarhet.",
    longDescription:
      "Vår automatutbildning genomförs i moderna Tesla Model 3. Du slipper hantera koppling och växelspak, vilket gör att du snabbare kan fokusera på trafikmedvetenhet, hastighet och placering. Våra lärare är specialutbildade på elbilens unika egenskaper, som regenerativ bromsning och omedelbar acceleration.",
    bullets: [
      "8 st körlektioner i Tesla Model 3",
      "Digital teoriplattform med obegränsade prov",
      "Lär dig köra säkert med regenerativ bromsning",
      "Lån av bil vid uppkörning",
      "Rabatt vid tillägg av Risk 1 och Risk 2",
    ],
    prerequisites: [
      "Körkortstillstånd",
      "Syntest",
      "Fyllt 18 år",
    ],
    targetAudience: [
      "Dig som främst tänker köra elbil eller hybrid i framtiden",
      "Dig som vill ha en stressfri upplärning utan växling",
    ],
    faq: [
      {
        q: "Kan jag köra manuella bilar efteråt?",
        a: "Nej, ett automatkörkort begränsar dig till automatväxlade fordon. Du kan i efterhand komplettera med ett särskilt manuellprov om du skulle ångra dig.",
      },
      {
        q: "Är det lättare att lära sig på automat?",
        a: "Många elever upplever att det är lättare eftersom du inte behöver växla. Detta gör att du kan lägga mer fokus på din omvärldsbevakning och körställning.",
      },
    ],
  },
  {
    slug: "riskettan",
    title: "Riskettan – Del 1 (Alkohol, Droger & Trötthet)",
    seoTitle: "Riskettan i Stockholm | Obligatorisk riskutbildning del 1 | Kornu",
    seoDescription:
      "Boka Riskettan (Risk 1) hos Kornu Trafikskola. Godkänd av Transportstyrelsen, 3.5 timmar, fika ingår. Giltig i 5 år.",
    price: 850,
    duration: "3,5 timmar (teoretisk)",
    heroImage: "/images/theory-classroom.jpg",
    shortIntro:
      "Den första obligatoriska riskutbildningen fokuserar på alkohol, droger, trötthet och andra mänskliga faktorer som påverkar din körsäkerhet.",
    longDescription:
      "Riskettan är ett krav från Transportstyrelsen och måste vara genomförd innan du kan boka dina kunskapsprov och körprov. Under våra 3.5 timmar går vi igenom vetenskapen bakom nedsatt reaktionsförmåga, grupptryck och riskfyllda situationer. Vi använder verkliga case, film och interaktiva diskussioner för att göra utbildningen engagerande.",
    bullets: [
      "Giltig i 5 år från genomförd kurs",
      "Digital rapportering till Transportstyrelsen",
      "Kaffe, te och smörgås ingår",
      "Erfarna och certifierade lärare",
      "Kurstillfällen varje vecka",
    ],
    prerequisites: [
      "Du behöver inte ha körkortstillstånd för att gå Riskettan.",
    ],
    targetAudience: [
      "Alla som planerar att ta B-körkort",
      "Elever som behöver friska upp sina riskkunskaper",
    ],
    faq: [
      {
        q: "Hur lång tid är Riskettan giltig?",
        a: "Den är giltig i 5 år. Om du inte tar körkort inom den tiden måste du gå om kursen.",
      },
      {
        q: "Rapporterar ni till Transportstyrelsen?",
        a: "Ja, vi rapporterar digitalt samma dag så du kan se kursen i din profil på Transportstyrelsens hemsida oftast inom 24 timmar.",
      },
    ],
  },
  {
    slug: "risktvaan",
    title: "Risktvåan – Del 2 (Halkbana)",
    seoTitle: "Risktvåan Halkbana i Stockholm | Risk 2 | Kornu Trafikskola",
    seoDescription:
      "Boka Risktvåan (del 2) på Gillingebanan. Lär dig bromsa, styra och undvika sladd på halt väglag. Godkänd av Transportstyrelsen.",
    price: 2200,
    duration: "4,5 timmar (praktik)",
    heroImage: "/images/halkbana-risk2.jpg",
    shortIntro:
      "Praktisk halkkörning på säker bana. Du får öva på kraftig inbromsning, undanmanövrer och sladdkontroll under trygga förhållanden.",
    longDescription:
      "Risktvåan (Risk 2) är den praktiska delen av den obligatoriska riskutbildningen. Vi genomför den på Gillingebanan strax utanför Stockholm. Under 4.5 timmar får du själv bakom ratten uppleva hur det känns att köra på mycket halt underlag – och hur du korrekt agerar när bilen sladdar eller du behöver göra en nödbromsning.",
    bullets: [
      "Praktisk övning på riktig halkbana",
      "Körning i vår skolbil (ingår i priset)",
      "Erfaren instruktionstekniker",
      "Digital rapportering till Transportstyrelsen",
      "Giltig i 5 år",
    ],
    prerequisites: [
      "Körkortstillstånd är rekommenderat men inget formellt krav.",
    ],
    targetAudience: [
      "Elever som ska ta B-körkort",
      "Förare som vill fräscha upp sina vinterkunskaper",
    ],
    faq: [
      {
        q: "Behöver jag kunna köra bil innan?",
        a: "Du bör ha grundläggande körvana. Om du är osäker kan du prata med oss så hjälper vi dig bedöma din nivå.",
      },
      {
        q: "Ingår bil?",
        a: "Ja, du kör någon av våra särskilt utrustade skolbilar.",
      },
    ],
  },
  {
    slug: "handledarutbildning",
    title: "Handledarutbildning (Introduktionsutbildning)",
    seoTitle: "Handledarutbildning i Stockholm | Introduktionsutbildning | Kornu",
    seoDescription:
      "Gå handledarutbildning hos Kornu. För både elev och handledare som vill övningsköra privat. Pris: 450 kr per person, fika ingår.",
    price: 450,
    duration: "3 timmar",
    heroImage: "/images/theory-classroom.jpg",
    shortIntro:
      "Obligatorisk kurs om du ska övningsköra privat med en handledare. Både elev och handledare måste gå kursen.",
    longDescription:
      "Handledarutbildningen (tidigare introduktionsutbildning) är ett krav från Transportstyrelsen för att få övningsköra privat. Kursen lär dig som handledare och elev att på ett säkert och strukturerat sätt planera privat övningskörning, hur ni ger konstruktiv feedback och vilka regler som gäller vid privat övningskörning.",
    bullets: [
      "Giltig i 5 år",
      "Fika och kursmaterial ingår",
      "Digital rapportering till Transportstyrelsen",
      "Kurs på kvällstid och helger",
      "Både elev och handledare måste delta",
    ],
    prerequisites: [
      "Handledaren måste ha haft körkort i minst 5 år",
      "Handledaren ska vara minst 24 år gammal",
    ],
    targetAudience: [
      "Föräldrar eller vänner som ska handleda en elev",
      "Elever som vill komplettera skolans lektioner med privat övning",
    ],
    faq: [
      {
        q: "Måste både elev och handledare gå samma kurstillfälle?",
        a: "Nej, ni kan gå vid skilda tillfällen om det passar bättre. Båda behöver dock ett giltigt intyg.",
      },
      {
        q: "Vad kostar det?",
        a: "450 kr per person, vilket inkluderar fika och digitalt kursintyg.",
      },
    ],
  },
  {
    slug: "intensivkurs",
    title: "Intensivpaket 10 Dagar",
    seoTitle: "Intensivkurs Körkort i Stockholm | 10 dagar | Kornu Trafikskola",
    seoDescription:
      "Ta körkort på bara 10 dagar med vårt intensivpaket. 16 körlektioner, Riskettan, Risktvåan, teoripaket och uppkörning. Boka nu!",
    price: 18500,
    duration: "10 intensiva dagar",
    heroImage: "/images/instructor-teaching.jpg",
    shortIntro:
      "För dig som vill ta körkort snabbt. Vi paketerar alla steg – teori, riskutbildningar, körlektioner och prov – i ett tidsbestämt intensivupplägg.",
    longDescription:
      "Vårt mest populära paket för dig som vill ta körkort snabbt, exempelvis under en semester eller vid ett studieuppehåll. Under loppet av 10 heldagar varvar du teori med körning på varierande vägar – från stadskörning i centrala Stockholm till landsväg och motorväg. Vi garanterar att du får alla nödvändiga moment och kontinuerlig uppföljning.",
    bullets: [
      "16 st körlektioner á 40 minuter",
      "Riskettan och Risktvåan (halkbana) ingår",
      "Komplett digitalt teoripaket med prov",
      "Prioriterad bokning av kunskapsprov",
      "Lån av bil till uppkörning",
    ],
    prerequisites: [
      "Giltigt körkortstillstånd",
      "Genomförd synundersökning",
    ],
    targetAudience: [
      "Dig som vill ta körkort under en kort period",
      "Dig som har begränsat med tid men är beredd att satsa fullt ut",
    ],
    faq: [
      {
        q: "Hinner man verkligen på 10 dagar?",
        a: "Ja, men det kräver att du studerar teorin parallellt och är beredd att satsa. De allra flesta av våra intensivstuderande klarar det på första försöket.",
      },
      {
        q: "Kan jag boka uppehåll?",
        a: "Schema är fast men vi kan vid särskilda skeden anpassa efter förfrågan.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
