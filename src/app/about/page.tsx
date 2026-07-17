"use client";

import React, { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Leaf, Users, Star, MessageSquarePlus, CheckCircle } from "lucide-react";

interface Review {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  courseName: string;
  createdAt: string;
}

export default function AboutPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState<boolean>(true);

  // Review submission state
  const [newAuthor, setNewAuthor] = useState<string>("");
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>("");
  const [newCourse, setNewCourse] = useState<string>("B-Körkort");
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  const fetchReviews = useCallback(async () => {
    try {
      setLoadingReviews(true);
      const res = await fetch("/api/reviews");
      const json = await res.json();
      if (json.success) {
        setReviews(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchReviews();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [fetchReviews]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    setSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: newAuthor,
          rating: newRating,
          comment: newComment,
          courseName: newCourse,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setReviewSuccess(true);
        setNewAuthor("");
        setNewComment("");
        fetchReviews();
        setTimeout(() => setReviewSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-850 min-h-screen font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#e6f4f1] via-slate-50 to-slate-50 border-b border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.05),transparent_40%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider font-black">
            Vilka är vi på Kornu?
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-[#004d3d] tracking-tight">
            Om Kornu Trafikskola
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mt-3">
            Sveavägens modernaste trafikskola som kombinerar personlig pedagogik med digital 3D-teknik för en snabbare, säkrare och billigare körkortsutbildning.
          </p>
        </div>
      </section>

      {/* Grid Values section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 text-[#004d3d] rounded-2xl flex items-center justify-center mb-4 border border-emerald-100">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#004d3d]">100% Elbilsflotta (Tesla)</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">
              Vi bryr oss om miljön och morgondagens städer. Därför övningskör alla våra elever i nya, miljösmarta Tesla Model 3-fordon utrustade med den senaste tekniken.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 border border-emerald-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#004d3d]">Pedagogisk Trygghet</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">
              Våra lärare är certifierade av STR (Sveriges Trafikskolors Riksförbund). Vi anpassar varje lektion efter din inlärningsstil för att minimera stress och bygga genuint självförtroende.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 text-[#004d3d] rounded-2xl flex items-center justify-center mb-4 border border-emerald-100">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#004d3d]">Kombinerad Simulator</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">
              Genom att låta dig träna på grunderna, som koppling, backning och svåra trafiksituationer, i vår avancerade virtuella simulator kan vi korta ner antalet lektioner i bil med upp till 30%!
            </p>
          </div>

        </div>
      </section>

      {/* Story & Teachers */}
      <section className="bg-white border-y border-slate-150 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs text-emerald-600 font-extrabold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded">Vår Historia</span>
              <h2 className="text-3xl font-black mt-3 text-[#004d3d] tracking-tight">Grundat av Trafikinspektörer</h2>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed font-medium">
                Kornu startades av en grupp tidigare förarprövare från Trafikverket. Vi tröttnade på de gamla, ineffektiva och onödigt dyra metoderna på traditionella körskolor. 
              </p>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed font-medium">
                Genom att kombinera personligt lärarstöd med banbrytande 3D-körsimulatorer och flexibla onlinestudier skapade vi ett koncept där hela 89% klarar sitt prov på första försöket. Idag är vi stolta över att ha utbildat över 4 000 förare i Sverige.
              </p>
              
              <div className="flex gap-4 mt-6">
                <div>
                  <span className="text-2xl font-black text-[#004d3d] block">4,000+</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Nöjda Elever</span>
                </div>
                <div className="w-[1px] bg-slate-200" />
                <div>
                  <span className="text-2xl font-black text-[#004d3d] block">15+ År</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Erfarenhet</span>
                </div>
                <div className="w-[1px] bg-slate-200" />
                <div>
                  <span className="text-2xl font-black text-[#004d3d] block">89%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Godkända direkt</span>
                </div>
              </div>
            </div>

            {/* Teacher Cards in Stockholm */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">Våra Certifierade Lärare</h3>
              
              {[
                { name: "Stefan Bergman", role: "Utbildningsledare & Halkbane-expert", desc: "18 års erfarenhet. Lugn, pedagogisk och specialist på intensivutbildningar." },
                { name: "Karin Lindqvist", role: "Trafiklärare (Automat-expert)", desc: "Brinner för miljösmart elbilskörning och att hjälpa elever med provångest." },
                { name: "Elena Nilsson", role: "Riskutbildare & teorilärare", desc: "Håller i våra populära Riskettor och handledarkurser varje vecka." }
              ].map((teacher, tIdx) => (
                <div key={tIdx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-extrabold text-xs text-[#004d3d]">{teacher.name}</h4>
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100 font-bold">{teacher.role}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 font-medium">{teacher.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section from DB with Submit form */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Read Reviews List */}
          <div className="lg:col-span-2">
            <span className="text-xs text-emerald-600 font-extrabold uppercase tracking-wider flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current text-emerald-500" /> REKOMMENDATIONER
            </span>
            <h2 className="text-2xl font-black text-[#004d3d] mt-1 mb-6 tracking-tight">Vad våra elever säger</h2>

            {loadingReviews ? (
              <div className="space-y-3">
                <div className="h-20 bg-white rounded-2xl animate-pulse" />
                <div className="h-20 bg-white rounded-2xl animate-pulse" />
              </div>
            ) : reviews.length === 0 ? (
              <p className="text-slate-500 text-xs italic">Inga recensioner hittades.</p>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-extrabold text-sm text-[#004d3d] block">{rev.authorName}</span>
                        <span className="text-[10px] text-slate-400 font-bold">{rev.courseName}</span>
                      </div>
                      <div className="flex gap-0.5 text-emerald-600">
                        {Array.from({ length: rev.rating }).map((_, rIdx) => (
                          <Star key={rIdx} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 font-medium italic">&ldquo;{rev.comment}&rdquo;</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Leave a review Form */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-1.5 mb-3 text-[#004d3d]">
              <MessageSquarePlus className="w-5 h-5" />
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-700">
                Skriv en Recension
              </h3>
            </div>

            {reviewSuccess ? (
              <div className="bg-emerald-50 text-[#004d3d] p-4 rounded-xl border border-emerald-100 text-xs text-center">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2 animate-bounce" />
                <p className="font-bold">Tack för ditt omdöme!</p>
                <p className="mt-0.5 text-[10px] text-slate-500">Det har sparats säkert i PostgreSQL-databasen.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Ditt Namn *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="t.ex. Karin S."
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Utbildning du gick *
                  </label>
                  <select
                    value={newCourse}
                    onChange={(e) => setNewCourse(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-850 focus:outline-none focus:border-emerald-500 font-medium"
                  >
                    <option value="B-Körkort Manuell">B-Körkort Manuell</option>
                    <option value="B-Körkort Automat">B-Körkort Automat</option>
                    <option value="Riskettan B">Riskettan B</option>
                    <option value="Risktvåan B">Risktvåan B</option>
                    <option value="Handledarutbildning">Handledarutbildning</option>
                    <option value="Intensivkurs">Intensivkurs Guld</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Betyg *
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setNewRating(stars)}
                        className="p-1 text-emerald-600 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${newRating >= stars ? "fill-current" : ""}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Kommentar *
                  </label>
                  <textarea
                    required
                    placeholder="Berätta kort om din lärare, upplevelsen eller hur det kändes att klara provet!"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 h-20 resize-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full bg-[#004d3d] hover:bg-[#003d31] disabled:opacity-50 text-white font-black py-2.5 rounded-xl text-xs transition-colors uppercase tracking-wider shadow"
                >
                  {submittingReview ? "Skickar..." : "Publicera Omdöme"}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
