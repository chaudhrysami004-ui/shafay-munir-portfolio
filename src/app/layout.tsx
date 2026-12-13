import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Shafay Munir — Web Product Manager · Product Owner · AI Search & GEO",
  description:
    "Portfolio of Shafay Munir: Scaling B2B SaaS products, cross-functional web execution, and AI Search (GEO/AEO) growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#070A10] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}