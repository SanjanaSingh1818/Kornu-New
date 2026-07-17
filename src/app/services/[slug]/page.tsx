import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { services, getServiceBySlug } from "@/lib/content/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MapEmbed from "@/components/MapEmbed";
import {
  ArrowLeft, Clock, Crown, CheckCircle2, HelpCircle,
  Calendar, BookOpen, ArrowRight, Phone
} from "lucide-react";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Tjänst hittades inte | Kornu" };
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.heroImage, width: 1200, height: 630 }],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      <Navbar />

      {/* Hero – full-bleed image with overlay, inspired by AJA */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt={service.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#004d3d]/95 via-[#004d3d]/55 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white/80 hover:text-white mb-5 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Alla utbildningar
          </Link>

          <div className="flex flex-wrap gap-3 mb-4">
            <span className="bg-emerald-400/20 backdrop-blur-sm text-emerald-300 border border-emerald-400/30 text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider">
              Utbildning
            </span>
            <span className="bg-white/10 backdrop-blur-sm text-white border border-white/20 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-400" /> {service.duration}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="text-sm text-white/75 mt-3 max-w-2xl font-medium leading-relaxed">
            {service.shortIntro}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3 rounded-2xl">
              <p className="text-[9px] text-white/60 uppercase font-black tracking-wider">Pris inkl. moms</p>
              <p className="text-2xl font-black text-white">{service.price.toLocaleString("sv-SE")} kr</p>
            </div>
            <Link
              href="/#paket"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-2xl text-xs shadow-lg transition-all flex items-center gap-2 self-center"
            >
              <Calendar className="w-4 h-4" /> Boka nu
            </Link>
            <a href="tel:08123456"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold px-6 py-3 rounded-2xl text-xs transition-all flex items-center gap-2 self-center">
              <Phone className="w-4 h-4 text-emerald-400" /> Ring oss
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left: article */}
          <article className="lg:col-span-2 space-y-10">

            {/* About */}
            <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
              <h2 className="text-2xl font-black text-[#004d3d] mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-600" /> Om utbildningen
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">{service.longDescription}</p>
            </div>

            {/* What's included */}
            <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#004d3d] mb-5">Vad ingår i kursen?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <div className="w-6 h-6 bg-[#e6f4f1] rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-700 font-medium leading-snug">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-step process */}
            <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#004d3d] mb-5">Så här går det till</h3>
              <ol className="space-y-4">
                {["Boka och betala online – Swish, Klarna eller faktura", "Välj datum som passar dig – vi har tider varje dag", "Kom till oss på Sveavägen 122 eller kör online-teori hemifrån", "Genomför kursen med våra certifierade lärare", "Rapportering till Transportstyrelsen sker automatiskt direkt"].map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-7 h-7 bg-[#004d3d] text-white rounded-xl flex items-center justify-center text-[11px] font-black shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-sm text-slate-700 font-medium leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#004d3d] mb-5 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-600" /> Vanliga frågor
              </h3>
              <div className="space-y-3">
                {service.faq.map((item, i) => (
                  <details key={i} className="group bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-bold text-[#004d3d]">
                      {item.q}
                      <span className="text-emerald-600 group-open:rotate-45 transition-transform text-lg font-bold">+</span>
                    </summary>
                    <p className="mt-3 text-xs text-slate-600 font-medium leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </article>

          {/* Right sidebar */}
          <aside className="space-y-5">

            {/* Book CTA card */}
            <div className="bg-[#004d3d] rounded-3xl p-6 text-white shadow-lg">
              <p className="text-[10px] text-emerald-300 font-black uppercase tracking-wider mb-1">Klart för bokning</p>
              <p className="text-2xl font-black mb-1">{service.price.toLocaleString("sv-SE")} kr</p>
              <p className="text-[11px] text-emerald-200 mb-5 font-medium">Pris inkl. moms · {service.duration}</p>
              <Link href="/#paket"
                className="block w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-center py-3 rounded-xl text-xs shadow transition-all mb-3">
                Boka denna kurs
              </Link>
              <a href="tel:08123456"
                className="block w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-center py-2.5 rounded-xl text-xs transition-all">
                📞 Ring 08-12 34 56
              </a>
            </div>

            {/* Prerequisites */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
              <h4 className="text-sm font-extrabold text-[#004d3d] mb-3">Förkunskaper</h4>
              <ul className="space-y-2">
                {service.prerequisites.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Target audience */}
            <div className="bg-[#e6f4f1] rounded-3xl border border-emerald-100 p-5">
              <h4 className="text-sm font-extrabold text-[#004d3d] mb-3">Passar dig som:</h4>
              <ul className="space-y-2">
                {service.targetAudience.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#004d3d] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Other services */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
              <h4 className="text-sm font-extrabold text-[#004d3d] mb-3">Relaterade utbildningar</h4>
              <div className="space-y-2">
                {otherServices.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-slate-50 transition-all group">
                    <div>
                      <p className="text-xs font-bold text-[#004d3d] group-hover:text-emerald-700">{s.title}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{s.price.toLocaleString("sv-SE")} kr</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#004d3d] transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <MapEmbed />

      <Footer />
    </div>
  );
}
