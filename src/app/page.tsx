"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PaymentCheckoutModal from "@/components/PaymentCheckoutModal";
import TheoryQuiz from "@/components/TheoryQuiz";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import MapEmbed from "@/components/MapEmbed";
import RoadBackground from "@/components/RoadBackground";
import { posts } from "@/lib/content/posts";
import { useT } from "@/lib/i18n";
import {
  CheckCircle2, ChevronDown, Calendar, Search, Sparkles,
  ArrowRight, FileText, ExternalLink, BookOpen
} from "lucide-react";

interface Package {
  id: string;
  name: string;
  swedishName: string;
  price: number;
  lessons: number;
  perks: string[];
  popular?: boolean;
  image: string;
}

const PACKAGES: Package[] = [
  {
    id: "bronze",
    name: "Grundpaketet",
    swedishName: "Grundpaketet",
    price: 4900,
    lessons: 5,
    perks: ["5 Körlektioner (à 40 min)", "Digitalt Teori-paket", "Körkortsboken App", "Personlig studieplan"],
    image: "/images/theory-classroom.jpg",
  },
  {
    id: "silver",
    name: "Mellanpaketet",
    swedishName: "Mellanpaketet Silver",
    price: 9800,
    lessons: 10,
    perks: ["10 Körlektioner", "Riskettan (Teori)", "Digitalt Teori-paket", "Obegränsade teoriprov", "Låna bil till prov"],
    popular: true,
    image: "/images/instructor-teaching.jpg",
  },
  {
    id: "gold",
    name: "Intensivpaket",
    swedishName: "Intensivpaket Guld",
    price: 15200,
    lessons: 15,
    perks: ["15 Körlektioner", "Riskettan & Risktvåan", "Komplett teoripaket", "Låna bil till uppkörning", "Garanterat provbokning"],
    image: "/images/halkbana-risk2.jpg",
  },
  {
    id: "platinum",
    name: "Komplettpaket",
    swedishName: "Komplettpaket Platina",
    price: 24500,
    lessons: 25,
    perks: ["25 Körlektioner", "Riskettan + Risktvåan", "Handledarutbildning ingår", "Teorigaranti (vi betalar omprov)", "Prioriterad tid"],
    image: "/images/hero-driving-school.jpg",
  },
];

export default function HomePage() {
  const t = useT();
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({ 0: true });

  const faqs = [
    { q: "Hur ansöker jag om körkortstillstånd?", a: "Ansökan görs på Transportstyrelsens e-tjänst. Klicka på knappen 'Ansök Körkortstillstånd' i hero-sektionen för direktlänk." },
    { q: "Vad är Riskettan och Risktvåan?", a: "Riskettan (del 1) är teoretisk om alkohol och trötthet. Risktvåan (del 2) är praktisk halkkörning. Båda krävs för körkortet." },
    { q: "Kan jag betala med Klarna?", a: "Ja! Swish, Kortbetalning, Klarna (dela upp räntefritt) och 14-dagars faktura erbjuds." },
    { q: "Hur lång tid tar körkort?", a: "Normalt 3–6 månader. Med intensivkurs kan du klara det på 10 dagar!" },
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQ.trim()) return;
    setSearching(true);
    setSearched(true);
    try {
      const res = await fetch("/api/bookings");
      const json = await res.json();
      if (json.success) {
        const matches = json.data.filter((b: any) =>
          b.personalNumber?.includes(searchQ) ||
          b.email?.toLowerCase().includes(searchQ.toLowerCase()) ||
          b.fullName?.toLowerCase().includes(searchQ.toLowerCase())
        );
        setUserBookings(matches);
      }
    } catch { } finally { setSearching(false); }
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans antialiased overflow-x-hidden relative">
      {/* Road SVG flowing through entire page */}
      <RoadBackground />

      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#e6f4f1] via-slate-50 to-slate-50 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.07),transparent_45%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span>{t.heroTag}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#004d3d] leading-[1.08] tracking-tight">
                {t.heroH1a} <span className="text-[#059669]">{t.heroH1b}</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">{t.heroP}</p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start text-xs pt-1">
                {[
                  { icon: "✅", label: "89% Klarade provet direkt" },
                  { icon: "🇸🇪", label: "Ansluten till STR" },
                  { icon: "⭐", label: "4.9 på Google Reviews" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-emerald-50">
                    <span>{b.icon}</span>
                    <span className="text-slate-700 font-bold">{b.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                <a href="#paket" className="bg-[#004d3d] hover:bg-[#003d31] text-white font-black px-8 py-3.5 rounded-xl shadow-md text-xs text-center transition-all active:scale-95">
                  {t.heroCta1}
                </a>
                <a
                  href="https://www.transportstyrelsen.se/sv/vagtrafik/e-tjanster-och-blanketter/blanketter-for-vagtrafik/korkort/privatperson/ansok-om-korkortstillstand-grupp-i/"
                  target="_blank" rel="noopener noreferrer"
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-3.5 rounded-xl text-xs font-bold transition-colors text-center flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
                  {t.heroCta2}
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-emerald-100 aspect-[4/3] bg-slate-100">
                <Image src="/images/hero-driving-school.jpg" alt="Kornu övningsbil Tesla Model 3 i Stockholm"
                  fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" priority />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm">
                  <span className="text-[10px] font-extrabold text-[#004d3d] uppercase tracking-wider inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Tesla Model 3
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Godkända", value: "89%" },
                  { label: "Elever", value: "4 000+" },
                  { label: "Google", value: "4.9 ⭐" },
                ].map((s) => (
                  <div key={s.label} className="bg-white p-3 rounded-2xl border border-slate-200 text-center shadow-sm">
                    <p className="text-[9px] uppercase tracking-wider text-slate-400 font-black">{s.label}</p>
                    <p className="text-base font-black text-[#004d3d] leading-tight mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick links strip */}
      <div className="bg-[#004d3d] py-4 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-white">
          <a href="https://www.transportstyrelsen.se/sv/vagtrafik/e-tjanster-och-blanketter/blanketter-for-vagtrafik/korkort/privatperson/ansok-om-korkortstillstand-grupp-i/"
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold hover:text-emerald-300 transition-colors group">
            <FileText className="w-4 h-4 text-emerald-400" />
            Ansök om Körkortstillstånd (Transportstyrelsen)
            <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
          </a>
          <span className="hidden md:block text-emerald-700">|</span>
          <a href="https://www.trafikskolaonline.se/sv/skola/kornu/elevinloggning" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold hover:text-emerald-300 transition-colors group">
            🎓 Elevlogin <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
          </a>
          <span className="hidden md:block text-emerald-700">|</span>
          <a href="https://www.trafikskolaonline.se/sv/skola/kornu/ehandel" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold hover:text-emerald-300 transition-colors group">
            🛒 E-handel <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
          </a>
        </div>
      </div>

      {/* ── GLASS PACKAGE CARDS ── */}
      <section id="paket" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">{t.packagesTag}</span>
          <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">{t.packagesH2}</h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">{t.packagesP}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col ${pkg.popular ? "ring-2 ring-[#004d3d]/30 shadow-[#004d3d]/10" : ""}`}
              style={{ minHeight: 280 }}
              onClick={() => { setSelectedPackage(pkg); setIsCheckoutOpen(true); }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <Image src={pkg.image} alt={pkg.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#004d3d]/95 via-[#004d3d]/55 to-transparent" />
              </div>

              {pkg.popular && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm text-[#004d3d] text-[8px] font-black uppercase px-2.5 py-0.5 rounded-full shadow z-20 tracking-wider border border-emerald-100">
                  ⭐ {t.popular}
                </div>
              )}

              {/* Content */}
              <div className="relative z-10 p-4 flex flex-col flex-1 justify-end mt-auto">
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-3.5 flex flex-col gap-2.5">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300 mb-0.5">{pkg.name}</p>
                    <h3 className="text-sm md:text-base font-black text-white leading-tight line-clamp-1">{pkg.swedishName}</h3>
                    <p className="text-[10px] text-emerald-200 mt-0.5 font-medium">{pkg.lessons} lektioner</p>
                  </div>

                  <ul className="space-y-1">
                    {pkg.perks.slice(0, 3).map((p, i) => (
                      <li key={i} className="flex items-start gap-1 text-[10px] text-white/90 font-medium leading-tight">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" /> {p}
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-white/20 pt-2 flex items-center justify-between">
                    <div>
                      <p className="text-[8px] text-white/60 font-bold uppercase">{t.priceInc}</p>
                      <p className="text-base font-black text-white leading-none">{pkg.price.toLocaleString("sv-SE")} kr</p>
                    </div>
                    <button
                      className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white font-black text-[10px] px-3 py-1.5 rounded-lg transition-all"
                      onClick={(e) => { e.stopPropagation(); setSelectedPackage(pkg); setIsCheckoutOpen(true); }}
                    >
                      {t.bookBtn}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 font-medium mt-6">
          Behöver du bara Riskettan, Risktvåan eller Handledarutbildning?{" "}
          <Link href="/services" className="text-[#004d3d] font-bold underline underline-offset-2">Se alla tjänster →</Link>
        </p>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className="bg-white border-y border-slate-100 py-14 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-widest font-black">Från vår skola</span>
            <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">Se hur vi jobbar</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "/images/hero-driving-school.jpg", alt: "Tesla övningsbil" },
              { src: "/images/instructor-teaching.jpg", alt: "Lärare och elev" },
              { src: "/images/halkbana-risk2.jpg", alt: "Halkbana Risk 2" },
              { src: "/images/gallery-students.jpg", alt: "Glada elever" },
            ].map((img, i) => (
              <Link key={i} href="/gallery"
                className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-square group hover:shadow-lg hover:-translate-y-1 transition-all bg-slate-100">
                <Image src={img.src} alt={img.alt} fill sizes="25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[#004d3d]/0 group-hover:bg-[#004d3d]/10 transition-all" />
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/gallery" className="inline-flex items-center gap-1.5 bg-[#004d3d] hover:bg-[#003d31] text-white font-black text-xs px-5 py-2.5 rounded-xl shadow transition-all">
              Hela galleriet <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── THEORY QUIZ ── */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            {t.quizTag}
          </span>
          <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">{t.quizH2}</h2>
          <p className="text-sm text-slate-500 mt-2 font-medium max-w-lg mx-auto">{t.quizP}</p>
        </div>
        <TheoryQuiz />
      </section>

      {/* ── ROTATING GOOGLE REVIEWS ── */}
      <ReviewsCarousel />

      {/* ── MAP ── */}
      <MapEmbed />

      {/* ── BLOG PREVIEW ── */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-widest font-black">Blogg & Tips</span>
          <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">{t.blogH2}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col">
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <Image src={post.coverImage} alt={post.title} fill sizes="33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-black text-emerald-600">{post.category}</span>
                <h3 className="text-sm font-extrabold text-[#004d3d] leading-tight mt-1 group-hover:text-emerald-700 transition-colors">{post.title}</h3>
                <p className="text-[11px] text-slate-500 mt-2 font-medium line-clamp-2">{post.excerpt}</p>
                <div className="flex justify-between mt-auto pt-4 text-[10px] text-slate-400 font-bold uppercase">
                  <span>{new Date(post.date).toLocaleDateString("sv-SE")}</span>
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/blog" className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-black text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all">
            Alla artiklar <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ── BOOKING SEARCH ── */}
      <section className="bg-white border-y border-emerald-50 py-14 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-emerald-100/60 p-6 md:p-8 rounded-3xl shadow-md">
            <div className="text-center mb-6">
              <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest font-black">Mina Bokningar</span>
              <h2 className="text-xl font-black mt-2 text-[#004d3d]">Sök dina bokningar</h2>
            </div>
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input type="text" required placeholder="Personnummer eller e-post" value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500" />
              </div>
              <button type="submit" className="bg-[#004d3d] hover:bg-[#003d31] text-white font-black text-xs px-6 py-2.5 rounded-xl shadow shrink-0">
                {searching ? "Söker..." : "Sök"}
              </button>
            </form>
            {searched && (
              <div className="mt-5 border-t border-slate-200 pt-5">
                {userBookings.length === 0
                  ? <p className="text-xs text-center text-slate-500">Inga bokningar hittades för &ldquo;<strong>{searchQ}</strong>&rdquo;.</p>
                  : <div className="space-y-3">
                    {userBookings.map((b: any) => (
                      <div key={b.id} className="bg-white p-4 rounded-xl border border-emerald-100 text-xs shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-extrabold text-[#004d3d]">{b.fullName}</p>
                            <p className="text-[10px] text-slate-400">{b.personalNumber}</p>
                          </div>
                          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-100">{b.paymentStatus}</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                          <div><p className="text-[9px] text-slate-400 font-bold uppercase">Kurs</p><p className="font-bold text-slate-800">{b.packageName}</p></div>
                          <div><p className="text-[9px] text-slate-400 font-bold uppercase">Datum</p><p className="font-bold text-emerald-600 flex items-center gap-1"><Calendar className="w-3 h-3" />{b.lessonDate}</p></div>
                          <div><p className="text-[9px] text-slate-400 font-bold uppercase">Telefon</p><p>{b.phone}</p></div>
                          <div><p className="text-[9px] text-slate-400 font-bold uppercase">Pris</p><p className="font-bold">{b.price?.toLocaleString("sv-SE")} kr</p></div>
                        </div>
                      </div>
                    ))}
                  </div>}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-8">
          <span className="text-xs text-emerald-600 font-bold uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Frågor & Svar</span>
          <h2 className="text-3xl font-black mt-2 text-[#004d3d] tracking-tight">Vanliga Frågor</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const open = faqOpen[idx];
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <button onClick={() => setFaqOpen(p => ({ ...p, [idx]: !p[idx] }))}
                  className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-bold text-[#004d3d] hover:bg-slate-50 transition-colors">
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-emerald-600 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && <div className="p-5 pt-0 border-t border-slate-50 text-xs text-slate-500 leading-relaxed font-medium bg-slate-50/30">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />

      {selectedPackage && (
        <PaymentCheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          selectedPackage={selectedPackage}
          onBookingSuccess={() => { }}
        />
      )}
    </div>
  );
}
