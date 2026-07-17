"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-emerald-100 text-slate-600 text-xs mt-16">
      
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 bg-black rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/logo.avif"
                  alt="KörNu Trafikskola logotyp"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <span className="text-lg font-black text-[#004d3d] tracking-tight">KORNU</span>
                <span className="text-emerald-500 font-bold text-xs">.se</span>
              </div>
            </Link>
            <p className="text-[11px] leading-relaxed text-slate-600">
              Kornu Trafikskola erbjuder moderna och säkra körkortsutbildningar i Stockholm och online. Med pedagogiska lärare, avancerade simulatorer och höga godkännandesiffror lotsar vi dig hela vägen fram till körkortet.
            </p>
            <div className="flex gap-2">
              <span className="text-slate-400 text-[10px]">Org.nr: 556123-4567</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-400 text-[10px]">Innehar F-skattsedel</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold text-[#004d3d] uppercase tracking-wider mb-4">Utbildningar</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services" className="hover:text-[#004d3d] text-slate-600 font-medium transition-colors">B-Körkort (Manuell & Automat)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#004d3d] text-slate-600 font-medium transition-colors">Riskettan (Risk 1 - Alkohol & Droger)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#004d3d] text-slate-600 font-medium transition-colors">Risktvåan (Halkbana i Gillinge)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#004d3d] text-slate-600 font-medium transition-colors">Handledarutbildning (Introduktion)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#004d3d] text-slate-600 font-medium transition-colors">Intensivkurs (10 & 20 dagars paket)</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold text-[#004d3d] uppercase tracking-wider mb-4">Kontakt & Öppettider</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-600 font-medium">Sveavägen 122, 113 50 Stockholm (Nära T-bana Rådmansgatan)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-slate-600 font-medium">08-12 34 56</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-slate-600 font-medium">info@kornu.se</span>
              </li>
            </ul>

            <div className="mt-4 pt-4 border-t border-emerald-100 text-[11px] text-slate-500">
              <p className="font-bold text-slate-700">Kontorstider:</p>
              <p>Mån - Tor: 09:00 - 18:00</p>
              <p>Fre: 09:00 - 16:00</p>
              <p>Lör - Sön: Stängt (Körningar enligt schema)</p>
            </div>
          </div>

          {/* Certifications & Payments */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[#004d3d] uppercase tracking-wider">Auktorisationer</h4>
            <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-emerald-100">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-[10px] text-[#004d3d] font-bold">STR Medlem</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs">🇸🇪</span>
                <span className="text-[10px] text-slate-700 font-medium">Trafikverket</span>
              </div>
              <div className="col-span-2 text-[9px] text-slate-500 border-t border-emerald-55 pt-1.5 mt-1 flex justify-between">
                <span>✓ Godkänd av Transportstyrelsen</span>
              </div>
            </div>

            {/* Payments list badge rendering */}
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1.5">Säkra Betalningar</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="bg-[#1D91D0] text-white px-1.5 py-0.5 rounded text-[9px] font-extrabold" title="Swish">Swish</span>
                <span className="bg-[#002f6c] text-white px-1.5 py-0.5 rounded text-[9px] font-bold" title="BankID">BankID</span>
                <span className="bg-[#FFB3C7] text-[#0A0A0A] px-1.5 py-0.5 rounded text-[9px] font-black" title="Klarna">Klarna.</span>
                <span className="bg-slate-200 border border-slate-300 px-1.5 py-0.5 rounded text-[9px] text-slate-800 font-medium" title="Kort">VISA / MC</span>
                <span className="bg-slate-200 border border-slate-300 px-1.5 py-0.5 rounded text-[9px] text-slate-800 font-medium" title="Faktura">Faktura</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom copy */}
      <div className="bg-white py-6 border-t border-emerald-100 text-center text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Kornu Trafikskola AB (kornu.se). Alla rättigheter reserverade.</p>
          <p className="flex items-center gap-1 justify-center">
            <span>Utvecklad med 3D-teknik i Sverige</span>
            <Heart className="w-3 h-3 text-emerald-500 fill-current" />
            <span>för optimal inlärning.</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
