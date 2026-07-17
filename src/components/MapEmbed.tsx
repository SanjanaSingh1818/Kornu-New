"use client";
import React from "react";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export default function MapEmbed() {
  return (
    <section className="relative z-10 bg-white border-y border-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            Hitta till oss
          </span>
          <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">Besök oss i Stockholm</h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">
            Vi finns på Sveavägen 122, nära T-bana Rådmansgatan (röd linje).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Info cards */}
          <div className="space-y-4 flex flex-col">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 shadow-sm flex-1">
              <div className="w-10 h-10 bg-[#e6f4f1] rounded-xl flex items-center justify-center mb-3">
                <MapPin className="w-5 h-5 text-[#004d3d]" />
              </div>
              <h3 className="font-extrabold text-sm text-[#004d3d] mb-1">Adress</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Sveavägen 122<br />113 50 Stockholm<br />
                <span className="text-slate-400">(Nära T-bana Rådmansgatan)</span>
              </p>
              <a
                href="https://maps.google.com/?q=Sveavägen+122,+Stockholm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-[#004d3d] hover:underline"
              >
                Öppna i Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="w-10 h-10 bg-[#e6f4f1] rounded-xl flex items-center justify-center mb-3">
                <Phone className="w-5 h-5 text-[#004d3d]" />
              </div>
              <h3 className="font-extrabold text-sm text-[#004d3d] mb-1">Kontakt</h3>
              <p className="text-xs text-slate-600 font-medium">
                📞 <a href="tel:08123456" className="hover:underline">08-12 34 56</a><br />
                📧 <a href="mailto:info@kornu.se" className="hover:underline">info@kornu.se</a>
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="w-10 h-10 bg-[#e6f4f1] rounded-xl flex items-center justify-center mb-3">
                <Clock className="w-5 h-5 text-[#004d3d]" />
              </div>
              <h3 className="font-extrabold text-sm text-[#004d3d] mb-2">Öppettider</h3>
              <div className="space-y-1 text-xs text-slate-600 font-medium">
                {[
                  { day: "Mån–Tor", time: "09:00–18:00" },
                  { day: "Fredag", time: "09:00–16:00" },
                  { day: "Lördag", time: "10:00–14:00" },
                  { day: "Söndag", time: "Stängt" },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-slate-500">{day}</span>
                    <span className={`font-bold ${time === "Stängt" ? "text-red-400" : "text-[#004d3d]"}`}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map iframe – col-span-2 */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-slate-200 shadow-md min-h-[400px] bg-slate-100">
            <iframe
              title="Kornu Trafikskola – Sveavägen 122 Stockholm"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2034.066743296938!2d18.057986!3d59.340086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f9d60a0d8f7a7%3A0x0!2sSveavägen+122%2C+113+50+Stockholm!5e0!3m2!1ssv!2sse!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
