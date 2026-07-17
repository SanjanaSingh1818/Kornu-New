"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Sparkles, ExternalLink, ChevronDown, Globe } from "lucide-react";
import { useLang, translations, type Lang } from "@/lib/i18n";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang } = useLang();
  const t = translations[lang];
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setLoginOpen(false);
    if (loginOpen) window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [loginOpen]);

  const navLinks = [
    { name: "Startsida" as string, href: "/" },
    { name: t.navServices, href: "/services" },
    { name: t.navGallery, href: "/gallery" },
    { name: t.navBlog, href: "/blog" },
    { name: t.navAbout, href: "/about" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/97 backdrop-blur-md py-3 border-b border-emerald-100 shadow-md"
          : "bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-black group-hover:scale-105 transition-transform shadow-md">
              <Image
                src="/images/kornu-logo.png"
                alt="KörNu Trafikskola logotyp"
                fill
                sizes="40px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-black text-[#004d3d] tracking-tight">KORNU</span>
                <span className="text-emerald-500 font-bold text-xs uppercase tracking-wider">.se</span>
              </div>
              <p className="text-[9px] uppercase tracking-widest text-[#004d3d]/60 font-black hidden sm:block">
                Trafikskola Stockholm
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive(link.href)
                    ? "bg-[#e6f4f1] text-[#004d3d] border border-emerald-100"
                    : "text-slate-600 hover:text-[#004d3d] hover:bg-slate-100/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setLangOpen(o => !o); }}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#004d3d] bg-slate-100 hover:bg-[#e6f4f1] px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-100 transition-all"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.flag}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50" onClick={e => e.stopPropagation()}>
                  {(["sv","en","ar"] as Lang[]).map(l => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${lang === l ? "bg-[#e6f4f1] text-[#004d3d]" : "text-slate-600 hover:bg-slate-50"}`}
                    >
                      <span className="text-base">{translations[l].flag}</span>
                      {translations[l].label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Elevlogin dropdown */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setLoginOpen((o) => !o); }}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#004d3d] bg-slate-100 hover:bg-[#e6f4f1] px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-100 transition-all"
              >
                {t.navLogin}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${loginOpen ? "rotate-180" : ""}`} />
              </button>

              {loginOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href="https://www.trafikskolaonline.se/sv/skola/kornu/elevinloggning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#e6f4f1] text-xs font-bold text-[#004d3d] transition-colors group"
                  >
                    <div className="w-7 h-7 bg-[#e6f4f1] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-base">🎓</span>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#004d3d]">Elev</p>
                      <p className="text-[10px] text-slate-400 font-medium">Logga in på elevportalen</p>
                    </div>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 group-hover:text-[#004d3d]" />
                  </a>
                  <a
                    href="https://www.trafikskolaonline.se/sv/skola/kornu/ehandel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#e6f4f1] text-xs font-bold text-[#004d3d] transition-colors group"
                  >
                    <div className="w-7 h-7 bg-[#e6f4f1] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-base">🛒</span>
                    </div>
                    <div>
                      <p className="font-extrabold text-[#004d3d]">E-handel</p>
                      <p className="text-[10px] text-slate-400 font-medium">Boka via trafikskolaonline</p>
                    </div>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 group-hover:text-[#004d3d]" />
                  </a>
                </div>
              )}
            </div>

            <a
              href="tel:08123456"
              className="flex items-center gap-2 text-xs text-slate-700 hover:text-[#004d3d] transition-colors bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-semibold">08-12 34 56</span>
            </a>

            <Link
              href="/#paket"
              className="bg-[#004d3d] hover:bg-[#003d31] text-white text-xs font-black px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              {t.navBook}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-emerald-50 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive(link.href) ? "bg-[#004d3d] text-white" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-2">
            <a
              href="https://www.trafikskolaonline.se/sv/skola/kornu/elevinloggning"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold text-[#004d3d] bg-[#e6f4f1] py-2.5 px-4 rounded-xl border border-emerald-100"
            >
              🎓 Elevlogin – Trafikskolaonline
              <ExternalLink className="w-3 h-3 ml-auto" />
            </a>
            <a
              href="https://www.trafikskolaonline.se/sv/skola/kornu/ehandel"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold text-[#004d3d] bg-[#e6f4f1] py-2.5 px-4 rounded-xl border border-emerald-100"
            >
              🛒 E-handel – Boka online
              <ExternalLink className="w-3 h-3 ml-auto" />
            </a>
            <a
              href="tel:08123456"
              className="flex items-center justify-center gap-2 text-xs text-slate-700 bg-slate-50 py-3 rounded-xl border border-slate-200"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              08-12 34 56
            </a>
            <Link
              href="/#paket"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#004d3d] hover:bg-[#003d31] text-white text-xs font-black py-3 rounded-xl shadow w-full flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Boka Utbildning
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
