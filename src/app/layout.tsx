import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Kornu Trafikskola | Körkortsutbildning i Stockholm",
  description:
    "Boka B-körkort, Riskettan, Risktvåan och teoriövningar hos Kornu Trafikskola i Stockholm. Säkra betalningar via Swish, BankID & Klarna.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sv" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-800 antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
