"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReservationStore } from "@/store/reservationStore";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function DayNightAtmosphere() {
  const containerRef = useRef<HTMLElement>(null);
  const nightLayerRef = useRef<HTMLDivElement>(null);
  const dividerLineRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [currentProgress, setCurrentProgress] = useState(0);

  const { openReservation, setSelectedTime } = useReservationStore();

  useGSAP(
    () => {
      const container = containerRef.current;
      const nightLayer = nightLayerRef.current;
      const dividerLine = dividerLineRef.current;
      if (!container || !nightLayer || !dividerLine) return;

      // Animation de balayage horizontal synchronisée avec ScrollTrigger.pin
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const p = Math.round(self.progress * 100);
            setCurrentProgress(p);
          },
        },
      });

      // Déploiement du calque nuit de gauche à droite (width 0% -> 100%)
      tl.fromTo(
        nightLayer,
        { width: "0%" },
        { width: "100%", ease: "none" }
      );

      // Déplacement de la ligne de séparation or champagne
      tl.fromTo(
        dividerLine,
        { left: "0%" },
        { left: "100%", ease: "none" },
        0
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: containerRef }
  );

  const handleBookDay = () => {
    setSelectedTime("12:30");
    openReservation();
  };

  const handleBookNight = () => {
    setSelectedTime("20:00");
    openReservation();
  };

  return (
    <section
      ref={containerRef}
      id="atmosphere"
      aria-label="Atmosphère Diurne et Nocturne La Villa Alfira"
      className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden select-none bg-[#12271C]"
    >
      {/* ============================================================ */}
      {/* 1. CALQUE BASE : JOUR (CLARTÉ SOLAIRE & VERRIÈRE VÉGÉTALE)  */}
      {/* ============================================================ */}
      <div className="absolute inset-0 w-full h-full bg-[#F9F8F5] text-[#1B3B2B] overflow-hidden">
        {/* Photographie d'ambiance Déjeuner / Véranda ensoleillée */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1920"
            alt="La Villa Alfira - Atmosphère diurne baignée de lumière naturelle"
            fill
            sizes="100vw"
            className="object-cover object-center filter brightness-95"
            priority={false}
          />
          {/* Voile protecteur doux pour contraste éditorial */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F8F5]/90 via-[#F9F8F5]/50 to-transparent lg:w-2/3" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F9F8F5]/80 via-transparent to-[#F9F8F5]/30" />
        </div>

        {/* Contenu éditorial Jour */}
        <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col justify-center">
          <div className="max-w-xl">
            {/* Étiquette d'horaires et badge d'ambiance */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#B89326] font-sans font-semibold">
                12:30 — 15:00 • Clarté Solaire
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1B3B2B] font-normal tracking-tight leading-[1.1]">
              Le Déjeuner au Potager
            </h2>

            <p className="mt-2 font-serif text-lg sm:text-xl text-[#D4AF37] italic">
              Sous les tonnelles et la lumière zénithale d&apos;Abidjan
            </p>

            <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#1B3B2B]/85 font-sans font-light leading-relaxed max-w-lg">
              Une respiration gastronomique vivifiante au cœur de nos 3 000 m² de nature. Les jeunes pousses et herbes aromatiques récoltées à l&apos;aube célèbrent la fraîcheur des terroirs ivoiriens.
            </p>

            {/* Repères exclusifs du service midi */}
            <div className="mt-6 flex items-center gap-6 text-xs text-[#1B3B2B]/75 font-sans">
              <div>
                <span className="font-serif text-lg text-[#1B3B2B] block">6 Temps</span>
                <span className="text-[9px] uppercase tracking-wider text-[#B89326]">Menu Maraîcher</span>
              </div>
              <div className="w-[1px] h-8 bg-[#D4AF37]/30" />
              <div>
                <span className="font-serif text-lg text-[#1B3B2B] block">Terrasse d&apos;Eau</span>
                <span className="text-[9px] uppercase tracking-wider text-[#B89326]">Bassin Minéral</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBookDay}
              className="mt-8 inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#1B3B2B] text-[#F9F8F5] text-xs font-sans uppercase tracking-[0.22em] font-medium hover:bg-[#D4AF37] hover:text-[#12271C] transition-all duration-300 shadow-[0_6px_25px_rgba(27,59,43,0.25)] group cursor-pointer"
            >
              <span>Réserver au Déjeuner</span>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. CALQUE BALAYÉ : NUIT (NOCTURNE ENVOÛTANT & CHANDELLES)     */}
      {/* ============================================================ */}
      <div
        ref={nightLayerRef}
        className="absolute top-0 left-0 h-full overflow-hidden z-20 will-change-[width]"
        style={{ width: "0%" }}
      >
        {/* Conteneur intérieur de largeur fixe égale au viewport pour empêcher toute distorsion */}
        <div className="relative w-screen h-full bg-[#12271C] text-[#F9F8F5]">
          {/* Photographie d'ambiance Dîner / Éclairage tamisé feutré */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920"
              alt="La Villa Alfira - Ambiance nocturne intime aux chandelles"
              fill
              sizes="100vw"
              className="object-cover object-center filter brightness-[0.85] contrast-[1.08]"
              priority={false}
            />
            {/* Voile sombre émeraude et ambre pour la nuit */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#12271C]/95 via-[#12271C]/75 to-[#12271C]/40 lg:w-2/3" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1610]/90 via-transparent to-[#12271C]/60" />
          </div>

          {/* Contenu éditorial Nuit */}
          <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col justify-center">
            <div className="max-w-xl">
              {/* Étiquette d'horaires et badge d'ambiance nuit */}
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-8 h-[1.5px] bg-[#D4AF37]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-sans font-semibold">
                  19:30 — 23:30 • Nocturne Envoûtant
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F9F8F5] font-normal tracking-tight leading-[1.1]">
                Le Dîner sous la Voûte
              </h2>

              <p className="mt-2 font-serif text-lg sm:text-xl text-[#D4AF37] italic">
                Lueurs d&apos;ambre, accords confidentiels & haute volaille
              </p>

              <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#F9F8F5]/85 font-sans font-light leading-relaxed max-w-lg">
                Dès le crépuscule, la Villa s&apos;éveille dans une intimité enveloppante. Les flammes vacillent sur les tables dressées, tandis que les réductions de cacao et de grands crus se révèlent.
              </p>

              {/* Repères exclusifs du service soir */}
              <div className="mt-6 flex items-center gap-6 text-xs text-[#F9F8F5]/75 font-sans">
                <div>
                  <span className="font-serif text-lg text-[#D4AF37] block">9 Temps</span>
                  <span className="text-[9px] uppercase tracking-wider text-[#F9F8F5]/60">Menu Dégustation</span>
                </div>
                <div className="w-[1px] h-8 bg-[#D4AF37]/30" />
                <div>
                  <span className="font-serif text-lg text-[#D4AF37] block">Salon Privé</span>
                  <span className="text-[9px] uppercase tracking-wider text-[#F9F8F5]/60">Service Majordome</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookNight}
                className="mt-8 inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#D4AF37] text-[#12271C] text-xs font-sans uppercase tracking-[0.22em] font-semibold hover:bg-[#E5C158] transition-all duration-300 shadow-[0_6px_25px_rgba(212,175,55,0.35)] group cursor-pointer"
              >
                <span>Réserver pour le Soir</span>
                <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. LIGNE DE SÉPARATION OR CHAMPAGNE (DIVIDER DE BALAYAGE)     */}
      {/* ============================================================ */}
      <div
        ref={dividerLineRef}
        aria-hidden="true"
        className="absolute top-0 h-full w-[2px] z-30 pointer-events-none -translate-x-1/2 will-change-[left]"
        style={{ left: "0%" }}
      >
        {/* Lame de lumière verticale or */}
        <div className="w-full h-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent shadow-[0_0_16px_rgba(212,175,55,0.9)]" />

        {/* Poignée centrale d'orfèvre rotative */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-10 h-10 rounded-full bg-[#12271C] border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.6)] flex items-center justify-center">
          <span className="text-[#D4AF37] text-xs font-serif tracking-widest">
            ✦
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. HUD DE CONTRÔLE & JAUGE DIURNE / NOCTURNE EN BAS          */}
      {/* ============================================================ */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 sm:gap-4 bg-[#12271C]/85 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#D4AF37]/35 shadow-2xl">
        <span
          className={`text-[10px] sm:text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors duration-300 ${
            currentProgress < 50 ? "text-[#D4AF37]" : "text-[#F9F8F5]/50"
          }`}
        >
          Jour
        </span>

        {/* Barre de progression fluide */}
        <div className="w-20 sm:w-28 h-[2px] bg-[#F9F8F5]/20 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158] transition-all duration-75 ease-out"
            style={{ width: `${currentProgress}%` }}
          />
        </div>

        <span
          className={`text-[10px] sm:text-xs uppercase tracking-[0.2em] font-sans font-medium transition-colors duration-300 ${
            currentProgress >= 50 ? "text-[#D4AF37]" : "text-[#F9F8F5]/50"
          }`}
        >
          Nuit
        </span>

        <span
          ref={progressTextRef}
          className="font-mono text-[9px] sm:text-[10px] text-[#D4AF37]/80 pl-1"
        >
          {currentProgress}%
        </span>
      </div>
    </section>
  );
}
