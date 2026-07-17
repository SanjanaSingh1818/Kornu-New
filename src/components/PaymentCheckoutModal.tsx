"use client";

import React, { useState } from "react";
import { X, CheckCircle2, ShieldCheck, Smartphone, CreditCard, Receipt, FileText, Loader2, ArrowRight } from "lucide-react";

interface Package {
  id: string;
  name: string;
  swedishName: string;
  price: number;
  lessons: number;
  perks: string[];
}

interface PaymentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: Package;
  onBookingSuccess: () => void;
}

export default function PaymentCheckoutModal({ isOpen, onClose, selectedPackage, onBookingSuccess }: PaymentCheckoutModalProps) {
  const [step, setStep] = useState<"form" | "payment" | "bankid" | "success">("form");
  const [paymentMethod, setPaymentMethod] = useState<"swish" | "card" | "klarna" | "invoice">("swish");
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Form states
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [personalNumber, setPersonalNumber] = useState<string>(""); // Swedish Personnummer
  const [lessonDate, setLessonDate] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Card input states
  const [cardNumber, setCardNumber] = useState<string>("4530 0000 0000 0000");
  const [cardExpiry, setCardExpiry] = useState<string>("12/28");
  const [cardCvc, setCardCvc] = useState<string>("123");

  // BankID specific state
  const [bankIdMessage, setBankIdMessage] = useState<string>("");
  const [ocrNumber, setOcrNumber] = useState<string>("");

  if (!isOpen) return null;

  const today = new Date().toISOString().split("T")[0];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !personalNumber || !lessonDate) {
      alert("Vänligen fyll i alla obligatoriska fält.");
      return;
    }

    let formattedPN = personalNumber.trim();
    if (formattedPN.length === 10 && !formattedPN.includes("-")) {
      formattedPN = `${formattedPN.substring(0, 6)}-${formattedPN.substring(6)}`;
    }

    setPersonalNumber(formattedPN);

    const randomOCR = Math.floor(10000000 + Math.random() * 90000000).toString();
    setOcrNumber(randomOCR);

    setStep("payment");
  };

  const handleTriggerPayment = () => {
    if (paymentMethod === "swish") {
      setBankIdMessage(`Signera betalning till Kornu Trafikskola på ${selectedPackage.price.toLocaleString("sv-SE")} kr via Swish`);
    } else if (paymentMethod === "card") {
      setBankIdMessage(`Signera kortköp på ${selectedPackage.price.toLocaleString("sv-SE")} kr till Kornu Trafikskola`);
    } else if (paymentMethod === "klarna") {
      setBankIdMessage(`Signera Klarna kreditavtal: ${Math.round(selectedPackage.price / 3).toLocaleString("sv-SE")} kr / månad i 3 månader`);
    } else {
      setBankIdMessage(`Signera fakturaavtal med Kornu Trafikskola. OCR: ${ocrNumber}`);
    }
    setStep("bankid");
  };

  const handleBankIdSuccess = async () => {
    setSubmitting(true);
    try {
      const statusMap = {
        swish: "Paid (Swish)",
        card: "Paid (Card)",
        klarna: "Invoiced (Klarna)",
        invoice: "Invoiced (Faktura 14 dagar)",
      };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          personalNumber,
          packageName: selectedPackage.swedishName,
          price: selectedPackage.price,
          paymentMethod,
          paymentStatus: statusMap[paymentMethod],
          lessonDate,
          notes: notes || `Valde betalning med ${paymentMethod}`,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStep("success");
        onBookingSuccess();
      } else {
        alert("Ett fel uppstod vid sparandet i databasen: " + json.error);
        setStep("payment");
      }
    } catch (err) {
      console.error(err);
      alert("Nätverksfel vid bokning.");
      setStep("payment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white border border-emerald-100 rounded-3xl w-full max-w-xl shadow-2xl relative overflow-hidden text-slate-800 my-8">
        
        {/* Top Header - Pure white, emerald text */}
        <div className="bg-slate-50 p-6 border-b border-emerald-50 flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-50 text-[#004d3d] px-2.5 py-0.5 rounded border border-emerald-100">
              SÄKER E-BETALNING 🇸🇪
            </span>
            <h3 className="text-xl font-extrabold mt-1 text-[#004d3d]">
              Boka {selectedPackage.swedishName}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Pris: <span className="font-extrabold text-[#004d3d] text-sm">{selectedPackage.price.toLocaleString("sv-SE")} kr</span> inkl. 25% moms
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-200/60 text-slate-500 hover:text-[#004d3d] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* STEP 1: Personal Data Form */}
          {step === "form" && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 text-xs text-[#004d3d] mb-3 flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold">Dina uppgifter krypteras via BankID</p>
                  <p className="mt-0.5 text-[10px] text-slate-600">
                    Vi behöver ditt personnummer för omedelbar registrering i Transportstyrelsens system och kreditprövning.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Fullständigt Namn *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Kalle Andersson"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    E-postadress *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="kalle@exempel.se"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Telefonnummer *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="070-123 45 67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Personnummer * (ÅÅMMDD-XXXX)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="900101-1234"
                    value={personalNumber}
                    onChange={(e) => setPersonalNumber(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                    maxLength={13}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Önskat startdatum *
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={lessonDate}
                    onChange={(e) => setLessonDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Meddelande eller särskilda önskemål (Valfritt)
                </label>
                <textarea
                  placeholder="Skriv t.ex. om du föredrar manuell eller automatväxlad övningsbil."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 h-16 resize-none font-medium"
                />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Välj Betalmetod
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() => setPaymentMethod("swish")}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === "swish" ? "bg-emerald-50/40 border-emerald-500 ring-1 ring-emerald-500/20" : "bg-white border-slate-200 hover:border-slate-300"}`}
                  >
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-[#004d3d]">Swish</p>
                      <p className="text-[9px] text-slate-400">Direkt via mobilen</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === "card" ? "bg-emerald-50/40 border-emerald-500 ring-1 ring-emerald-500/20" : "bg-white border-slate-200 hover:border-slate-300"}`}
                  >
                    <CreditCard className="w-4 h-4 text-sky-600" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-800">Kortbetalning</p>
                      <p className="text-[9px] text-slate-400">Visa / Mastercard</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("klarna")}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === "klarna" ? "bg-emerald-50/40 border-emerald-500 ring-1 ring-emerald-500/20" : "bg-white border-slate-200 hover:border-slate-300"}`}
                  >
                    <Receipt className="w-4 h-4 text-pink-500" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-800">Klarna</p>
                      <p className="text-[9px] text-slate-400">Dela upp räntefritt</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("invoice")}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === "invoice" ? "bg-emerald-50/40 border-emerald-500 ring-1 ring-emerald-500/20" : "bg-white border-slate-200 hover:border-slate-300"}`}
                  >
                    <FileText className="w-4 h-4 text-amber-500" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-800">Faktura (14 dgr)</p>
                      <p className="text-[9px] text-slate-400">Betala efter bokat datum</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#004d3d] hover:bg-[#003d31] text-white font-black py-3 rounded-xl transition-all shadow-md mt-2 text-xs uppercase tracking-wider"
              >
                Gå vidare till Betalning
              </button>
            </form>
          )}

          {/* STEP 2: Checkout Visualization Screen */}
          {step === "payment" && (
            <div className="space-y-6">
              <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-1 rounded">Steg 2 av 3: Granska och initiera</span>
              
              {paymentMethod === "swish" && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-center">
                  <div className="w-14 h-14 bg-[#1D91D0] text-white rounded-2xl flex items-center justify-center font-extrabold mx-auto mb-4 text-base shadow">
                    swish®
                  </div>
                  <h4 className="text-base font-bold text-slate-800">Betala med Swish</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Vi skickar en betalningsförfrågan till ditt anslutna telefonnummer: <span className="font-bold text-slate-800">{phone}</span>.
                  </p>

                  <div className="mt-4 bg-white p-3 rounded-xl text-xs text-slate-600 text-left max-w-xs mx-auto border border-emerald-50">
                    <div className="flex justify-between mb-1">
                      <span>Mottagare:</span>
                      <span className="font-bold text-[#004d3d]">Kornu Trafikskola AB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Belopp:</span>
                      <span className="font-bold text-emerald-600">{selectedPackage.price.toLocaleString("sv-SE")} kr</span>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "card" && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold mb-3 flex items-center gap-2 text-[#004d3d] uppercase tracking-wider">
                    <CreditCard className="w-4 h-4 text-sky-600" /> Ange Kortuppgifter
                  </h4>
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Kortnummer</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Giltig till</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">CVC</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "klarna" && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-center">
                  <div className="inline-block bg-[#FFB3C7] text-[#0A0A0A] font-extrabold px-4 py-1 rounded-lg mb-3 text-[10px] tracking-wide">
                    Klarna.
                  </div>
                  <h4 className="text-xs font-bold text-slate-700">Kostnadsfri Faktura via Klarna</h4>
                  <div className="mt-4 space-y-2 max-w-sm mx-auto">
                    <div className="bg-white p-3 rounded-xl border border-emerald-500/20 text-left flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Få först. Betala sen.</p>
                        <p className="text-[9px] text-slate-400">Betala inom 30 dagar utan extra räntekostnad.</p>
                      </div>
                      <span className="w-4 h-4 rounded-full bg-[#004d3d] text-white flex items-center justify-center text-[8px]">✓</span>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "invoice" && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold mb-3 text-amber-600 flex items-center gap-1.5 uppercase">
                    <FileText className="w-4 h-4" /> Kornu E-Faktura (14 Dagar)
                  </h4>
                  <p className="text-xs text-slate-500 mb-3">
                    Fakturan skickas digitalt till <span className="text-slate-800 font-semibold">{email}</span> och förfaller 14 dagar efter bokat startdatum.
                  </p>
                  <div className="bg-white p-3 rounded-lg text-xs space-y-1 text-slate-600 border border-emerald-50">
                    <div className="flex justify-between">
                      <span>Mottagare:</span>
                      <span className="text-slate-800 font-bold">Kornu Trafikskola AB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bankgiro:</span>
                      <span className="text-slate-800 font-bold">5530-9182</span>
                    </div>
                    <div className="flex justify-between">
                      <span>OCR-Nummer:</span>
                      <span className="text-emerald-600 font-bold font-mono">{ocrNumber}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-1.5 mt-1.5">
                      <span>Totalt att betala:</span>
                      <span className="text-[#004d3d] font-black">{selectedPackage.price.toLocaleString("sv-SE")} kr</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setStep("form")}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold py-2.5 rounded-xl transition-colors"
                >
                  Gå Tillbaka
                </button>
                <button
                  onClick={handleTriggerPayment}
                  className="flex-1 bg-[#004d3d] hover:bg-[#003d31] text-white text-xs font-black py-2.5 rounded-xl transition-all flex items-center justify-center gap-1 shadow"
                >
                  Signera med BankID <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: BankID Verification Simulation */}
          {step === "bankid" && (
            <div className="space-y-6 text-center py-4">
              <div className="max-w-xs mx-auto bg-slate-50 p-6 rounded-3xl border border-emerald-100 shadow-md relative">
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-slate-200 rounded-full" />
                
                {/* BankID Badge */}
                <div className="mt-4 flex justify-center mb-4">
                  <div className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center font-black text-[#002f6c] shadow text-xs">
                    <span className="text-sky-600 text-base mr-0.5">B</span>ankID
                  </div>
                </div>

                <h4 className="text-xs font-extrabold text-slate-800">Säker Identifiering</h4>
                <p className="text-[9px] text-slate-400 uppercase tracking-widest">SVERIGE BANKID VERIFIERING</p>

                <div className="mt-4 bg-white p-3 rounded-lg text-left text-xs border border-emerald-50 text-slate-600">
                  <span className="text-[9px] text-slate-400 uppercase block mb-0.5">AVTAL:</span>
                  <span className="font-bold text-slate-850 block">{bankIdMessage}</span>
                  <span className="text-[9px] text-slate-400 uppercase block mt-3 mb-0.5">LEGITIMERING:</span>
                  <span className="font-mono text-slate-700 text-[10px]">{fullName} ({personalNumber})</span>
                </div>

                <div className="mt-6">
                  {submitting ? (
                    <div className="flex flex-col items-center justify-center py-2">
                      <Loader2 className="w-5 h-5 text-emerald-600 animate-spin" />
                      <span className="text-[10px] text-slate-400 mt-2">Överför kryptering...</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleBankIdSuccess}
                      className="w-full bg-[#002f6c] hover:bg-[#003787] text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow transition-transform active:scale-95"
                    >
                      Signera betalning
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Success Screen */}
          {step === "success" && (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-black text-[#004d3d]">Bokningen Bekräftad!</h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Välkommen till Kornu Trafikskola, <span className="font-bold text-slate-800">{fullName}</span>!
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-emerald-100 max-w-sm mx-auto text-left space-y-1.5 text-xs text-slate-600 shadow-inner">
                <div className="flex justify-between">
                  <span className="text-slate-400">Ditt paket:</span>
                  <span className="font-bold text-[#004d3d]">{selectedPackage.swedishName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Startdatum:</span>
                  <span className="font-bold text-slate-800">{lessonDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Betalning:</span>
                  <span className="text-emerald-700 font-bold">Godkänd ({paymentMethod.toUpperCase()})</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="bg-[#004d3d] hover:bg-[#003d31] text-white font-black px-6 py-2.5 rounded-xl text-xs transition-colors"
              >
                Stäng fönstret
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
