"use client";
import React, { useState, useCallback } from "react";
import Image from "next/image";
import { CheckCircle2, XCircle, RotateCcw, Trophy, ChevronRight, BookOpen, Filter } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  image?: string;
  category: string;
}

const ALL_QUESTIONS: Question[] = [
  // ── VÄGMÄRKEN ──
  { id:1, category:"Vägmärken", question:"Vad innebär ett rött runt märke med en vit horisontell balk?", options:["Stopp","Förbud mot all trafik","Förbud att stanna","Motorväg slutar"], correct:0, explanation:"Det röda runda märket med vit balk betyder STOPP – du måste stanna helt oavsett om korsningen är fri." },
  { id:2, category:"Vägmärken", question:"Vad innebär ett blått runt märke med en vit pil som pekar uppåt?", options:["Motorväg","Påbjuden köriktning – rakt fram","Rekommenderad hastighet","Enkelriktat"], correct:1, explanation:"Blåa runda märken är påbuds­märken. Vit pil uppåt = påbjuden färdriktning rakt fram." },
  { id:3, category:"Vägmärken", question:"Vilket märke anger att du har väjningsplikt?", options:["Röd cirkel","Gul romb","Vit triangel med röd kant och rött kryss","Vit triangel med röd kant"], correct:3, explanation:"Den vita triangeln med röd kant (spets neråt) är väjnings­plikts­märket." },
  { id:4, category:"Vägmärken", question:"Vad innebär den gula rombformade skylten?", options:["Väjningsplikt","Farlig kurva","Huvudled – du har företräde","Stopp"], correct:2, explanation:"Den gula romben anger att du befinner dig på huvudled och har företräde framför korsande trafik." },
  { id:5, category:"Vägmärken", question:"Andreaskorset (X-formad skylt) sätts upp vid:", options:["Bro","Järnvägskorsning utan bommar","Skola","Cirkulationsplats"], correct:1, explanation:"Andreaskorset varnar för järnvägskorsning utan bommar – tågtrafik har alltid företräde." },
  { id:6, category:"Vägmärken", question:"Vad innebär ett blått fyrkantigt märke med 'P' och pilar?", options:["Parkering förbjuden","Tillåten parkerings­riktning","Busshållplats","Stopplats"], correct:1, explanation:"Det blå P-märket med pilar anger var och i vilken riktning parkering är tillåten." },
  { id:7, category:"Vägmärken", question:"Vilket märke varnar för barn?", options:["Rött runt märke med barn","Gult triangelärt märke med springande barn","Blå skylt med lekande barn","Gult rombformigt märke"], correct:1, explanation:"Det gula varnings­märket (triangel) med springande barn varnar för att barn kan befinna sig på vägen." },
  { id:8, category:"Vägmärken", question:"Vad innebär en blå skylt med en vit buss?", options:["Busshållplats","Bussfil","Buss förbjuden","Snabbuss"], correct:0, explanation:"Blå skylt med vit buss markerar en busshållplats där du inte får stanna." },
  // ── VÄGMARKERINGAR ──
  { id:9, category:"Vägmarkeringar", question:"Vad innebär en heldragen vit mittlinje?", options:["Omkörning är tillåten","Omkörning är förbjuden","Cykelbana","Mitträcke"], correct:1, explanation:"En heldragen vit mittlinje förbjuder körning om. Du får inte korsa linjen." },
  { id:10, category:"Vägmarkeringar", question:"Vad innebär gula heldragnen linjer längs vägkanten?", options:["Stoppförbud","Parkeringsförbud","Cykelbana","Gångbana"], correct:1, explanation:"Gula heldragna linjer längs kanten markerar parkeringsförbud." },
  { id:11, category:"Vägmarkeringar", question:"Vad symboliserar vita trianglar i körfältet riktade mot dig?", options:["Ät en smörgås","Väjningsplikt","Stopp","Vändning tillåten"], correct:1, explanation:"Vita trianglar (hajtänder) i vägbanan signalerar väjningsplikt." },
  { id:12, category:"Vägmarkeringar", question:"Zebra-ränder på vägbanan betyder:", options:["Busshållplats","Cykelbana","Övergångsställe för fotgängare","Stopplinje"], correct:2, explanation:"Zebraränder markerar ett övergångsställe. Du har väjningsplikt mot fotgängare som är på eller ska kliva ut på stället." },
  // ── TRAFIKREGLER ──
  { id:13, category:"Trafikregler", question:"I en okontrollerad korsning – vem har företräde?", options:["Den som kör fortast","Fordon från vänster","Fordon från höger","Den som kom dit först"], correct:2, explanation:"Högerregeln: fordon från höger har alltid företräde om inget annat anges." },
  { id:14, category:"Trafikregler", question:"Hur länge är det tillåtet att stanna vid ett rött ljus i en cirkulationsplats?", options:["30 sek","Tills det blir grönt","5 min","Det finns inga rödljus i cirkulationsplatser"], correct:3, explanation:"Cirkulationsplatser har normalt inga trafikljus. De regleras av väjningsplikt mot trafik i cirkeln." },
  { id:15, category:"Trafikregler", question:"Du vill svänga vänster i en korsning. Vem har du väjningsplikt mot?", options:["Ingen","Mötande trafik och cyklister","Bara fotgängare","Bara motorcyklister"], correct:1, explanation:"Vid vänstersvängning har du väjningsplikt mot all mötande trafik och cyklister som korsar din väg." },
  { id:16, category:"Trafikregler", question:"Vad gäller vid ett övergångsställe utan trafikljus?", options:["Fotgängare väjer för bilar","Du har väjningsplikt mot fotgängare på stället","Du svänger fritt","Ingen regel"], correct:1, explanation:"Lag: Du har väjningsplikt mot fotgängare som befinner sig på övergångsstället eller är på väg ut på det." },
  { id:17, category:"Trafikregler", question:"Vad är det minsta tillåtna följeavståndet?", options:["5 meter","Minst 2 sekunders avstånd i tid","1 bilslängd","Inga regler"], correct:1, explanation:"Det finns ingen exakt metersiffra i lag men NTF rekommenderar minst 2–3 sekunders tidslucka för att hinna bromsa." },
  { id:18, category:"Trafikregler", question:"Hur ska du placera din bil när du parkerar på en gata utan mittlinje?", options:["Mitt på vägen","Så nära höger kant som möjligt","Vänster sida","Spelar ingen roll"], correct:1, explanation:"Du ska parkera så nära höger vägkant som möjligt utan att hindra trafiken." },
  { id:19, category:"Trafikregler", question:"Vad innebär 'defensiv körning'?", options:["Köra fort","Förutse risker och anpassa körningen","Använda mobiltelefon","Köra utan bälte"], correct:1, explanation:"Defensiv körning innebär att förutse faror, hålla säkerhetsavstånd och aldrig ta risker." },
  { id:20, category:"Trafikregler", question:"Vilken sida av vägen ska du köra på i Sverige?", options:["Vänster","Höger","Mitten","Valfritt"], correct:1, explanation:"I Sverige gäller högertrafik sedan 1967. Du kör alltid på höger sida av vägen." },
  // ── HASTIGHET ──
  { id:21, category:"Hastighet & Säkerhet", question:"Vad är hastighetsgränsen på motorväg i Sverige om ingen annan skylt finns?", options:["90 km/h","110 km/h","120 km/h","130 km/h"], correct:2, explanation:"Standardgränsen på motorväg i Sverige är 120 km/h om ingen annan skylt anger något annat." },
  { id:22, category:"Hastighet & Säkerhet", question:"Hur ökar bromssträckan om du dubblar hastigheten?", options:["Dubbelt","Tre gånger","Fyra gånger","Lika mycket"], correct:2, explanation:"Bromssträckan ökar med kvadraten på hastigheten. Dubblad hastighet = fyra gånger längre bromssträcka." },
  { id:23, category:"Hastighet & Säkerhet", question:"Vad är den generella hastighetsgränsen utanför tättbebyggt område?", options:["70 km/h","80 km/h","90 km/h","110 km/h"], correct:2, explanation:"På landsvägar utanför tättbebyggt område gäller 90 km/h som standardhastighet." },
  { id:24, category:"Hastighet & Säkerhet", question:"Vad är hastighetsgränsen i tättbebyggt område?", options:["30 km/h","50 km/h","60 km/h","70 km/h"], correct:1, explanation:"Standardgränsen i tättbebyggt område (stad/by) är 50 km/h om ingen annan skylt anges." },
  { id:25, category:"Hastighet & Säkerhet", question:"En bil kör 50 km/h. Reaktionssträckan vid 1 sekunds reaktionstid är:", options:["10 meter","14 meter","20 meter","28 meter"], correct:1, explanation:"50 km/h = 13,9 m/s ≈ 14 meter per sekund. På 1 sekund hinner du köra ca 14 meter innan du börjar bromsa." },
  // ── ALKOHOL & DROGER ──
  { id:26, category:"Alkohol & Droger", question:"Var går promillegränsen för rattfylleri i Sverige?", options:["0,5 promille","0,2 promille","0,8 promille","1,0 promille"], correct:1, explanation:"Gränsen i Sverige är 0,2 promille. Påföljden är rattfylleri. Vid 1,0+ promille är det grovt rattfylleri." },
  { id:27, category:"Alkohol & Droger", question:"Hur länge kan en person som druckit 2 glas öl ha alkohol kvar i blodet?", options:["30 min","1 timme","3–4 timmar","8 timmar"], correct:2, explanation:"Kroppen förbrukar ca 0,1 promille per timme. 2 glas öl ger ca 0,4–0,5 promille – du kan ha alkohol kvar i 3–4 timmar." },
  { id:28, category:"Alkohol & Droger", question:"Vilka effekter har trötthet på körförmågan?", options:["Ingen påverkan","Liknar alkohol: förlångsammad reaktion och sämre omdöme","Förbättrar koncentrationen","Gör synen skarpare"], correct:1, explanation:"Forskning visar att att vara vaken i 17–19 timmar har liknande effekt på reaktionstiden som 0,5 promille alkohol." },
  { id:29, category:"Alkohol & Droger", question:"Vad är straffet för grovt rattfylleri (1,0 promille+)?", options:["Böter","Körförbud i 1 år","Fängelse och körförbud","Varning"], correct:2, explanation:"Grovt rattfylleri ger i regel fängelsestraff och körförbud i minst ett år." },
  // ── PARKERING ──
  { id:30, category:"Parkering", question:"Hur nära ett övergångsställe får du parkera?", options:["5 meter","10 meter","15 meter","20 meter"], correct:1, explanation:"Du får inte parkera inom 10 meter FÖRE ett övergångsställe. Observera – INTE efter." },
  { id:31, category:"Parkering", question:"Hur nära en korsning (hörn) är parkering förbjuden?", options:["5 meter","10 meter","15 meter","20 meter"], correct:0, explanation:"Parkering är förbjuden inom 10 meter från korsning, men du måste hålla minst 5 meters fritt avstånd vid vägkorsning i tättbebyggt." },
  { id:32, category:"Parkering", question:"Vilken färg har en parkeringsförbunds­linje på vägkanten?", options:["Vit","Röd","Gul","Blå"], correct:2, explanation:"Gula heldragna linjer längs kanten markerar parkeringsförbud." },
  { id:33, category:"Parkering", question:"Vad innebär 'stoppförbud'?", options:["Du får inte parkera","Du får inte ens stanna tillfälligt","Du får stanna för på/avstigning","Du får stanna i max 3 min"], correct:1, explanation:"Stoppförbud innebär att du inte ens tillfälligt får stanna ditt fordon på platsen." },
  // ── FORDON & UTRUSTNING ──
  { id:34, category:"Fordon & Utrustning", question:"Från och med vilket datum är dubbade vinterdäck tillåtna?", options:["1 september","1 oktober","15 oktober","1 november"], correct:1, explanation:"Dubbade vinterdäck är tillåtna i Sverige från den 1 oktober till 15 april." },
  { id:35, category:"Fordon & Utrustning", question:"Vad är det lagstadgade mönsterdjupet på vinterdäck?", options:["1,6 mm","3 mm","4 mm","5 mm"], correct:1, explanation:"Vinterdäck kräver minst 3 mm mönsterdjup för att vara godkända i Sverige." },
  { id:36, category:"Fordon & Utrustning", question:"Vad ska finnas i bilen vid en nödsituation på väg?", options:["Varningstriangel","Brandsläckare","Sjukvådskit","Allt ovanstående"], correct:3, explanation:"Alla fordon bör ha varningstriangel, brandsläckare och ett första hjälpen-kit. Varningstriangeln är krav i många länder." },
  { id:37, category:"Fordon & Utrustning", question:"Hur ofta ska en personbil genomgå kontrollbesiktning efter 4 år?", options:["Var 3:e år","Vartannat år","Varje år","Var 5:e år"], correct:1, explanation:"Personbilar besiktas vartannat år efter att de passerat 4 år (1:a besiktning vid 3 år)." },
  // ── RISKUTBILDNING ──
  { id:38, category:"Riskutbildning", question:"Hur länge är Riskettan (del 1) giltig?", options:["2 år","3 år","5 år","10 år"], correct:2, explanation:"Riskettan är giltig i 5 år från genomförd kurs. Detsamma gäller Risktvåan." },
  { id:39, category:"Riskutbildning", question:"Vad handlar Risktvåan (del 2) om?", options:["Alkohol och droger","Körning på halkbana – praktisk halkkörning","Teoriprov","Handledarkurs"], correct:1, explanation:"Risktvåan är praktisk halkkörning på bana. Du lär dig nödbromsa, styra vid sladd och köra på halt underlag." },
  { id:40, category:"Riskutbildning", question:"Kan man gå Riskettan utan att ha körkortstillstånd?", options:["Nej","Ja","Bara om man har handledare","Bara om man är 18+"], correct:1, explanation:"Riskettan kan du gå när som helst – körkortstillstånd krävs inte." },
  // ── MILJÖ ──
  { id:41, category:"Miljö & Ekonomi", question:"Vilket körsätt förbrukar mest bränsle?", options:["Jämn hastighet","Snabb acceleration och hård inbromsning","Motorbromsning","Köra i rätt växel"], correct:1, explanation:"Ryckig körning med kraftig gas och hård broms ökar bränsleförbrukningen markant." },
  { id:42, category:"Miljö & Ekonomi", question:"Vid vilken hastighet är bränsleförbrukningen generellt lägst?", options:["30–40 km/h","50–80 km/h","90–100 km/h","Så fort som möjligt"], correct:1, explanation:"Personbilar har lägst bränsleförbrukning vid ca 50–80 km/h beroende på bil och motor." },
  { id:43, category:"Miljö & Ekonomi", question:"Vad händer med avgasutsläppen om du håller motorn varm?", options:["De ökar","De minskar","Ingen skillnad","Motorn havererar"], correct:1, explanation:"En varm motor förbränner bränslet mer effektivt och ger lägre emissioner än en kall motor." },
  // ── FÖRARPROVET ──
  { id:44, category:"Förarprovet", question:"Hur många frågor ingår i det svenska teoriprovet?", options:["40","50","65","70"], correct:2, explanation:"Det svenska teoriprovet består av 65 frågor. Du behöver 52 rätt (80%) för att bli godkänd." },
  { id:45, category:"Förarprovet", question:"Hur många av 65 frågor måste du svara rätt för att klara teoriprovet?", options:["45","52","55","60"], correct:1, explanation:"Godkänt kräver minst 52 rätta svar av 65 (ca 80%)." },
  { id:46, category:"Förarprovet", question:"Hur gammal måste du vara för att ta B-körkort?", options:["16 år","17 år","18 år","19 år"], correct:2, explanation:"Du måste ha fyllt 18 år för att ta B-körkort i Sverige." },
  { id:47, category:"Förarprovet", question:"Vad menas med 'uppkörning'?", options:["Teoriprov","Det praktiska körprovet hos Trafikverket","Risktvåan","Handledarutbildning"], correct:1, explanation:"'Uppkörning' är vardagsord för det praktiska körprovet (förarprov) hos Trafikverket." },
  // ── UTRYMNING & SÄKERHET ──
  { id:48, category:"Säkerhet", question:"Var är det viktigast att kontrollera när du sätter dig i bilen?", options:["Radion","Säkerhetsbältet","Klimatanläggningen","Vindrutespolet"], correct:1, explanation:"Säkerhetsbältet är det viktigaste skyddet vid en kollision och ska alltid användas." },
  { id:49, category:"Säkerhet", question:"Vad ska du göra om du kör av vägen?", options:["Gas på direkt","Styr tillbaka snabbt med fullt ratt","Bromsa mjukt och styr gradvis tillbaka","Stanna abrupt"], correct:2, explanation:"Bromsa mjukt och styra gradvis tillbaka – ett abrupt ratt­drag kan orsaka tippning eller sladd." },
  { id:50, category:"Säkerhet", question:"Om en bil brinner – vad gör du ALDRIG?", options:["Ring 112","Hjälp passagerarna ut","Öppna motorhuven om lågorna är därifrån","Kasta vatten på elbilsbatteriet"], correct:3, explanation:"Kasta aldrig vatten på ett elektriskt fordonsbatteri (LiPo) – det kan orsaka explosioner och giftiga gaser. Ring 112 och håll avstånd." },
];

const CATEGORIES = ["Alla", ...Array.from(new Set(ALL_QUESTIONS.map(q => q.category)))];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function TheoryQuiz() {
  const [selectedCategory, setSelectedCategory] = useState("Alla");
  const [questions, setQuestions] = useState(() => shuffle(ALL_QUESTIONS).slice(0, 10));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const startQuiz = (cat: string) => {
    const pool = cat === "Alla" ? ALL_QUESTIONS : ALL_QUESTIONS.filter(q => q.category === cat);
    setQuestions(shuffle(pool).slice(0, Math.min(10, pool.length)));
    setCurrentIdx(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setDone(false);
    setSelectedCategory(cat);
  };

  const current = questions[currentIdx];

  const handleSelect = useCallback((optIdx: number) => {
    if (answered) return;
    setSelected(optIdx);
    setAnswered(true);
    if (optIdx === current.correct) setScore(s => s + 1);
  }, [answered, current]);

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) { setDone(true); return; }
    setCurrentIdx(i => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  const pct = Math.round((score / questions.length) * 100);

  if (done) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center relative z-10">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pct >= 70 ? "bg-emerald-50" : "bg-red-50"}`}>
          <Trophy className={`w-10 h-10 ${pct >= 70 ? "text-emerald-600" : "text-red-400"}`} />
        </div>
        <h3 className="text-2xl font-black text-[#004d3d]">{pct >= 70 ? "Bra jobbat! 🎉" : "Öva lite mer!"}</h3>
        <p className="text-slate-500 text-sm mt-1 font-medium">
          Du fick <span className="font-black text-[#004d3d]">{score} av {questions.length}</span> rätt ({pct}%)
        </p>
        <div className="mt-5 mb-5 w-full bg-slate-100 rounded-full h-3 max-w-sm mx-auto overflow-hidden">
          <div className={`h-full rounded-full transition-all ${pct >= 70 ? "bg-emerald-500" : "bg-red-400"}`} style={{ width: `${pct}%` }} />
        </div>
        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mb-6">
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <p className="text-emerald-600 font-black text-xl">{score}</p>
            <p className="text-[10px] text-emerald-700 font-bold uppercase">Rätt</p>
          </div>
          <div className="bg-red-50 rounded-xl p-3 border border-red-100">
            <p className="text-red-500 font-black text-xl">{questions.length - score}</p>
            <p className="text-[10px] text-red-600 font-bold uppercase">Fel</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <p className="text-slate-700 font-black text-xl">{pct}%</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Poäng</p>
          </div>
        </div>
        <p className={`text-xs font-bold mb-5 ${pct >= 80 ? "text-emerald-600" : "text-red-500"}`}>
          {pct >= 80 ? "Excellent! Teoriprovet kräver 80% (52/65)." : "Du behöver 80% för godkänt – öva på fler kategorier!"}
        </p>
        <button onClick={() => startQuiz(selectedCategory)}
          className="inline-flex items-center gap-2 bg-[#004d3d] hover:bg-[#003d31] text-white font-black px-6 py-2.5 rounded-xl text-xs shadow transition-all">
          <RotateCcw className="w-4 h-4" /> Försök igen
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 relative z-10">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="w-4 h-4 text-slate-400 shrink-0" />
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => startQuiz(cat)}
            className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border transition-all ${selectedCategory === cat
              ? "bg-[#004d3d] text-white border-transparent shadow"
              : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300"}`}
          >
            {cat}
          </button>
        ))}
        <span className="text-[10px] text-slate-400 font-medium ml-auto">{ALL_QUESTIONS.length} frågor totalt</span>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Fråga {currentIdx + 1} / {questions.length}</span>
        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">{current.category}</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div className="bg-[#004d3d] h-full rounded-full transition-all duration-500" style={{ width: `${(currentIdx / questions.length) * 100}%` }} />
      </div>

      {/* Question card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {current.image && (
          <div className="relative w-full h-40 bg-slate-100">
            <Image src={current.image} alt="Illustration" fill className="object-cover" sizes="100vw" />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-base font-extrabold text-[#004d3d] leading-snug mb-5">{current.question}</h3>
          <div className="space-y-2.5">
            {current.options.map((opt, idx) => {
              let cls = "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-slate-50";
              if (answered) {
                if (idx === current.correct) cls = "border-emerald-500 bg-emerald-50 text-emerald-800";
                else if (idx === selected) cls = "border-red-400 bg-red-50 text-red-700";
                else cls = "border-slate-200 bg-white text-slate-400";
              }
              return (
                <button key={idx} onClick={() => handleSelect(idx)} disabled={answered}
                  className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl border transition-all text-xs font-semibold ${cls} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-black shrink-0 ${
                    answered && idx === current.correct ? "border-emerald-500 bg-emerald-500 text-white"
                    : answered && idx === selected && idx !== current.correct ? "border-red-400 bg-red-400 text-white"
                    : "border-slate-300 text-slate-500"}`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {answered && idx === current.correct && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                  {answered && idx === selected && idx !== current.correct && <XCircle className="w-4 h-4 text-red-400 shrink-0" />}
                </button>
              );
            })}
          </div>
          {answered && (
            <div className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed font-medium ${selected === current.correct ? "bg-emerald-50 border-emerald-100 text-emerald-800" : "bg-amber-50 border-amber-100 text-amber-800"}`}>
              <span className="font-extrabold block mb-1">{selected === current.correct ? "✅ Rätt svar!" : "❌ Fel svar"}</span>
              {current.explanation}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="text-emerald-600">✓ {score} Rätt</span>
          <span className="text-red-400">✗ {currentIdx + (answered ? 1 : 0) - score} Fel</span>
        </div>
        {answered && (
          <button onClick={handleNext}
            className="inline-flex items-center gap-2 bg-[#004d3d] hover:bg-[#003d31] text-white font-black px-5 py-2 rounded-xl text-xs shadow transition-all">
            {currentIdx + 1 >= questions.length ? "Se Resultat" : "Nästa fråga"}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
