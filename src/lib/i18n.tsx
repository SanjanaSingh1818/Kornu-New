"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Lang = "sv" | "en" | "ar";

export const translations = {
  sv: {
    dir: "ltr",
    flag: "🇸🇪",
    label: "Svenska",
    heroTag: "Körkortsteori & Övningskörning i Stockholm",
    heroH1a: "Vägen till körkortet har aldrig varit",
    heroH1b: "enklare",
    heroP: "Hos oss på Kornu.se får du personlig vägledning i moderna Tesla-bilar, digital körkortsteori och gratis övningsprov.",
    heroCta1: "Se Utbildningspaket",
    heroCta2: "Ansök Körkortstillstånd",
    packagesTag: "Prispaket",
    packagesH2: "Välj ditt Utbildningspaket",
    packagesP: "Alla paket inkluderar personligt lärarstöd och digital teori.",
    bookBtn: "Boka detta paket",
    reviewsH2: "Vad säger våra elever?",
    reviewsBased: "baserat på 124 omdömen",
    quizTag: "Gratis Övningsprov",
    quizH2: "Testa dina Körkortskunskaper",
    quizP: "50 frågor utvalda av våra trafiklärare – perfekt förberedelse inför teoriprovet!",
    blogH2: "Tips från trafiklärarna",
    servicesH2: "Alla Körkortsutbildningar",
    mapH2: "Hitta till oss",
    mapAddr: "Sveavägen 122, 113 50 Stockholm",
    navServices: "Tjänster",
    navGallery: "Galleri",
    navBlog: "Blogg",
    navAbout: "Om Oss",
    navLogin: "Elevlogin",
    navBook: "Boka Nu",
    popular: "Populärast",
    priceInc: "Pris inkl. moms",
  },
  en: {
    dir: "ltr",
    flag: "🇬🇧",
    label: "English",
    heroTag: "Driving Theory & Lessons in Stockholm",
    heroH1a: "Getting your driver's license has never been",
    heroH1b: "easier",
    heroP: "At Kornu.se you get personal guidance in modern Tesla cars, digital theory and free practice tests.",
    heroCta1: "See Packages",
    heroCta2: "Apply for Driving Permit",
    packagesTag: "Packages",
    packagesH2: "Choose your Training Package",
    packagesP: "All packages include personal instructor support and digital theory.",
    bookBtn: "Book this package",
    reviewsH2: "What our students say",
    reviewsBased: "based on 124 reviews",
    quizTag: "Free Practice Test",
    quizH2: "Test your Driving Theory",
    quizP: "50 questions selected by our instructors – perfect preparation for the theory test!",
    blogH2: "Tips from our instructors",
    servicesH2: "All Driving Courses",
    mapH2: "Find us",
    mapAddr: "Sveavägen 122, 113 50 Stockholm",
    navServices: "Services",
    navGallery: "Gallery",
    navBlog: "Blog",
    navAbout: "About",
    navLogin: "Student Login",
    navBook: "Book Now",
    popular: "Most Popular",
    priceInc: "Price incl. VAT",
  },
  ar: {
    dir: "rtl",
    flag: "🇸🇦",
    label: "العربية",
    heroTag: "تعليم نظرية القيادة والتدريب في ستوكهولم",
    heroH1a: "الحصول على رخصة القيادة لم يكن أبداً",
    heroH1b: "أسهل من هذا",
    heroP: "في Kornu.se تحصل على إرشادات شخصية في سيارات Tesla حديثة، نظرية قيادة رقمية وامتحانات تدريبية مجانية.",
    heroCta1: "شاهد الباقات",
    heroCta2: "تقدم بطلب رخصة القيادة",
    packagesTag: "الباقات",
    packagesH2: "اختر باقة التدريب الخاصة بك",
    packagesP: "جميع الباقات تشمل دعم المدرب الشخصي والنظرية الرقمية.",
    bookBtn: "احجز هذه الباقة",
    reviewsH2: "ماذا يقول طلابنا؟",
    reviewsBased: "بناءً على 124 تقييم",
    quizTag: "اختبار تدريبي مجاني",
    quizH2: "اختبر معرفتك بنظرية القيادة",
    quizP: "50 سؤالاً اختارها مدرسونا – تحضير مثالي لاختبار النظرية!",
    blogH2: "نصائح من المدربين",
    servicesH2: "جميع دورات القيادة",
    mapH2: "اعثر علينا",
    mapAddr: "Sveavägen 122, 113 50 Stockholm",
    navServices: "الخدمات",
    navGallery: "المعرض",
    navBlog: "المدونة",
    navAbout: "من نحن",
    navLogin: "تسجيل الطالب",
    navBook: "احجز الآن",
    popular: "الأكثر شعبية",
    priceInc: "السعر شامل الضريبة",
  },
} as const;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "sv",
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("sv");
  useEffect(() => {
    document.documentElement.setAttribute("dir", translations[lang].dir);
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  const { lang } = useLang();
  return translations[lang];
}
