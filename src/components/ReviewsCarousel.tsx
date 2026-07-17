"use client";
import React, { useEffect, useRef } from "react";
import { Star, ExternalLink } from "lucide-react";

const REVIEWS = [
  { author: "Johanna Bergqvist", rating: 5, time: "för 2 veckor sedan", text: "Fantastisk körskola! Klarade uppkörningen på första försöket tack vare Kornu. Jättepedagogiska lärare.", avatar: "JB" },
  { author: "Sven Malmström", rating: 5, time: "för 1 månad sedan", text: "Rekommenderar starkt! Riskettan och Risktvåan var otroligt lärorika. Professionellt team.", avatar: "SM" },
  { author: "Emma Wallin", rating: 5, time: "för 3 månader sedan", text: "Tack Stefan för ditt tålamod! Klarade provet och är nu stolt bilförare!", avatar: "EW" },
  { author: "Marcus Lindgren", rating: 5, time: "för 2 månader sedan", text: "Körde upp på Tesla Model 3 – supersmidigt! Priset var rimligt och lärarna riktigt duktiga.", avatar: "ML" },
  { author: "Sofia Persson", rating: 4, time: "för 5 månader sedan", text: "Bra lärare och bra upplägg. Bokningssystemet fungerade smidigt och Riskettan var välgenomförd.", avatar: "SP" },
  { author: "Daniel Eriksson", rating: 5, time: "för 6 månader sedan", text: "Körprov godkänd! Med Kornus metodik gick allt mycket bättre. Kan varmt rekommendera.", avatar: "DE" },
  { author: "Fatima Al-Hassan", rating: 5, time: "för 1 vecka sedan", text: "Underbar skola! Lärarna pratar även arabiska vilket hjälpte mig enormt. Bästa val jag gjort!", avatar: "FA" },
  { author: "Lars-Erik Holm", rating: 5, time: "för 4 månader sedan", text: "Intensivkursen på 10 dagar var perfekt. Heltäckande, välorganiserad och effektiv.", avatar: "LH" },
];

export default function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let pos = 0;
    const speed = 0.45; // px per frame
    let raf: number;
    let paused = false;

    const step = () => {
      if (!paused) {
        pos += speed;
        const half = track.scrollWidth / 2;
        if (pos >= half) pos = 0;
        track.style.transform = `translateX(-${pos}px)`;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    track.addEventListener("mouseenter", () => (paused = true));
    track.addEventListener("mouseleave", () => (paused = false));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Duplicate for seamless loop
  const items = [...REVIEWS, ...REVIEWS];

  return (
    <section className="bg-white border-y border-slate-100 py-14 relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Google Reviews</span>
        </div>
        <h2 className="text-3xl font-black text-[#004d3d] tracking-tight">Vad säger våra elever?</h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
          </div>
          <span className="text-xl font-black text-[#004d3d]">4.9</span>
          <span className="text-xs text-slate-400 font-medium">baserat på 124 omdömen</span>
        </div>
      </div>

      {/* Gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="overflow-hidden">
        <div ref={trackRef} className="flex gap-4 w-max will-change-transform py-2 px-4">
          {items.map((rev, i) => (
            <div
              key={i}
              className="w-72 bg-white rounded-2xl border border-slate-200 p-5 flex-shrink-0 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow hover:-translate-y-0.5 transition-transform"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#e6f4f1] text-[#004d3d] flex items-center justify-center font-extrabold text-sm border border-emerald-100">
                    {rev.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-800">{rev.author}</p>
                    <p className="text-[10px] text-slate-400">{rev.time}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(rev.rating)].map((_, j) => <Star key={j} className="w-3 h-3 text-yellow-400 fill-current" />)}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium italic flex-1">&ldquo;{rev.text}&rdquo;</p>
              <div className="flex items-center gap-1 pt-2 border-t border-slate-100">
                <span className="text-[9px] text-slate-400 font-bold">Verifierat via</span>
                <span className="text-[10px] font-black text-[#004d3d]">Google</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-8">
        <a
          href="https://g.page/r/kornutrafikskola/review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#004d3d] bg-[#e6f4f1] border border-emerald-100 px-5 py-2.5 rounded-xl hover:bg-emerald-100 transition-colors"
        >
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
          Lämna ett omdöme på Google
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
}
