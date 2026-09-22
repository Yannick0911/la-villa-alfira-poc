import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";
import TerroirTexture from "@/components/ui/TerroirTexture";

// Chargement différé du portail de réservation (non critique au premier affichage / LCP)
const ReservationOverlay = dynamic(
  () => import("@/components/reservation/ReservationOverlay"),
  { ssr: false }
);

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lavilla-alfira.com"),
  title: "La Villa Alfira | Haute Gastronomie • Abidjan",
  description:
    "Restaurant gastronomique d'exception au cœur d'Abidjan. Une table d'auteur où terroirs africains et haute gastronomie se rencontrent.",
  openGraph: {
    title: "La Villa Alfira | Haute Gastronomie • Abidjan",
    description:
      "Restaurant gastronomique d'exception au cœur d'Abidjan. Une table d'auteur où terroirs africains et haute gastronomie se rencontrent.",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Villa Alfira | Haute Gastronomie • Abidjan",
    description:
      "Restaurant gastronomique d'exception au cœur d'Abidjan. Une table d'auteur où terroirs africains et haute gastronomie se rencontrent.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#F9F8F5] text-[#1B3B2B] font-sans antialiased selection:bg-[#D4AF37]/20 selection:text-[#1B3B2B] flex flex-col relative">
        {/* Portail immersif de réservation plein écran */}
        <ReservationOverlay />

        {/* Preloader Awwwards d'accueil */}
        <Preloader />

        {/* Curseur personnalisé Awwwards avec physique GSAP */}
        <CustomCursor />

        {/* Texture Terroir & Terre Crue permanente en arrière-plan */}
        <TerroirTexture />

        {/* Calque de texture organique minérale tactile avec accélération GPU */}
        <div
          className="pointer-events-none fixed inset-0 z-30 bg-organic-noise opacity-25 mix-blend-multiply transform-gpu"
          aria-hidden="true"
        />

        {/* Provider Lenis pour le défilement fluide synchronisé GSAP */}
        <SmoothScroll>
          {/* Header fixe avec menu burger et CTA Réserver */}
          <Header />

          {/* Contenu principal de la page */}
          <main className="flex-grow">
            {children}
          </main>

          {/* Footer avec structure de navigation et contacts */}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
