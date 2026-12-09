import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Newsreader } from "next/font/google";
import "./globals.css";
import { PrototypeBanner } from "@/components/PrototypeBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "STP2KI — Portal Transparansi & Pengawasan",
    template: "%s | STP2KI",
  },
  description:
    "Prototipe Portal Transparansi dan Pengawasan STP2KI untuk tugas Pendidikan Kewarganegaraan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${atkinson.variable} ${newsreader.variable}`}>
      <body className="antialiased min-h-dvh flex flex-col bg-[#F8F7F6] text-[#18181B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#991B1B] focus:text-white focus:font-bold focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <PrototypeBanner />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
