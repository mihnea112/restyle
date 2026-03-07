// app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReStyle — Your AI stylist",
  description:
    "ReStyle is your personal AI stylist that builds outfits from the clothes you already own and smart Vinted finds.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* 
        font-sans -> uses Inter because we set it in @theme in globals.css
        bg-[#F7F7F7] / text-black -> match brand book
      */}
      <body className="font-sans bg-[#F7F7F7] text-black">
        {children}
      </body>
    </html>
  );
}