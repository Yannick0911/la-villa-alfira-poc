"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReservationStore } from "@/store/reservationStore";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SignatureParallax() {
  const containerRef = useRef<HTMLElement>(null);
  const textBgRef = useRef<HTMLDivElement>(null);
  const centerObjectRef = useRef<HTMLDivElement>(null);
  const fgLeftRef = useRef<HTMLDivElement>(null);
  const fgRightRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { openReservation } = useReservationStore();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const anims: (gsap.core.Tween | gsap.core.Timeline)[] = [];

      // 1. Calque Arrière-plan (z-0) : Typographie géante - déplacement lent
      if (textBgRef.current) {
        anims.push(
          gsap.fromTo(
            textBgRef.current,
            { yPercent: 20 },
            {
              yPercent: -20,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          )
        );
      }

      // 2. Calque Médian (z-10) : Sujet d'exception - déplacement intermédiaire
      if (centerObjectRef.current) {
        anims.push(
          gsap.fromTo(
            centerObjectRef.current,
            { yPercent: 30, scale: 0.94 },
            {
              yPercent: -30,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          )
        );
      }

      // 3. Calques Premier Plan (z-20) : Botanique floutée (DoF) - déplacement rapide
      if (fgLeftRef.current) {
        anims.push(
          gsap.fromTo(
            fgLeftRef.current,
            { yPercent: 55, rotate: -15 },
            {
              yPercent: -65,
              rotate: 20,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            }
          )
        );
      }

      if (fgRightRef.current) {
        anims.push(
          gsap.fromTo(
            fgRightRef.current,
            { yPercent: 70, rotate: 10 },
            {
              yPercent: -80,
              rotate: -25,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.4,
              },
            }
          )
        );
      }

      // 4. Cartouche descriptif d'auteur
      if (cardRef.current) {
        anims.push(
          gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          )
        );
      }

      return () => {
        anims.forEach((anim) => {
          anim.scrollTrigger?.kill();
          anim.kill();
        });
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="signature"
      aria-label="Création Signature La Villa Alfira"
      className="relative min-h-[115vh] lg:min-h-[130vh] bg-[#F9F8F5] text-[#1B3B2B] flex items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Texture minérale intégrée */}
      <div
        className="pointer-events-none absolute inset-0 bg-organic-noise opacity-30 mix-blend-multiply"
        aria-hidden="true"
      />

      {/* CALQUE 0 : Typographie monumentale d'arrière-plan */}
      <div
        ref={textBgRef}
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center select-none pointer-events-none z-0 overflow-hidden"
      >
        <span className="font-serif text-[22vw] leading-none uppercase tracking-[0.12em] text-[#1B3B2B]/[0.05] whitespace-nowrap">
          SIGNATURE
        </span>
        <span className="font-serif text-[13vw] leading-none uppercase tracking-[0.2em] text-[#D4AF37]/[0.12] -mt-[4vw] whitespace-nowrap">
          LA VILLA ALFIRA
        </span>
      </div>

      {/* CALQUE 10 : Objet Central en Élévation 3D */}
      <div
        ref={centerObjectRef}
        className="relative z-10 w-full max-w-lg lg:max-w-xl px-6 flex flex-col items-center justify-center text-center"
      >
        {/* Halo d'orfèvre et ombre portée volumétrique */}
        <div className="relative w-64 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[480px] group">
          {/* Lueur dorée douce en contre-jour */}
          <div
            className="absolute inset-4 rounded-full bg-[#D4AF37]/25 blur-3xl transform group-hover:scale-110 transition-transform duration-700"
            aria-hidden="true"
          />

          {/* Arche architecturale encadrant le verre signature */}
          <div className="relative w-full h-full rounded-t-full rounded-b-[40px] overflow-hidden border border-[#D4AF37]/50 shadow-[0_35px_80px_rgba(27,59,43,0.3)] bg-gradient-to-b from-[#12271C]/10 to-[#12271C]/80">
            <Image
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200"
              alt="L'Élixir Tellurique de Man - Dégustation d'exception"
              fill
              sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
              className="object-cover object-center transform scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
              priority={false}
            />

            {/* Dégradé atmosphérique protecteur */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#12271C]/90 via-[#12271C]/30 to-transparent" />

            {/* Badge de prestige incrusté au bas de l'image */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#12271C]/90 backdrop-blur-md px-5 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-lg whitespace-nowrap">
              <span className="font-serif text-xs sm:text-sm text-[#D4AF37] tracking-widest">
                Millésime 2026 • Réserve d&apos;Auteur
              </span>
            </div>
          </div>
        </div>

        {/* Cartouche éditorial d'orfèvre sous le sujet */}
        <div
          ref={cardRef}
          className="mt-8 sm:mt-12 max-w-md bg-[#F9F8F5]/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/35 shadow-[0_20px_50px_rgba(27,59,43,0.12)] text-center"
        >
          <div className="inline-flex items-center gap-2.5 mb-2.5">
            <span className="w-5 h-[1px] bg-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#B89326] font-sans font-medium">
              Création Gastronomique
            </span>
            <span className="w-5 h-[1px] bg-[#D4AF37]" />
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-[#1B3B2B] font-normal leading-tight">
            L&apos;Élixir Tellurique de Man
          </h3>

          <p className="mt-3 text-xs sm:text-sm text-[#1B3B2B]/75 font-sans font-light leading-relaxed">
            Rhum agricole vieilli en fûts d&apos;acajou ivoirien, réduction acidulée de combava du domaine, infusion de fèves brutes de Divo et brume de poivre fumé de Likouala.
          </p>

          <button
            type="button"
            onClick={openReservation}
            className="mt-6 inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#1B3B2B] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-sans uppercase tracking-[0.22em] font-medium hover:bg-[#D4AF37] hover:text-[#12271C] transition-all duration-300 shadow-[0_4px_18px_rgba(27,59,43,0.2)] group cursor-pointer"
          >
            <span>Déguster à Table</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>

      {/* CALQUE 20 : Particules et Feuilles botaniques de Premier Plan (DoF) */}
      {/* Élément gauche : Branche et feuilles de caféier/combava floutées */}
      <div
        ref={fgLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 sm:-left-6 top-1/4 z-20 w-48 sm:w-64 h-48 sm:h-64 opacity-80 filter blur-[2.5px]"
      >
        <div className="relative w-full h-full">
          {/* Forme botanique stylisée organique avec lueur dorée */}
          <svg viewBox="0 0 200 200" className="w-full h-full fill-[#1B3B2B]/85">
            <path d="M42.7,-64.1C55.4,-57.1,65.8,-45.5,71.2,-32.1C76.7,-18.7,77.3,-3.6,73.8,10.2C70.3,24,62.8,36.5,52.8,47.4C42.8,58.3,30.3,67.6,16.2,71.3C2.1,74.9,-13.6,72.9,-27.7,66.5C-41.8,60,-54.3,49.1,-63.4,35.8C-72.6,22.5,-78.3,6.8,-76.4,-8.1C-74.5,-23,-64.9,-37,-53,-46.3C-41.1,-55.6,-26.8,-60.1,-12.4,-61.8C2,-63.5,16,-62.4,42.7,-64.1Z" transform="translate(100 100)" />
          </svg>
          <div className="absolute inset-8 rounded-full bg-[#D4AF37]/30 blur-xl" />
        </div>
      </div>

      {/* Élément droit : Éclat de fève et grappe d'or de premier plan floutée */}
      <div
        ref={fgRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 sm:-right-8 bottom-1/4 z-20 w-56 sm:w-72 h-56 sm:h-72 opacity-75 filter blur-[3.5px]"
      >
        <div className="relative w-full h-full">
          <svg viewBox="0 0 200 200" className="w-full h-full fill-[#D4AF37]/75">
            <path d="M49.2,-68.6C63.2,-60.4,73.7,-46.3,77.9,-30.5C82,-14.8,79.8,2.7,73.5,18.1C67.3,33.6,56.9,47,43.9,56.7C30.9,66.4,15.5,72.3,-0.7,73.3C-16.9,74.2,-33.7,70.2,-47.4,61.1C-61,52,-71.4,37.8,-76.3,21.7C-81.2,5.6,-80.6,-12.4,-73.8,-27.4C-67.1,-42.5,-54.2,-54.7,-40.1,-62.7C-26.1,-70.7,-10.8,-74.6,3.6,-79.6C18,-84.6,35.2,-76.8,49.2,-68.6Z" transform="translate(100 100)" />
          </svg>
          <div className="absolute inset-10 rounded-full bg-[#1B3B2B]/40 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
