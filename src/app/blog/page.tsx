import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/lib/content/posts";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Blogg | Körkortstips, nyheter och guider | Kornu",
  description:
    "Läs våra senaste artiklar om körkort, trafikregler, riskutbildningar och tips på hur du klarar uppkörningen.",
  openGraph: {
    title: "Kornu Blogg – Körkortstips och guider",
    description: "Experttips från våra trafiklärare.",
  },
};

export default function BlogIndexPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Navbar />

      <section className="relative pt-32 pb-12 bg-gradient-to-b from-[#e6f4f1] via-slate-50 to-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            Blogg & Guider
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-[#004d3d] tracking-tight">
            Trafiklärarnas bästa tips
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mt-3">
            Inspirerande guider, tips och regler från våra certifierade trafiklärare. Perfekt läsning inför teoriprov och uppkörning.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-white/95 text-[#004d3d] text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-emerald-100 inline-flex items-center gap-1">
                  <Tag className="w-3 h-3" /> {post.category}
                </span>
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString("sv-SE", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-[#004d3d] leading-tight mb-2">
                  <Link href={`/blog/${post.slug}`} className="hover:text-emerald-700 transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 font-medium">{post.excerpt}</p>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Av {post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[11px] font-black text-[#004d3d] inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Läs artikeln <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
