"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PaymentCheckoutModal from "@/components/PaymentCheckoutModal";
import { services } from "@/lib/content/services";
import { Car, ShieldAlert, Award, Milestone, Users, Clock, ArrowRight, Check, ArrowUpRight } from "lucide-react";

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Slippery road calculation widget
  const [testSpeed, setTestSpeed] = useState<number>(50);
  const [roadFriction, setRoadFriction] = useState<number>(0.2);

  const iconMap: any = {
    "b-korkort-manuell": Car,
    "b-korkort-automat": Car,
    "riskettan": ShieldAlert,
    "risktvaan": Milestone,
    "handledarutbildning": Users,
    "intensivkurs": Award,
  };

  const calculateStoppingDistance = () => {
    const speedMs = testSpeed / 3.6;
    const reactionDist = speedMs * 1.0;
    const brakingDist = Math.pow(speedMs, 2) / (2 * 9.81 * roadFriction);
    return {
      reaction: Math.round(reactionDist),
      braking: Math.round(brakingDist),
      total: Math.round(reactionDist + brakingDist),
    };
  };

  const stopping = calculateStoppingDistance();

  const handleBookService = (service: any) => {
    const pkgFormat = {
      id: service.slug,
      name: service.title,
      swedishName: service.title,
      price: service.price,
      lessons: service.slug.includes("korkort") ? 8 : 1,
      perks: service.bullets,
    };
    setSelectedService(service);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      <Navbar />

      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#e6f4f1] via-slate-50 to-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            Våra Utbildningar & Kurser
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-[#004d3d] tracking-tight">
            Alla Körkortsutbildningar
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mt-3">
            Bläddra bland alla våra utbildningar. Varje kurs har en egen sida med fullständig information, FAQ och direktbokning.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.slug] || Car;
            return (
              <div
                key={service.slug}
                className="bg-white border border-slate-200 hover:border-emerald-300 rounded-3xl p-6 hover:shadow-lg hover:translate-y-[-2px] transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-[#e6f4f1] rounded-xl flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#004d3d]" />
                    </div>
                    <span className="text-[10px] text-[#004d3d] font-bold bg-[#e6f4f1] px-2.5 py-1 rounded-full border border-emerald-50 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      {service.duration}
                    </span>
                  </div>

                  <Link href={`/services/${service.slug}`} className="group">
                    <h3 className="text-lg font-extrabold text-[#004d3d] mb-2 group-hover:text-emerald-700 transition-colors inline-flex items-center gap-1">
                      {service.title}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                    </h3>
                  </Link>
                  <p className="text-xs text-slate-500 mb-5 leading-relaxed font-medium line-clamp-3">
                    {service.shortIntro}
                  </p>

                  <ul className="space-y-2 border-t border-slate-100 pt-4 mb-6">
                    {service.bullets.slice(0, 3).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                    {service.bullets.length > 3 && (
                      <li className="text-[10px] text-slate-400 font-bold pl-6">
                        + {service.bullets.length - 3} fler förmåner…
                      </li>
                    )}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Pris inkl. moms</span>
                    <span className="text-xl font-black text-[#004d3d]">
                      {service.price.toLocaleString("sv-SE")} kr
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1"
                    >
                      Läs mer
                    </Link>
                    <button
                      onClick={() => handleBookService(service)}
                      className="flex-1 bg-[#004d3d] hover:bg-[#003d31] text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow"
                    >
                      Boka <ArrowRight className="w-3 h-3 text-emerald-400" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Friction Visualizer */}
      <section className="bg-white border-y border-slate-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider">
            Risktvåan Förberedelse
          </span>
          <h2 className="text-3xl font-black mt-3 text-[#004d3d]">Bromssträcke-Visualiseraren</h2>
          <p className="text-xs text-slate-500 mt-2 max-w-lg mx-auto leading-relaxed">
            Testa hur väglaget påverkar stoppsträckan. Det är detta du får lära dig live på halkbanan under Risktvåan!
          </p>

          <div className="bg-slate-50 rounded-3xl p-6 border border-emerald-100/60 shadow-md mt-8 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-[10px] uppercase tracking-wider text-[#004d3d]">Variabler & Väglag</h3>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Hastighet:</span>
                    <span className="text-emerald-600 font-black">{testSpeed} km/h</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={110}
                    step={10}
                    value={testSpeed}
                    onChange={(e) => setTestSpeed(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#004d3d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Välj Väglag:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {[
                      { label: "Is / Snö (0.15)", val: 0.15, icon: "❄️" },
                      { label: "Våt (0.4)", val: 0.4, icon: "🌧️" },
                      { label: "Torr (0.8)", val: 0.8, icon: "☀️" },
                      { label: "Grus (0.5)", val: 0.5, icon: "🪵" },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => setRoadFriction(item.val)}
                        className={`py-2 px-1 text-center rounded-xl text-[10px] font-bold border transition-all ${
                          roadFriction === item.val
                            ? "bg-[#004d3d] text-white border-transparent shadow"
                            : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        <div>{item.icon}</div>
                        <div className="mt-1">{item.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-extrabold text-xs text-[#004d3d] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Stoppsträcka:
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <p className="text-[9px] text-slate-400 uppercase font-bold">Reaktion</p>
                    <p className="text-sm font-black text-slate-800">{stopping.reaction} m</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <p className="text-[9px] text-slate-400 uppercase font-bold">Broms</p>
                    <p className="text-sm font-black text-emerald-600">{stopping.braking} m</p>
                  </div>
                  <div className="bg-[#e6f4f1] p-3 rounded-xl border border-emerald-100">
                    <p className="text-[9px] text-emerald-700 uppercase font-bold">Total</p>
                    <p className="text-base font-black text-[#004d3d]">{stopping.total} m</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {selectedService && (
        <PaymentCheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          selectedPackage={{
            id: selectedService.slug,
            name: selectedService.title,
            swedishName: selectedService.title,
            price: selectedService.price,
            lessons: 8,
            perks: selectedService.bullets,
          }}
          onBookingSuccess={() => {}}
        />
      )}
    </div>
  );
}
