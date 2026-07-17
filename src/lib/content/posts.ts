export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  date: string;
  author: string;
  readingTime: string;
  coverImage: string;
  category: string;
  content: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "5-tips-for-att-lyckas-pa-uppkorningen",
    title: "5 tips för att lyckas på uppkörningen på första försöket",
    seoTitle: "5 tips för att klara uppkörningen på första försöket | Kornu Blogg",
    seoDescription:
      "Öka dina chanser att klara förarprovet med våra 5 beprövade tips från erfarna trafiklärare. Förbered dig mentalt och praktiskt inför uppkörningen.",
    excerpt:
      "Att göra uppkörningen är nervöst för de flesta. Men med rätt förberedelse och inställning ökar du chanserna markant att klara det på första försöket.",
    date: "2025-10-12",
    author: "Stefan Bergman",
    readingTime: "4 min",
    coverImage: "/images/hero-driving-school.jpg",
    category: "Tips",
    content: [
      "Uppkörningen behöver inte vara en mardröm. Vår mångåriga erfarenhet säger att det i första hand handlar om förberedelse och mental inställning. Här är våra fem viktigaste tips.",
      "1. **Känn bilen.** Se till att du kört tillräckligt många lektioner i just den bil du ska köra upp i. Koppling, bromsar och sikt skiljer sig mellan bilar. Att vara bekant ger trygghet.",
      "2. **Tänk högt.** Förarprövaren vill veta att du är medveten om din omgivning. Att använda tydlig inre kontroll med speglar och SÖS (Speglar, Över axeln, Signal) visar på systematiskt förarbeteende.",
      "3. **Säkra dina högerregler.** Mer än varannan elev missar någon gång väjningsplikt under sin uppkörning. Repetera högerregeln och skyltarna ordentligt innan provet.",
      "4. **Håll hastigheten.** Det är lätt att köra för fort av nervositet. Träna på att hålla jämn hastighet och håll avstånd till framförvarande.",
      "5. **Var utvilad.** Se till att sova ordentligt natten innan och ät en bra frukost. Hjärnan presterar helt enkelt bättre när den är utvilad.",
      "Om du följer dessa grundläggande tips har du mycket goda chanser. Kom ihåg: förarprovet är inte till för att lura dig – det är en säkerhetskontroll. Lycka till!",
    ],
  },
  {
    slug: "riskettan-och-risktvaan-vad-galler",
    title: "Riskettan och Risktvåan: Vad gäller egentligen?",
    seoTitle: "Riskettan och Risktvåan – allt du behöver veta | Kornu Blogg",
    seoDescription:
      "Allt om de obligatoriska riskutbildningarna Risk 1 och Risk 2. Hur länge de gäller, vad de kostar, och när du bör boka dem.",
    excerpt:
      "Innan du får göra förarprovet måste du ha genomfört både Riskettan och Risktvåan. Här reder vi ut vad som gäller.",
    date: "2025-09-28",
    author: "Elena Nilsson",
    readingTime: "5 min",
    coverImage: "/images/halkbana-risk2.jpg",
    category: "Regler",
    content: [
      "Alla som tar B-körkort i Sverige måste genomföra två obligatoriska riskutbildningar: Riskettan (del 1) och Risktvåan (del 2). Båda är giltiga i fem år.",
      "**Riskettan (del 1)** är en teoretisk utbildning på ca 3,5 timmar. Den handlar om alkohol, droger, trötthet och andra mänskliga faktorer som påverkar trafiksäkerheten. Du behöver inte ha något körkortstillstånd för att gå kursen.",
      "**Risktvåan (del 2)** är en praktisk övning på halkbana som tar ca 4,5 timmar. Du får bakom ratten uppleva hur bilen beter sig på halt underlag, hur du gör en nödbromsning och hur du undviker sladd.",
      "Efter godkänd kurs rapporterar vi direkt till Transportstyrelsen. När båda delarna är registrerade kan du boka dina kunskapsprov och körprov.",
      "Hos Kornu kan du boka båda kurserna separat eller som en del av våra paket. Vi har kurstillfällen varje vecka.",
    ],
  },
  {
    slug: "elbilar-och-korkort-darfor-ar-det-framtiden",
    title: "Varför elbilar är framtiden för körkortsutbildning",
    seoTitle: "Därför är elbil framtiden för körkortsutbildning | Kornu",
    seoDescription:
      "Allt fler svenska trafikskolor går över till elbilar. Läs varför vi på Kornu valt Tesla Model 3 som vår primära utbildningsbil.",
    excerpt:
      "Elbilar som Tesla Model 3 är inte bara bättre för miljön – de är också bättre verktyg för att lära sig köra säkert.",
    date: "2025-08-15",
    author: "Karin Lindqvist",
    readingTime: "3 min",
    coverImage: "/images/instructor-teaching.jpg",
    category: "Elbil",
    content: [
      "När vi skulle förnya vår fordonsflotta 2023 valde vi att helt gå över till Tesla Model 3. Beslutet grundades i pedagogiska, miljömässiga och ekonomiska skäl.",
      "Den direkta accelerationen och de känsliga bromsarna lär eleverna att finjustera sin kontroll från första stund. Bilen har också en otrolig viktfördelning som ger bra stabilitet – perfekt vid nybörjarkörning.",
      "För elever som kommer att köra elbil i framtiden är dessutom inlärningen direkt överförbar. Eftersom över 40% av alla nya bilar i Sverige är laddbara idag känner vi att vi gör eleverna en stor tjänst genom att låta dem lära sig på elbil.",
      "Visst tar vi fortfarande elever som vill lära sig manuell växellåda, men mer än 70% av våra elever väljer i dag att köra upp på automat.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}
