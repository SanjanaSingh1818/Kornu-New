import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Bildgalleri | Vår körskola, bilar och halkbana | Kornu",
  description:
    "Se bilder från vår trafikskola i Stockholm – Tesla-övningsbilar, halkbanan, teoriklassrum och glada elever som klarat provet.",
  openGraph: {
    title: "Bildgalleri | Kornu Trafikskola",
    description: "Utforska vår moderna trafikskola.",
  },
};

const images = [
  {
    src: "/kornu.webp",
    alt: "Tesla Model 3 övningsbil parkerad på Sveavägen",
    caption: "Vår Tesla Model 3 med ÖVNINGSKÖR-skylt",
    category: "Bilar",
  },
  {
    src: "/kornu.webp",
    alt: "Lärare som undervisar elev inne i bilen",
    caption: "Stefan ger lugn och tydlig feedback under lektionen",
    category: "Lektioner",
  },
  {
    src: "/kornu.webp",
    alt: "Bil i vattenplask på halkbana – Risk 2",
    caption: "Praktisk nödbromskörning på Gillingebanan",
    category: "Risk 2",
  },
  {
    src: "/kornu.webp",
    alt: "Elever i teoriklassrum med vägskyltar på skärm",
    caption: "Vårt moderna teoriklassrum för Riskettan och teorigenomgång",
    category: "Teori",
  },
  {
    src: "/kornu.webp",
    alt: "Glada elever som klarat körkortsprovet",
    caption: "Stolta elever precis efter godkänt körprov!",
    category: "Elever",
  },
  {
    src: "/kornu.webp",
    alt: "Vit Tesla Model 3 övningsbil ute på gatan",
    caption: "En av våra elbilar redo för körlektion",
    category: "Bilar",
  },
  {
    src: "/kornu.webp",
    alt: "Svenska vägmärken för teoriutbildning",
    caption: "Lär dig alla vägmärken – klarar teorin lättare!",
    category: "Teori",
  },
  {
    src: "/kornu.webp",
    alt: "Bil med lysande strålkastare på kväll",
    caption: "Nattövningskörning tränar synförmåga och reaktion",
    category: "Lektioner",
  },
  {
    src: "/kornu.webp",
    alt: "Flygfoto av rondell med bilar",
    caption: "Övning i komplexa trafikmiljöer – rondeller, korsningar",
    category: "Trafik",
  },
  {
    src: "/kornu.webp",
    alt: "Övningsbil i sommarljus",
    caption: "Sommarlektioner med lång dagsljustid",
    category: "Bilar",
  },
  {
    src: "/kornu.webp",
    alt: "Karin hjälper elev i bilen",
    caption: "Karin är specialiserad på elbil och automat",
    category: "Lektioner",
  },
  {
    src: "/kornu.webp",
    alt: "Handledarutbildning i gruppformat",
    caption: "Handledarutbildning – elev och handledare tillsammans",
    category: "Teori",
  },
];

const categories = ["Alla", ...Array.from(new Set(images.map((i) => i.category)))];

export default function GalleryPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Navbar />

      <section className="relative pt-32 pb-12 bg-gradient-to-b from-[#e6f4f1] via-slate-50 to-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            Bildgalleri
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-[#004d3d] tracking-tight">
            Välkommen in i vår trafikskola
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mt-3 font-medium">
            Bilder från våra lektioner, bilar, teoriklassrum, halkbana och elever som klarat provet. Klicka för att förstora.
          </p>

          {/* Stats strip */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { label: "Aktiva skolbilar", value: "12" },
              { label: "Nöjda elever", value: "4 000+" },
              { label: "Klarat provet", value: "89%" },
              { label: "Omdöme Google", value: "4.9 ⭐" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-3 text-center min-w-[110px]">
                <p className="text-xl font-black text-[#004d3d]">{s.value}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Gallery images={images} />
      </section>

      <Footer />
    </div>
  );
}
