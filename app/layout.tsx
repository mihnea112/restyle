// app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Inter, Anton } from "next/font/google";

// Inter = font principal (body, UI)
// Anton = display / headings
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

export const metadata: Metadata = {
  title: "ReStyle — stilistul tău AI personal",
  description:
    "ReStyle este stilistul tău AI personal care construiește ținute din hainele pe care le ai deja și recomandări smart din Vinted.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${anton.variable}`}>
      {/* 
        font-sans -> Inter (setat în Tailwind @theme cu var(--font-inter))
        font-heading / font-display -> Anton (var(--font-anton))
        bg/text -> conform brand book
      */}
      <body className="font-sans bg-[#F7F7F7] text-black">{children}</body>
    </html>
  );
}
