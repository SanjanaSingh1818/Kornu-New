import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts, getPostBySlug } from "@/lib/content/posts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Artikeln hittades inte",
    };
  }
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Navbar />

      {/* Post Hero */}
      <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-gradient-to-b from-[#e6f4f1] to-slate-50 border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#004d3d] bg-white px-3 py-1.5 rounded-full border border-emerald-100 hover:bg-emerald-50 transition-colors mb-6"
          >
            <ArrowLeft className="w-3 h-3" /> Tillbaka till bloggen
          </Link>

          <div className="flex items-center gap-3 text-[10px] text-slate-500 uppercase font-black tracking-wider mb-4">
            <span className="inline-flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-slate-200">
              <Tag className="w-3 h-3 text-emerald-600" /> {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(post.date).toLocaleDateString("sv-SE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {post.readingTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#004d3d] leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-slate-600 text-base font-medium">{post.excerpt}</p>

          <div className="mt-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#e6f4f1] text-[#004d3d] flex items-center justify-center font-black">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#004d3d]">Skrivet av {post.author}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Certifierad trafiklärare, Kornu</p>
            </div>
          </div>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9] mb-10 bg-slate-100">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 800px"
            priority
          />
        </div>

        <div className="prose prose-sm md:prose-base max-w-none prose-headings:text-[#004d3d] prose-headings:font-black prose-p:text-slate-700 prose-p:leading-relaxed prose-p:font-medium prose-strong:text-[#004d3d]">
          {post.content.map((paragraph, i) => {
            if (paragraph.startsWith("1.") || paragraph.startsWith("2.") || paragraph.startsWith("3.") || paragraph.startsWith("4.") || paragraph.startsWith("5.")) {
              return <p key={i} className="font-medium">{paragraph}</p>;
            }
            if (paragraph.startsWith("**")) {
              return (
                <h3 key={i} className="text-lg font-extrabold mt-6 mb-2">
                  {paragraph.replace(/\*\*/g, "")}
                </h3>
              );
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>

        <div className="mt-12 p-6 bg-[#e6f4f1] rounded-3xl border border-emerald-100 text-center">
          <h3 className="text-lg font-black text-[#004d3d] mb-2">Redo att boka din körkortsutbildning?</h3>
          <p className="text-xs text-slate-600 font-medium mb-4 max-w-md mx-auto">
            Vi har utbildningar och paket för alla nivåer – från nybörjare till dig som bara behöver Riskettan eller Risktvåan.
          </p>
          <Link
            href="/#paket"
            className="inline-flex items-center gap-2 bg-[#004d3d] hover:bg-[#003d31] text-white font-black text-xs px-6 py-3 rounded-xl shadow transition-all"
          >
            Se våra paket
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
